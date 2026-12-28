// Auto-assembled verified course dataset for Robotics Study Hub (ACE 322 Core + ITR Backup)
// Core: 8 Dr. Tarek ACE 322 Lectures (+ Recordings) + 9 Raspberry Pi Labs (17 Core Units) + Quiz 1 (Ch. 1) + Past Exams (2022-2026) + Lab Extras.
// Backup (optional/collapsed): 4 ITR Dr. Emad Extra Modules + ITR Sheets 1, 3, 4, 5 & Backup MCQs (excluded from core progress & default Mock Exam).
window.STUDY_DATA = {
  "lectures": [
    {
      "id": "lec1",
      "kind": "lecture",
      "badge": "Lecture 1 · Ch. 1",
      "shortTitle": "Lec 1: Intro, Components & Configs",
      "shortTitleAr": "م1: مقدمة ومكونات وتكوينات الروبوت",
      "title": "Lecture 1: Fundamentals of Robots, Components, DOF, Configurations & Programming",
      "titleAr": "المحاضرة الأولى: أساسيات الروبوت، المكونات السبعة، درجات الحرية، التكوينات وأوضاع البرمجة",
      "summary": "Definition of robots & robotics, JIRA/RIA/AFR classifications, 7 robot components, degrees of freedom (6 vs 7 DOF), joints, 5 configurations, reference frames, and 4 programming modes.",
      "summaryAr": "تعريف الروبوت وعلم الروبوتات، تصنيفات الروبوت (الياباني والأمريكي والفرنسي)، مكونات الروبوت الـ 7، درجات الحرية، أنواع المفاصل والتكوينات الـ 5، محاور الإسناد، وطرق البرمجة الـ 4.",
      "sources": [
        "FEE-Robotics-2019-L01.pdf",
        "Lecture_1.pdf",
        "Robotics Book-TYK-2022-Chap1-2.pdf (Ch.1)",
        "ch1.pdf",
        "ch.1 (روبوتات صناعيه 1).pdf",
        "Lecture 1/Record_/Lec1 Robotics.m4a (57:43 — full master recording)",
        "new/Lect 1 - Intro to Robotics.pdf",
        "new/Different Categories of Robot.ppsx",
        "new/Holonomic and Non Holonomic Mobile Robot.ppsx",
        "new/Sheet 2 + Answer Key"
      ],
      "tags": [
        "JIRA",
        "RIA",
        "AFR",
        "components",
        "DOF",
        "joints",
        "Cartesian",
        "Cylindrical",
        "Spherical",
        "Articulated",
        "SCARA",
        "frames",
        "programming modes"
      ],
      "blocks": [
        {
          "title": "1. What is a Robot? & Brief History",
          "titleAr": "1. ما هو الروبوت؟ ولمحة تاريخية",
          "en": "A <strong>Robot</strong> is a reprogrammable mechanical system made of rigid <strong>Links</strong> connected by <strong>Joints</strong>, driven by actuators, with a task-specific <strong>Hand (End Effector)</strong>, and controlled by a <strong>computer/microprocessor</strong>. Unlike a manual crane, changing a robot's task only requires changing its program (or swapping its end effector). <strong>Robotics</strong> is the multidisciplinary art, knowledge base, and know-how of designing, applying, and using robots.",
          "ar": "<strong>الروبوت</strong> مش معناه \"إنسان آلي\" بس! في الصناعة هو في الغالب ذراع ميكانيكي (مناول - Manipulator) مكوّن من أذرع صلبة (Links) متصلة بمفاصل (Joints) وفي نهايتها أداة عمل (End Effector) بيتحكم فيها كمبيوتر/معالج. الفرق الجوهري بين الروبوت والونش إن الونش يدوي، أما الروبوت فبيشتغل ببرنامج وتقدر تغير وظيفته بمجرد تغيير البرنامج أو الأداة (لحام، دهان، تجميع، شنيور).",
          "points": [
            {
              "head": "Historical Milestones (Book Ch. 1)",
              "en": "<strong>1922:</strong> Karel Capek coined <em>Robota</em> (\"workers\") in his play <em>R.U.R.</em> · <strong>1946:</strong> George Devol built a playback device · <strong>1952:</strong> First NC machine at MIT · <strong>1955:</strong> Denavit &amp; Hartenberg published the D-H matrix method · <strong>1962:</strong> First industrial robot (<strong>Unimation</strong>) installed at General Motors · <strong>1986:</strong> Honda started the ASIMO humanoid program (using ZMP — Zero Moment Point).",
              "ar": "أهم المحطات التاريخية: <strong>1922</strong> الكاتب التشيكي كاريل تشابك أطلق كلمة Robota (يعني عمّال) · <strong>1946</strong> جورج ديفول عمل جهاز Playback · <strong>1955</strong> دينافيت وهارتنبرج نشروا طريقة D-H · <strong>1962</strong> أول روبوت صناعي (Unimation) اشتغل في مصنع جنرال موتورز."
            }
          ]
        },
        {
          "title": "2. Robot Classifications (JIRA, RIA & AFR)",
          "titleAr": "2. تصنيفات الروبوت (الياباني والأمريكي والفرنسي)",
          "en": "Three international organizations classify robots based on control sophistication and programmability:",
          "ar": "في 3 تصنيفات عالمية مشهورة للروبوتات حسب طريقة التحكم والبرمجة، ولازم تحفظ الفرق بينهم:",
          "table": {
            "headers": [
              "Standard",
              "Class / Type",
              "Description (EN)",
              "الشرح المبسط (AR)"
            ],
            "rows": [
              [
                "<strong>JIRA</strong> (Japanese — 6 Classes)",
                "Class 1: Manual",
                "Multi-DOF handling device controlled directly by an operator.",
                "تحكم يدوي بالكامل عن طريق مشغل (أزرار أو أذرع) لحمل أوزان ثقيلة."
              ],
              [
                "JIRA",
                "Class 2: Fixed Sequence",
                "Predetermined cycle using hard stops &amp; limit switches; hard to modify.",
                "حركة ثابتة ومحددة مسبقاً باستخدام Limit Switches؛ صعب تعديلها."
              ],
              [
                "JIRA",
                "Class 3: Variable Sequence",
                "Like Class 2, but sequence/stops can be modified easily (e.g., sliding rail).",
                "زي النوع الثاني لكن سهل تعديل أماكن الـ Limit Switches (برمجة فيزيائية)."
              ],
              [
                "JIRA",
                "Class 4: Playback",
                "Operator manually guides robot; controller records and repeats (Point-to-Point or Continuous).",
                "المشغل بيحرك الروبوت بإيده والروبوت بيسجل الحركة ويعيدها تاني."
              ],
              [
                "JIRA",
                "Class 5: Numerical Control (NC)",
                "Controlled via written computer program rather than manual teaching.",
                "التحكم عن طريق كتابة برنامج على الكمبيوتر/المعالج بدون تدريب يدوي."
              ],
              [
                "JIRA",
                "Class 6: Intelligent",
                "Program + <strong>sensors</strong> to understand surroundings and adapt decisions.",
                "أذكى نوع: برنامج + حساسات (Sensors) بتخليه يفهم البيئة ويتصرف بذكاء."
              ],
              [
                "<strong>RIA</strong> (American)",
                "Classes 3–6 only",
                "Requires easy programmability — excludes Manual (1) and Fixed Sequence (2).",
                "التصنيف الأمريكي بيشترط سهولة البرمجة، فبيعتبر الفئات من 3 لـ 6 بس روبوتات!"
              ],
              [
                "<strong>AFR</strong> (French — 4 Types)",
                "Types A, B, C, D",
                "<strong>A:</strong> Manual/telerobots · <strong>B:</strong> Automatic predetermined cycles · <strong>C:</strong> Programmable (PTP/Continuous) · <strong>D:</strong> Like C + sensors.",
                "<strong>A</strong> يدوي/عن بُعد · <strong>B</strong> أوتوماتيك بدورات محددة · <strong>C</strong> قابل للبرمجة · <strong>D</strong> زي C لكن مزود بحساسات."
              ]
            ]
          }
        },
        {
          "title": "3. The 7 Robot Components (🔥 High-Frequency Exam Question!)",
          "titleAr": "3. مكونات الروبوت السبعة (🔥 سؤال امتحانات متكرر جداً!)",
          "en": "Every industrial robot consists of <strong>7 essential components</strong>. Notice the classic human-body analogies from Dr. Tarek's slides:",
          "ar": "السؤال ده اتكرر بالنص في <strong>ميدتيرم 2024، فاينل 2022، فاينل 2025، وفاينل 2026</strong>! احفظ الـ 7 مكونات مع تشبيههم بجسم الإنسان عشان ما تنساش ولا واحد:",
          "table": {
            "headers": [
              "#",
              "Component",
              "Human Analogy",
              "Role (EN)",
              "الوظيفة (AR)"
            ],
            "rows": [
              [
                "1",
                "<strong>Manipulator (or Rover)</strong>",
                "Bones (العظام)",
                "Main mechanical body made of links, joints, and structural elements (alone it is NOT a robot).",
                "الهيكل الميكانيكي الرئيسي (الأذرع والمفاصل)، ولوحده لا يُعد روبوتاً."
              ],
              [
                "2",
                "<strong>End Effector</strong>",
                "Hand (اليد)",
                "Task-specific tool mounted on the last joint (gripper, welding torch, spray gun, drill).",
                "الأداة المركبة في نهاية الذراع لتنفيذ المهمة (ماسك، لحام، رش، شنيور)."
              ],
              [
                "3",
                "<strong>Actuators</strong>",
                "Muscles (العضلات)",
                "Power devices moving the joints (electric servo/stepper motors, hydraulic, pneumatic).",
                "المواتير والمشغلات اللي بتحرك المفاصل (كهربية أو هيدروليك أو نيوماتيك)."
              ],
              [
                "4",
                "<strong>Controller</strong>",
                "Cerebellum (المخيخ)",
                "Closes the feedback loop and converts processor commands into physical current/air/oil signals for actuators.",
                "المتحكم اللي بيترجم أوامر المعالج لإشارات فعلية للمواتير ويقفل دائرة التحكم."
              ],
              [
                "5",
                "<strong>Sensors</strong>",
                "Eyes &amp; Ears (الحواس)",
                "Collect internal robot state (joint positions/speeds) and external environment info (vision, force, proximity).",
                "الحساسات لقياس وضع المفاصل الداخلي ومعرفة البيئة المحيطة بالروبوت."
              ],
              [
                "6",
                "<strong>Processor</strong>",
                "Brain (المخ)",
                "Dedicated computer calculating required joint motions, velocities, and task logic.",
                "المعالج (الكمبيوتر) اللي بيحسب معادلات الحركة والسرعات والقرارات المنطقية."
              ],
              [
                "7",
                "<strong>Software</strong>",
                "The Book (الكتاب)",
                "3 types: (a) Operating System, (b) Robotic kinematics software, (c) Application routines (welding, assembly, vision).",
                "البرمجيات وتنقسم لـ 3 أنواع: نظام التشغيل، برنامج حسابات الحركة، وبرامج التطبيقات."
              ]
            ]
          }
        },
        {
          "title": "4. Degrees of Freedom (DOF), Joints & 5 Configurations",
          "titleAr": "4. درجات الحرية (DOF)، أنواع المفاصل، والتكوينات الخمسة",
          "en": "To freely place and orient a rigid body anywhere in 3D space requires <strong>6 DOF</strong>: 3 translations (x, y, z) + 3 orientations (rotations). <strong>Note:</strong> The end effector (gripper) is NOT counted as a DOF, and restricted joints may count as ½ DOF.",
          "ar": "أي جسم صلب في الفراغ الثلاثي الأبعاد بيحتاج <strong>6 درجات حرية (6 DOF)</strong> عشان يتحرك ويدور بحرية كاملة: 3 للإزاحة (x, y, z) و3 للدوران (التوجيه). لاحظ إن الـ End Effector لا يُحسب ضمن درجات الحرية.",
          "points": [
            {
              "head": "DOF Cases (< 6, = 6, > 6) & Human Arm",
              "en": "• <strong>DOF &lt; 6:</strong> Restricted/limited workspace orientations.<br>• <strong>DOF = 6:</strong> Full position &amp; orientation freedom in 3D.<br>• <strong>DOF &gt; 6 (Redundant):</strong> Infinite solutions to reach a pose — allows avoiding obstacles or picking shortest/fastest path (more computation).<br>• <strong>Human Arm = 7 DOF:</strong> Shoulder (3) + Elbow (1) + Wrist (3) (excluding hand).",
              "ar": "• لو <strong>DOF &lt; 6</strong>: حركة محدودة ومش بيقدر يوصل لكل الأوضاع.<br>• لو <strong>DOF &gt; 6 (Redundant)</strong>: عنده عدد لا نهائي من الحلول، زي ذراع الإنسان اللي فيه <strong>7 DOF</strong> (الكتف 3 + الكوع 1 + المعصم 3)، وده بيخليه يختار أقصر أو أسرع مسار ويتفادى العوائق."
            },
            {
              "head": "Joint Types (P, R, S)",
              "en": "• <strong>Prismatic (P):</strong> Linear sliding motion only.<br>• <strong>Revolute (R):</strong> Rotary motion around one axis.<br>• <strong>Spherical (S):</strong> Multi-axis ball rotation — hard to control, rarely used directly.",
              "ar": "• <strong>Prismatic (P)</strong>: مفصل خطي (حركة مستقيمة فقط).<br>• <strong>Revolute (R)</strong>: مفصل دوراني (يلف حول محور واحد).<br>• <strong>Spherical (S)</strong>: مفصل كروي متعدد المحاور (صعب التحكم فيه ونادر الاستخدام)."
            }
          ],
          "table": {
            "headers": [
              "Configuration",
              "Joints (Base → Hand)",
              "Workspace Shape",
              "Notes (EN / AR)"
            ],
            "rows": [
              [
                "<strong>Cartesian</strong> (Rectangular / Gantry)",
                "<code>3P</code> (P-P-P)",
                "Rectangular box (Cuboid)",
                "3 linear axes (x, y, z). Simple kinematics &amp; high rigidity. | متوازي مستطيلات."
              ],
              [
                "<strong>Cylindrical</strong>",
                "<code>R2P</code> (R-P-P)",
                "Hollow cylinder",
                "Base rotates + vertical &amp; radial slides. | أسطوانة مفرغة من الداخل."
              ],
              [
                "<strong>Spherical</strong> (Polar)",
                "<code>2RP</code> (R-R-P)",
                "Hollow sphere",
                "Rotating base + pitching shoulder + telescoping arm. | كرة مفرغة من الداخل."
              ],
              [
                "<strong>Articulated</strong> (Revolute)",
                "<code>3R</code> (R-R-R)",
                "Complex spherical dome",
                "Resembles human arm; <strong>most common industrial robot</strong>. | الأكثر شيوعاً في الصناعة."
              ],
              [
                "<strong>SCARA</strong>",
                "2–3 parallel <code>R</code> + 1 vertical <code>P</code>",
                "Cylindrical / kidney envelope",
                "<em>Selective Compliance Assembly Robot Arm</em> — ideal for fast horizontal assembly. | ممتاز لعمليات التجميع السريع."
              ]
            ]
          },
          "diagram": {
            "svg": "<svg viewBox=\"0 0 760 190\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Robot Workspaces\">\n  <style>\n    .t{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s{font:600 11px Inter,sans-serif;fill:#64748b}\n    .sh{fill:#3b82f6;fill-opacity:.16;stroke:#2563eb;stroke-width:2}\n    .sh2{fill:#0d9488;fill-opacity:.16;stroke:#0d9488;stroke-width:2}\n    .dash{stroke:#94a3b8;stroke-width:1.4;stroke-dasharray:4 3;fill:none}\n  </style>\n  <!-- Cartesian -->\n  <g transform=\"translate(20,18)\">\n    <polygon points=\"25,45 115,45 140,22 50,22\" class=\"sh\"/>\n    <rect x=\"25\" y=\"45\" width=\"90\" height=\"75\" class=\"sh\"/>\n    <polygon points=\"115,45 140,22 140,97 115,120\" class=\"sh\"/>\n    <line x1=\"50\" y1=\"22\" x2=\"50\" y2=\"97\" class=\"dash\"/>\n    <line x1=\"25\" y1=\"120\" x2=\"50\" y2=\"97\" class=\"dash\"/>\n    <line x1=\"50\" y1=\"97\" x2=\"140\" y2=\"97\" class=\"dash\"/>\n    <text x=\"82\" y=\"144\" text-anchor=\"middle\" class=\"t\">Cartesian (3P)</text>\n    <text x=\"82\" y=\"160\" text-anchor=\"middle\" class=\"s\">Rectangular Box</text>\n  </g>\n  <!-- Cylindrical -->\n  <g transform=\"translate(205,18)\">\n    <ellipse cx=\"80\" cy=\"36\" rx=\"52\" ry=\"16\" class=\"sh2\"/>\n    <ellipse cx=\"80\" cy=\"36\" rx=\"18\" ry=\"6\" fill=\"var(--surface,#fff)\" stroke=\"#0d9488\" stroke-width=\"1.6\"/>\n    <path d=\"M28,36 L28,108 A52,16 0 0,0 132,108 L132,36\" class=\"sh2\"/>\n    <line x1=\"62\" y1=\"36\" x2=\"62\" y2=\"108\" class=\"dash\"/>\n    <line x1=\"98\" y1=\"36\" x2=\"98\" y2=\"108\" class=\"dash\"/>\n    <text x=\"80\" y=\"144\" text-anchor=\"middle\" class=\"t\">Cylindrical (R2P)</text>\n    <text x=\"80\" y=\"160\" text-anchor=\"middle\" class=\"s\">Hollow Cylinder</text>\n  </g>\n  <!-- Spherical -->\n  <g transform=\"translate(390,18)\">\n    <circle cx=\"80\" cy=\"72\" r=\"52\" class=\"sh\"/>\n    <circle cx=\"80\" cy=\"72\" r=\"20\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/>\n    <ellipse cx=\"80\" cy=\"72\" rx=\"52\" ry=\"15\" class=\"dash\"/>\n    <polygon points=\"80,72 58,120 102,120\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n    <text x=\"80\" y=\"144\" text-anchor=\"middle\" class=\"t\">Spherical (2RP)</text>\n    <text x=\"80\" y=\"160\" text-anchor=\"middle\" class=\"s\">Hollow Sphere</text>\n  </g>\n  <!-- Articulated -->\n  <g transform=\"translate(575,18)\">\n    <path d=\"M80,20 C128,20 142,68 124,104 C112,122 96,120 92,100 L92,76 C92,62 68,62 68,76 L68,100 C64,120 48,122 36,104 C18,68 32,20 80,20 Z\" class=\"sh2\"/>\n    <rect x=\"68\" y=\"96\" width=\"24\" height=\"24\" rx=\"3\" fill=\"#64748b\" fill-opacity=\".35\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n    <text x=\"80\" y=\"144\" text-anchor=\"middle\" class=\"t\">Articulated (3R)</text>\n    <text x=\"80\" y=\"160\" text-anchor=\"middle\" class=\"s\">Complex Dome</text>\n  </g>\n</svg>",
            "caption": "Comparison of classic industrial robot workspace volumes (Cartesian, Cylindrical, Spherical, Articulated)."
          }
        },
        {
          "title": "5. Robot Reference Frames & 4 Programming Modes",
          "titleAr": "5. محاور الإسناد (Reference Frames) وأوضاع البرمجة الأربعة",
          "en": "Operators command robots using <strong>3 Reference Frames</strong> and program them via <strong>4 Programming Modes</strong> (another very frequent exam question!).",
          "ar": "أوضاع البرمجة الأربعة (Programming Modes) من أكتر الأسئلة اللي بتيجي في الميدتيرم والفاينل (اتكررت في 2022 و2024 و2025 و2026)!",
          "points": [
            {
              "head": "3 Reference Frames",
              "en": "1. <strong>World Reference Frame (x, y, z):</strong> Fixed universal frame; all joints move <em>simultaneously</em> to move the hand straight along world axes.<br>2. <strong>Joint Reference Frame:</strong> Moves <em>one joint individually</em> at a time (e.g., moving a revolute joint traces a circular arc).<br>3. <strong>Tool Reference Frame (n, o, a):</strong> Attached to and moves <em>with</em> the hand/tool; ideal for assembly and approaching objects.",
              "ar": "1. <strong>World Frame</strong>: محور ثابت للغرفة كلها، وكل المفاصل بتتحرك مع بعض عشان اليد تتحرك في خط مستقيم.<br>2. <strong>Joint Frame</strong>: بتحرك كل مفصل لوحده (لو دوراني هيرسم قوس دائري).<br>3. <strong>Tool Frame</strong>: محور راكب على اليد نفسها وبيتحرك معاها، ممتاز جداً في التجميع."
            },
            {
              "head": "4 Programming Modes (🔥 Exam Favorite)",
              "en": "1. <strong>Physical Setup:</strong> Operator physically adjusts mechanical hard stops and limit switches (hardware setup; simple fixed-sequence tasks).<br>2. <strong>Lead-Through (Teach):</strong> Operator jogs joints with a <em>teach pendant</em> and saves target points; playback is <strong>Point-to-Point</strong> (path <em>between</em> points is NOT controlled).<br>3. <strong>Continuous Walk-Through:</strong> Operator moves joints simultaneously along the exact path while controller continuously records; playback reproduces the exact trajectory (ideal for spray painting/welding).<br>4. <strong>Software Mode:</strong> Written offline or online as code; supports sensors, conditionals (<code>if...then</code>), loops, and branching (requires knowledge of robot OS).",
              "ar": "1. <strong>Physical Setup</strong>: ضبط ميكانيكي يدوي باستخدام Limit Switches ومصدات (بدون كود).<br>2. <strong>Lead-Through (Teach)</strong>: تحريك المفاصل بجهاز Teach Pendant وحفظ النقاط فقط؛ الحركة بتكون <strong>نقطة لنقطة (Point-to-Point)</strong> والمسار بين النقاط غير متحكم فيه.<br>3. <strong>Continuous Walk-Through</strong>: تحريك الذراع بإيدك على المسار بالكامل والروبوت بيسجل كل لحظة عشان يعيد نفس المسار بالظبط (ممتاز للدهان واللحام).<br>4. <strong>Software Mode</strong>: كتابة كود برمجي (أوفلاين أو أونلاين) يدعم الحساسات والشروط <code>if...then</code> وهو الأدق والأقوى."
            }
          ]
        },
        {
          "isRecordingNotes": true,
          "title": "6. 🎙️ Doctor's Recording Notes & Conceptual Traps (Lec 1 Audio · 57:43)",
          "titleAr": "6. 🎙️ ملاحظات الدكتور وتنبيهات المحاضرة من الريكورد (57:43)",
          "en": "Key scope rules, exam-style traps, and verbal explanations extracted directly from the full 57:43 Lecture 1 master recording (<code>Lec1 Robotics.m4a</code>; note <code>Lec1 Robotics.aac</code> is the same lecture starting at 10:57).",
          "ar": "أهم قواعد المنهج والفخاخ المفاهيمية والشروحات الشفوية المستخرجة بالكامل من ريكورد المحاضرة الأولى (<code>Lec1 Robotics.m4a</code> — 57 دقيقة، وملف <code>.aac</code> هو نفس المحاضرة بدون أول 11 دقيقة).",
          "points": [
            {
              "head": "🎯 Course Scope: Fixed Manipulators & P/R Joints Only [05:32, 39:40]",
              "en": "This introductory course focuses <strong>exclusively on Fixed Manipulators</strong> (not Mobile or Humanoid robots) and models <strong>ONLY Prismatic (P) and Rotary (R) joints</strong>. Spherical joints (S, 3 DOF like a human shoulder) are avoided because controlling them is too complex (<em>if a simpler joint does the job, use it</em>).",
              "ar": "المنهج يركز <strong>فقط على الـ Fixed Manipulators</strong>، ونشتغل على مفاصل <strong>Prismatic (P) و Rotary (R) فقط</strong>! المفاصل الكروية (Spherical) نتجنبها لصعوبة التحكم فيها (<em>إذا البسيط يؤدي الغرض ليه ألجأ للصعب؟</em>)."
            },
            {
              "head": "⚠️ The Welded Links Trap [09:10–09:42]",
              "en": "A joint connects two links <strong>only if it allows relative motion</strong>. If two links are rigidly welded together, they are <strong>NOT</strong> 2 links + 1 joint — they count as <strong>ONE single link</strong>!",
              "ar": "المفصل يربط لينكين <strong>بشرط السماح بحركة نسبية</strong>. لو لحمت لينكين في بعض لحام ثابت، لا يُحسبوا 2 لينك + 1 مفصل، بل يصبحوا <strong>لينك واحد فقط</strong>!"
            },
            {
              "head": "🔧 Why 6 DOF (Not 3 DOF) — Screwdriver Proof [34:04–36:20]",
              "en": "Common mistake: answering 3 DOF because space is 3D. Reaching a screw at <code>(2,3,4)</code> with 3 DOF achieves <em>position</em> only, but fails if the screwdriver is tilted ⇒ need <strong>3 Position + 3 Orientation = 6 DOF</strong>.",
              "ar": "خطأ شائع: قول 3 DOF لأن الفراغ ثلاثي الأبعاد. الوصول لمسمار عند <code>(2,3,4)</code> بـ 3 DOF يحقق المكان فقط ويفشل لو المفك مائل ← نحتاج <strong>3 للمكان + 3 للتوجيه = 6 DOF</strong>."
            },
            {
              "head": "📐 3 Configuration Rules & Traps [40:00–42:40]",
              "en": "1) Always read strictly from the <strong>Base</strong> (<code>R2P ≠ 2RP</code>). 2) <strong>EXCLUDE the Hand / End-Effector</strong> when naming configuration. 3) Two completely different robots can share the same notation (e.g., two distinct <code>3R</code> robots) — configuration gives only a <em>preliminary picture</em>, not exact geometry.",
              "ar": "1) الترتيب دائماً من <strong>القاعدة (Base)</strong> (<code>R2P ≠ 2RP</code>). 2) <strong>لا تشمل الـ Hand</strong> في تسمية التكوين. 3) روبوتين بشكلين مختلفين تماماً ممكن يكونوا الاتنين <code>3R</code> — التكوين يعطي تصوراً مبدئياً فقط."
            },
            {
              "head": "🌐 RIA vs. Japanese Trap & World Origin Myth [24:37, 46:44]",
              "en": "The American (RIA) definition requires <em>easily programmed</em>, so it <strong>excludes Japanese Classes 1 &amp; 2</strong> (only Classes 3–6 count). Also, a robot does <strong>NOT</strong> have to be mounted at World Origin <code>(0,0,0)</code> — its base pose just needs to be <em>known</em>.",
              "ar": "التعريف الأمريكي (RIA) يشترط سهولة البرمجة، لذا <strong>يستبعد الفئتين اليابانيتين 1 و2</strong> (يشمل 3–6 فقط). ولا يشترط تثبيت الروبوت عند نقطة الأصل <code>(0,0,0)</code> طالما موقعه معروف."
            },
            {
              "head": "🕹️ Lead-Through vs. Continuous Walk-Through [52:03–54:40]",
              "en": "<strong>Lead-Through:</strong> only discrete target points matter (path between points can detour around obstacles — e.g., unscrewing bolts at A, B, C). <strong>Continuous Walk-Through:</strong> every intermediate point on the contour matters (cutting, welding, painting, drawing).",
              "ar": "<strong>Lead-Through:</strong> المهم النقاط المستهدفة فقط بغض النظر عن المسار البيني (تجاوز العقبات عادي). <strong>Continuous Walk-Through:</strong> المسار البيني بالكامل حاسم (القص، اللحام، الدهان، الرسم)."
            }
          ],
          "callout": {
            "type": "warn",
            "title": "⚠️ Doctor's Strong Study & Course Warnings [00:39, 56:08–57:37]",
            "en": "<strong>Slides are ONLY headings — never sufficient alone!</strong> Full details live in the lecture explanations and textbook. The course is easy but strictly <em>cumulative</em>, attendance is taken randomly, <strong>Sections are even more important</strong>, and surprise pop quizzes can happen any lecture (always bring 2 foolscap sheets + pen).",
            "ar": "<strong>السلايدز مجرد رؤوس موضوعات وعمرها ما تكون كافية لوحدها!</strong> التفاصيل في شرح المحاضرة والكتاب. المادة سهلة لكنها تراكمية تماماً، الغياب عشوائي، <strong>السكشن أهم كمان</strong>، والكويز المفاجئ وارد في أي محاضرة."
          }
        },
        {
          "id": "lec1-itr-extras",
          "title": "7. 🆕 ITR Syllabus Additions: Asimov's 3 Laws, Pros/Cons, 5 Robot Categories & Holonomic Mobile Robots",
          "titleAr": "7. 🆕 إضافات مجلد New (منهج ITR): قوانين أسيموف، المميزات والعيوب، الـ 5 فئات والروبوتات الهولونومية",
          "en": "Essential theory from Dr. Emad's <code>Lect 1 - Intro to Robotics.pdf</code>, <code>Different Categories of Robot.ppsx</code>, <code>Holonomic and Non Holonomic Mobile Robot.ppsx</code>, and <code>Sheet 2</code> that complements Dr. Tarek's Lecture 1.",
          "ar": "مفاهيم أساسية من محاضرة د. عماد الأولى وملفات الفئات والروبوتات المتنقلة وشيت 2 غير الموجودة في سلايدات د. طارق.",
          "points": [
            {
              "head": "📜 RIA (1969) Exact Definition, Humanoid & Interdisciplinary Fields",
              "en": "<strong>RIA (1969):</strong> <em>\"A re-programmable, multi-functional manipulator designed to move materials, parts, tools or specialized devices through various programmed motions for the performance of a variety of tasks.\"</em><br>• <strong>Humanoid Robot:</strong> Machines that mimic human motions &amp; behavior (e.g., Atlas, InMoov).<br>• <strong>5 Interdisciplinary Fields:</strong> Mechanical Eng., Electrical &amp; Electronic Eng., Computer Science, Cognitive Sciences, and Biology.<br>• <strong>Extended History:</strong> <code>1983</code> university robotics courses began; <code>2002</code> &gt;5,300 robots ordered in North America; <code>2014</code> IFR reported +29% growth to <code>229,261 units</code>; <code>2010–present</code> autonomous vehicles &amp; drones.",
              "ar": "<strong>تعريف RIA (1969):</strong> ذراع قابل لإعادة البرمجة ومتعدد الوظائف مصمم لتحريك المواد والأجزاء والأدوات عبر حركات مبرمجة لأداء مهام متنوعة.<br>• <strong>الروبوت البشري (Humanoid):</strong> آلات تحاكي حركة وسلوك الإنسان (مثل Atlas وInMoov).<br>• <strong>العلوم الـ 5 المتداخلة:</strong> هندسة ميكانيكية، كهربية وإلكترونية، علوم الحاسب، العلوم المعرفية (Cognitive)، والبيولوجيا.<br>• <strong>تواريخ إضافية:</strong> 1983 بداية تدريس الروبوتات بالجامعات؛ 2002 أكثر من 5,300 روبوت بأمريكا الشمالية؛ 2014 تقرير IFR بنمو 29% ليصل إلى 229,261 وحدة."
            },
            {
              "head": "⚖️ Asimov's Three Laws of Robotics (Isaac Asimov)",
              "en": "<strong>Law 1:</strong> A robot may not injure a human being or, through inaction, allow a human being to come to harm.<br><strong>Law 2:</strong> A robot must obey orders given by human beings except where such orders conflict with the First Law.<br><strong>Law 3:</strong> A robot must protect its own existence as long as such protection does not conflict with the First or Second Laws.",
              "ar": "<strong>القانون الأول:</strong> لا يجوز للروبوت إيذاء إنسان أو السماح بتعرضه للأذى بالتقاعس.<br><strong>القانون الثاني:</strong> يجب أن يطيع أوامر البشر إلا إذا تعارضت مع القانون الأول.<br><strong>القانون الثالث:</strong> يجب أن يحمي وجوده بشرط ألا يتعارض ذلك مع القانون الأول أو الثاني."
            },
            {
              "head": "👍 Advantages (7) vs. 👎 Disadvantages (4 Groups) & 3 Software Program Groups",
              "en": "<strong>Advantages (7):</strong> (1) Higher productivity, safety, efficiency, quality &amp; consistency; (2) Work in hazardous environments; (3) Need no environmental comfort (lighting, A/C, ventilation, noise protection); (4) Work continuously without fatigue; (5) Repeatable precision; (6) Much more accurate than humans; (7) Process multiple stimuli/tasks simultaneously.<br><strong>Disadvantages (4):</strong> (1) Cannot respond to unprogrammed emergencies; (2) Need safety measures to avoid injuring operators/machines; (3) Limited cognition/creativity/decision-making, limited DOF/dexterity, limited sensors/vision &amp; real-time response; (4) Costly (initial equipment/installation, manufacturing integration, peripherals, training, programming).<br><strong>3 Software Groups (Sheet 2 Official Key):</strong> (1) <em>Operating System</em> (controls processor), (2) <em>Main Robotic Functionality Program</em> (calculates required motions), (3) <em>Application-Oriented Routines</em> (task-specific programs). Also note: Controller &amp; Processor may be integrated into one unit or kept separate.",
              "ar": "<strong>المميزات (7):</strong> زيادة الإنتاجية والأمان والجودة، العمل في البيئات الخطرة، لا يحتاج إضاءة أو تكييف أو تهوية، عمل مستمر، تكرارية ودقة تفوق البشر، ومعالجة عدة مهام معاً.<br><strong>العيوب (4 مجموعات):</strong> (1) لا يتصرف في الطوارئ غير المبرمجة، (2) يتطلب احتياطات أمان، (3) محدودية الإدراك والإبداع والمهارة اليدوية والحساسات والاستجابة الفورية، (4) التكلفة العالية (شراء، دمج، ملحقات، تدريب، برمجة).<br><strong>مجموعات البرامج الـ 3 (شيت 2):</strong> (1) نظام التشغيل، (2) برنامج الوظائف الأساسية لحساب الحركة، (3) برامج التطبيقات الخاصة بالمهمة."
            },
            {
              "head": "🌍 5 Categories of Robots by Operating Environment",
              "en": "1) <strong>Terrestrial:</strong> Ground movement — mostly wheeled, also tracks or legs; exotic designs climb, roll, or slither (e.g., Robot Snakes).<br>2) <strong>Humanoid with AI:</strong> Bipedal human-like robots powered by AI.<br>3) <strong>Aquatic:</strong> Operate in water — usually neutrally buoyant with water jets or propellers.<br>4) <strong>Airborne:</strong> Flying robots — helicopters, fixed-wing aircraft, dirigibles (air balloons), or controlled parachutes.<br>5) <strong>Space:</strong> Microgravity independently propelled \"free flyers\" (e.g., satellites).",
              "ar": "1) <strong>أرضية (Terrestrial):</strong> تتحرك على الأرض (عجلات، جنزير، أرجل، أو ثعابين روبوتية متسلقة/زاحفة). 2) <strong>بشرية بذكاء اصطناعي (Humanoid with AI)</strong>. 3) <strong>مائية (Aquatic):</strong> غالباً متعادلة الطفو بدفع مائي أو مراوح. 4) <strong>جوية (Airborne):</strong> مروحيات، طائرات ثابتة الجناح، مناطيد أو مظلات موجهة. 5) <strong>فضائية (Space):</strong> تعمل في انعدام الجاذبية كالأقمار الصناعية."
            }
          ],
          "table": {
            "headers": [
              "Mobile Robot Type · النوع",
              "Definition · التعريف",
              "Physical Caveat & Examples · ملاحظات وأمثلة"
            ],
            "rows": [
              [
                "<strong>Holonomic</strong><br>(هولونومي)",
                "Can move <em>instantaneously</em> in any direction in its DOF space without rotating first.<br>يمكنه التحرك لحظياً في أي اتجاه داخل درجات حريته.",
                "Strictly theoretical: true instantaneous motion is impossible because every real robot has <strong>mass (inertia)</strong>. Example: office chair with castor wheels."
              ],
              [
                "<strong>Omni-Directional</strong><br>(متعدد الاتجاهات)",
                "Can move in any direction in practice, taking finite time to accelerate due to mass.<br>يتحرك في أي اتجاه عملياً مع زمن تسارع بسبب الكتلة.",
                "Treated generally as <strong>Holonomic</strong> (e.g., omnidirectional wheel robots / dwarf robots)."
              ],
              [
                "<strong>Non-Holonomic</strong><br>(غير هولونومي)",
                "<strong>Cannot</strong> move instantaneously in any direction; restricted by kinematic/dynamic constraints (e.g., cannot slide sideways).<br>لا يستطيع التحرك لحظياً في أي اتجاه بسبب قيود حركية.",
                "Examples: <strong>Standard Car (parallel parking)</strong> and standard <strong>Differential-Drive Robot</strong>."
              ]
            ]
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "27:20",
          "title": "⭐ Chapter One Robotics (27:20) — Unimate Community · جامعة المنوفية",
          "url": "https://www.youtube.com/watch?v=XIbzgvifkz8&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
          "note": "شرح عربي مطابق 100% لكتاب ومنهج د. طارق — يغطي الفصل الأول بالكامل (م1 + بداية م2) في 27 دقيقة!"
        },
        {
          "lang": "AR",
          "title": "مقدمة كينماتيكا الروبوتات الصناعية — شرح بالعربي (La5bta)",
          "url": "https://www.youtube.com/watch?v=W2Gqpyaf0Wg",
          "note": "مراجعة عربية سريعة لأساسيات ومفاهيم الروبوتات الصناعية (Ch. 1)."
        },
        {
          "lang": "EN",
          "title": "Everything About Degrees of Freedom of a Robot — Mecharithm (Lesson 3)",
          "url": "https://www.youtube.com/watch?v=ah7Wm0FHKvI",
          "note": "Visual breakdown of links, P & R joints, and why 6 DOF = 3 Position + 3 Orientation."
        },
        {
          "lang": "EN",
          "title": "Types of Robot Configuration: Cartesian, Cylindrical, Spherical, Articulated & SCARA — Shubham Kola",
          "url": "https://www.youtube.com/watch?v=a4ca04wG-cA",
          "note": "Concise walkthrough of every Ch. 1 robot configuration on the slides."
        }
      ],
      "quiz": [
        {
          "q": "According to the American (RIA) classification, which JIRA classes are considered true robots?",
          "qAr": "طبقاً للتصنيف الأمريكي (RIA)، أي فئات من التصنيف الياباني (JIRA) تُعتبر روبوتات حقيقية؟",
          "options": [
            "Classes 1 to 6",
            "Classes 3 to 6 only",
            "Classes 5 and 6 only",
            "Classes 2 to 4 only"
          ],
          "correct": 1,
          "expEn": "RIA requires a robot to be easily programmable, so it includes only JIRA Classes 3 (Variable Sequence), 4 (Playback), 5 (NC), and 6 (Intelligent), excluding Manual (1) and Fixed Sequence (2).",
          "expAr": "التصنيف الأمريكي بيشترط سهولة إعادة البرمجة، لذلك بيضم الفئات من 3 إلى 6 فقط ويستبعد الفئة 1 (اليدوي) والفئة 2 (ثابت التتابع)."
        },
        {
          "q": "In the human-body analogy for the 7 robot components, what corresponds to the Controller and the Processor?",
          "qAr": "في تشبيه مكونات الروبوت بجسم الإنسان، ماذا يمثل كل من الـ Controller والـ Processor؟",
          "options": [
            "Controller = Muscles, Processor = Bones",
            "Controller = Cerebellum, Processor = Brain",
            "Controller = Hand, Processor = Eyes",
            "Controller = Brain, Processor = The Book"
          ],
          "correct": 1,
          "expEn": "Controller = Cerebellum (regulates actuator motion), Processor = Brain (computes kinematics & decisions), Actuators = Muscles, Manipulator = Bones, Software = The Book.",
          "expAr": "الـ Controller يمثل المخيخ (Cerebellum) لأنه بينظم حركة العضلات/المواتير، والـ Processor يمثل المخ (Brain) اللي بيحسب وياخد القرارات."
        },
        {
          "q": "How many Degrees of Freedom (DOF) does the human arm have (excluding the hand), and why is a robot with >6 DOF called redundant?",
          "qAr": "كم عدد درجات الحرية لذراع الإنسان (بدون اليد)، ولماذا يُسمى الروبوت الأكثر من 6 DOF بالـ Redundant؟",
          "options": [
            "6 DOF; it cannot reach any point",
            "7 DOF; it has infinite solutions to reach a pose",
            "5 DOF; it moves only in 2D",
            "8 DOF; it has no actuators"
          ],
          "correct": 1,
          "expEn": "Human arm = 7 DOF (Shoulder 3 + Elbow 1 + Wrist 3). Because 3D space needs only 6 DOF, having >6 DOF gives infinite kinematic solutions (redundant), letting it choose shortest/fastest paths.",
          "expAr": "ذراع الإنسان له 7 درجات حرية (3 كتف + 1 كوع + 3 معصم). وبما إن الفراغ محتاج 6 بس، فأي زيادة بتدي عدد لا نهائي من الحلول (Redundant) لاختيار أقصر مسار أو تفادي العوائق."
        },
        {
          "q": "Which robot configuration has joint order R2P (1 Revolute + 2 Prismatic) and a hollow cylinder workspace?",
          "qAr": "أي تكوين للروبوت مكون من مفاصل R2P (مفصل دوراني + مفصلين خطيين) ومساحة عمله أسطوانة مفرغة؟",
          "options": [
            "Cartesian (3P)",
            "Cylindrical (R2P)",
            "Spherical (2RP)",
            "Articulated (3R)"
          ],
          "correct": 1,
          "expEn": "Configurations are read from base to hand: Cartesian = 3P (box), Cylindrical = R2P (hollow cylinder), Spherical = 2RP (hollow sphere), Articulated = 3R.",
          "expAr": "التكوين الأسطواني (Cylindrical) يتكون من R2P ومساحة عمله أسطوانة مفرغة من الداخل بسبب جسم عمود الروبوت."
        },
        {
          "q": "In which programming mode is the path BETWEEN taught points NOT controlled during playback?",
          "qAr": "في أي وضع من أوضاع البرمجة يكون المسار بين النقاط المحفوظة غير مُتحكَّم فيه أثناء التشغيل؟",
          "options": [
            "Continuous Walk-Through Mode",
            "Lead-Through (Teach) Mode",
            "Software Mode",
            "Intelligent Sensor Mode"
          ],
          "correct": 1,
          "expEn": "Lead-Through (Teach) saves discrete target points via teach pendant and plays back Point-to-Point (path between points is not controlled). Continuous Walk-Through records the entire trajectory.",
          "expAr": "في وضع Lead-Through (Teach) بتسجل نقط محددة بس، والروبوت بيتحرك Point-to-Point من غير ما يتحكم في شكل المسار بين النقطتين."
        },
        {
          "q": "Which reference frame moves WITH the robot hand and is most useful for approaching an object or assembly?",
          "qAr": "أي محور إسناد يتحرك مع يد الروبوت ويكون الأنسب للاقتراب من الأجسام والتجميع؟",
          "options": [
            "World Reference Frame",
            "Joint Reference Frame",
            "Tool Reference Frame",
            "Fixed Base Frame"
          ],
          "correct": 2,
          "expEn": "The Tool Reference Frame (n, o, a) is attached to the end effector and moves with it, making insertion and assembly motions intuitive.",
          "expAr": "محور الأداة (Tool Reference Frame) بيكون مثبت على اليد ويتحرك معاها، فبيسهل جداً الاقتراب من الأجسام وعمليات التجميع."
        },
        {
          "q": "What does SCARA stand for?",
          "qAr": "ما هو اختصار SCARA؟",
          "options": [
            "Servo Controlled Articulated Robot Arm",
            "Selective Compliance Assembly Robot Arm",
            "Spherical Coordinate Automated Robot Arm",
            "Smart Computerized Actuator Robot Arm"
          ],
          "correct": 1,
          "expEn": "SCARA = Selective Compliance Assembly Robot Arm (2–3 parallel revolute joints in the horizontal plane + 1 vertical prismatic joint).",
          "expAr": "SCARA اختصار لـ Selective Compliance Assembly Robot Arm ويتميز بمفاصل دورانية متوازية في المستوى الأفقي ومفصل خطي رأسي."
        }
      ]
    },
    {
      "id": "lec2",
      "kind": "lecture",
      "badge": "Lecture 2 · Ch. 1 & 2",
      "shortTitle": "Lec 2: Specs, Workspace & Frames",
      "shortTitleAr": "م2: المواصفات ومساحة العمل والمحاور",
      "title": "Lecture 2: Robot Characteristics, Workspace, Applications & Matrix Representation of Points, Vectors & Frames",
      "titleAr": "المحاضرة الثانية: خصائص الروبوت ومساحة العمل + بداية الكينماتيكس وتمثيل النقاط والمتجهات والمحاور بالمصفوفات",
      "summary": "Payload, Reach (dexterous vs nondexterous), Precision vs Repeatability, Workspace rules, 12 Applications + Ch. 2 Kinematics intro: Points, Homogeneous Vectors (scale w), Local Frame (n,o,a) 4×4 matrix & 6 orthonormality constraints.",
      "summaryAr": "مواصفات الروبوت (الحمولة، المدى، الدقة مقابل التكرارية)، قواعد مساحة العمل، التطبيقات + مدخل الفصل الثاني (Kinematics): تمثيل النقاط والمتجهات بمعامل القياس w، ومصفوفة الإطار 4×4 وشروط التعامد الستة.",
      "sources": [
        "L02-Robotics-1.pdf / FEE-Robotics-2021-L02.pdf",
        "Robotics Book-TYK-2022-Chap1-2.pdf",
        "Chapter 2.pdf",
        "ch2.pdf",
        "ch.1 & ch.2 (روبوتات صناعيه 1).pdf",
        "Lecture 2/Record_/Lec2 Robotics.aac (1:19:17)",
        "new/Lect 3 Robot Manipulator Configurations.pdf",
        "new/Task Space and Workspace.mp4",
        "new/Robitcs L(1-4) By Fatma Kasem.pdf"
      ],
      "tags": [
        "payload",
        "reach",
        "dexterous",
        "precision",
        "repeatability",
        "workspace",
        "kinematics",
        "scale factor",
        "unit vector",
        "frame",
        "n o a",
        "cross product"
      ],
      "blocks": [
        {
          "title": "1. Robot Characteristics (Specifications)",
          "titleAr": "1. خصائص ومواصفات الروبوت",
          "en": "Four key specifications define industrial robot performance:",
          "ar": "أربع مواصفات أساسية بتحدد كفاءة أي روبوت صناعي قبل ما تشتريه أو تصممه:",
          "points": [
            {
              "head": "Payload (الحمولة المقننة)",
              "en": "The weight a robot can carry and <strong>STILL remain within its other specifications</strong> (accuracy, trajectory). It is <strong>NOT</strong> the maximum structural load, and is usually small compared to the robot's own weight (e.g., robot weight 590 lbs, payload 35 lbs).",
              "ar": "الوزن اللي يقدر الروبوت يشيله <strong>مع الحفاظ على باقي مواصفاته ودقته</strong>. مش هو أقصى وزن يقدر يرفعه! (مثلاً روبوت وزنه 590 رطل ممكن حمولته تكون 35 رطل بس، وعملياً بنزود 10% أمان عن وزن القطعة)."
            },
            {
              "head": "Reach — Dexterous vs. Nondexterous Points",
              "en": "Maximum distance reachable within the workspace (depends on link lengths &amp; joint configuration). <strong>Dexterous points</strong> (interior) can be reached in <em>any</em> desired orientation; <strong>Nondexterous points</strong> (near inner/outer boundaries) cannot be reached in arbitrary orientations.",
              "ar": "المدى (Reach) هو أقصى مسافة بيوصلها الروبوت. النقاط الداخلية اسمها <strong>Dexterous</strong> (يقدر يوصلها بأي زاوية توجيه)، والنقاط القريبة من الحدود اسمها <strong>Nondexterous</strong> (ما يقدرش يوجه اليد فيها براحته)."
            },
            {
              "head": "Precision (Accuracy) vs. Repeatability (🔥 Exam Rule!)",
              "en": "• <strong>Precision (Validity / Accuracy):</strong> How accurately a specified target point is reached; depends on actuator/feedback resolution (~0.001 in). It is a <strong>fixed/systematic error → CAN be corrected</strong> in software (add/subtract offset).<br>• <strong>Repeatability (Variability):</strong> How accurately the <em>same point</em> is reached on repeated motions (tightness of cluster). It is a <strong>random error → CANNOT be fixed</strong>.<br><strong>Golden Rule: Repeatability is MUCH MORE IMPORTANT than Precision!</strong>",
              "ar": "• <strong>الدقة (Precision)</strong>: مدى قربك من النقطة المطلوبة، وخطأها <strong>ثابت (Fixed Error)</strong> يعني تقدر تصلحه بالبرمجة (تجمع أو تطرح الفرق).<br>• <strong>التكرارية (Repeatability)</strong>: مدى وصولك لنفس النقطة بالظبط كل مرة تكرر فيها الحركة، وخطأها <strong>عشوائي (Random Error)</strong> ما تقدرش تصلحه!<br><strong>القاعدة الذهبية: الـ Repeatability أهم بكتير من الـ Precision!</strong>"
            }
          ]
        },
        {
          "title": "2. Robot Workspace & Applications",
          "titleAr": "2. مساحة العمل (Workspace) وتطبيقات الروبوت",
          "en": "The <strong>Workspace</strong> is the collection of all points the robot can reach. It is determined <strong>mathematically</strong> (from link/joint equations &amp; limits) or <strong>empirically</strong> (moving each joint through its range).<br><strong>Classic Exam Fill-in-the-Blank (Final 2022 Q5-a):</strong><br>\"The <strong>shape</strong> of the workspace depends on <u>the robot configuration (joint types &amp; arrangement)</u>, while the <strong>dimensions</strong> depend on <u>the link lengths and joint travel limits</u>.\"",
          "ar": "<strong>مساحة العمل (Workspace)</strong> هي كل النقاط اللي يقدر الروبوت يوصلها، وبنحددها رياضياً أو عملياً.<br><strong>سؤال أكمل مشهور جداً في الفاينل:</strong> <strong>شكل</strong> مساحة العمل يعتمد على <u>نوع وترتيب المفاصل (Robot Configuration)</u>، بينما <strong>أبعاد</strong> مساحة العمل تعتمد على <u>أطوال الأذرع وحدود حركة المفاصل</u>.",
          "points": [
            {
              "head": "12 Major Robot Applications (Ch. 1)",
              "en": "Machine loading, Pick-and-place, Welding (most common in auto industry), Spray Painting, Inspection (vision/X-ray/ultrasound), Assembly, Manufacturing (drilling/cutting/PCB), Medical microsurgery, Assisting disabled persons, Hazardous environments (nuclear/mines), Underwater (<strong>AUV</strong>), Aerial (<strong>UAV</strong>), Space &amp; Home/Toys.",
              "ar": "التطبيقات: تحميل الماكينات، النقل والترتيب (Pick &amp; Place)، اللحام (الأشهر في مصانع السيارات)، الدهان، الفحص، التجميع، التصنيع، الجراحات الطبية، مساعدة ذوي الهمم، البيئات الخطرة، الغواصات الآلية (AUV)، الدرونز (UAV)، الفضاء، والمنازل."
            }
          ]
        },
        {
          "title": "3. Ch. 2 Kinematics: Points, Vectors & Scale Factor (w)",
          "titleAr": "3. الفصل الثاني (Kinematics): تمثيل النقاط والمتجهات ومعامل القياس w",
          "en": "<strong>Kinematics</strong> is the branch of mechanics studying motion <em>without reference to the forces</em> causing it. A point is <code>P = p<sub>x</sub>i + p<sub>y</sub>j + p<sub>z</sub>k</code>, and a vector from A to B has components <code>v<sub>x</sub> = B<sub>x</sub> − A<sub>x</sub></code>, etc. In homogeneous 4×1 matrix form we include a 4th element <strong>w (scale factor)</strong>:",
          "ar": "علم <strong>الكينماتيكس (Kinematics)</strong> بيدرس حركة الروبوت <em>من غير ما يدخل في القوى والعزوم</em> المسببة للحركة. لتمثيل أي نقطة أو متجه في شكل مصفوفة 4×1 بنضيف صف رابع اسمه <strong>معامل القياس (Scale Factor = w)</strong>:",
          "formulas": [
            {
              "label": "Homogeneous Vector & Scale Factor Rules",
              "html": "<b>V</b> = <table class=\"mat\"><tbody><tr><td>a<sub>x</sub></td></tr><tr><td>a<sub>y</sub></td></tr><tr><td>a<sub>z</sub></td></tr><tr><td>w</td></tr></tbody></table> &nbsp;where&nbsp; v<sub>x</sub> = <span class=\"frac\"><span class=\"num\">a<sub>x</sub></span><span class=\"den\">w</span></span>, v<sub>y</sub> = <span class=\"frac\"><span class=\"num\">a<sub>y</sub></span><span class=\"den\">w</span></span>, v<sub>z</sub> = <span class=\"frac\"><span class=\"num\">a<sub>z</sub></span><span class=\"den\">w</span></span> &nbsp;&nbsp;|&nbsp;&nbsp; <b>w = 1</b>: position/length vector &nbsp;|&nbsp; <b>w = 0</b>: direction / unit vector",
              "ar": "لو <strong>w = 1</strong> يبقى متجه موقع/طول عادي؛ لو <strong>w &gt; 1</strong> القيم بتتضرب في w؛ ولو <strong>w = 0</strong> يبقى ده <strong>متجه وحدة (Unit Vector)</strong> بيعبّر عن الاتجاه فقط وطوله = 1."
            },
            {
              "label": "Lecture Examples 1 & 2",
              "html": "<b>Ex 1:</b> V = 3i + 4j + 12k &nbsp;⇒&nbsp; scale 3: <table class=\"mat\"><tbody><tr><td>9</td></tr><tr><td>12</td></tr><tr><td>36</td></tr><tr><td>3</td></tr></tbody></table> ,&nbsp; ||V|| = √(9+16+144) = 13 &nbsp;⇒&nbsp; V<sub>unit</sub> = <table class=\"mat\"><tbody><tr><td>3/13</td></tr><tr><td>4/13</td></tr><tr><td>12/13</td></tr><tr><td>0</td></tr></tbody></table><br><b>Ex 2:</b> Length 5 along unit vector q = [0.5, 0.5, q<sub>z</sub>, 0]<sup>T</sup> ⇒ q<sub>z</sub> = √(1 − 0.25 − 0.25) = 0.707 ⇒ P = <table class=\"mat\"><tbody><tr><td>2.5</td></tr><tr><td>2.5</td></tr><tr><td>3.5355</td></tr><tr><td>1</td></tr></tbody></table>",
              "ar": "انتبه في مثال 2: لما ضربنا متجه الوحدة في الطول 5 عشان نكوّن المتجه P، العنصر الرابع تحت بيكون <strong>1 مش 5</strong> لأن P متجه طول حقيقي!"
            }
          ]
        },
        {
          "title": "4. Representing a Frame & Rigid Body (4×4 Matrix & 6 Constraints)",
          "titleAr": "4. تمثيل المحاور والجسم الصلب (مصفوفة 4×4 والقيود الستة)",
          "en": "We use two frames: the fixed Universal frame <code>F<sub>x,y,z</sub></code> and a local/moving frame <code>F<sub>n,o,a</sub></code> attached to the object/hand (<strong>n</strong> = Normal, <strong>o</strong> = Orientation, <strong>a</strong> = Approach) with origin at <code>P = (p<sub>x</sub>, p<sub>y</sub>, p<sub>z</sub>)</code>. Although the 4×4 matrix has 12 variable numbers (9 rotation + 3 position), <strong>6 constraints</strong> reduce it to exactly <strong>6 DOF</strong>!",
          "ar": "عشان نوصف أي جسم صلب أو يد روبوت بالكامل (موقعه + اتجاهه) بنربط بيه محور محلي اسمه <code>(n, o, a)</code> ونكتبه في مصفوفة 4×4: أول 3 أعمدة هما اتجاه المحاور <code>n, o, a</code> والعمود الرابع هو موقع نقطة الأصل <code>p</code>. رغم إن فيها 12 رقم، في <strong>6 قيود تعامد ووحدة طول</strong> بيخلّوا المعلومات المستقلة 6 فقط (6 DOF).",
          "formulas": [
            {
              "label": "4×4 Homogeneous Frame Matrix & Orthonormality Constraints",
              "html": "<b>F</b> = <table class=\"mat\"><tbody><tr><td>n<sub>x</sub></td><td>o<sub>x</sub></td><td>a<sub>x</sub></td><td>p<sub>x</sub></td></tr><tr><td>n<sub>y</sub></td><td>o<sub>y</sub></td><td>a<sub>y</sub></td><td>p<sub>y</sub></td></tr><tr><td>n<sub>z</sub></td><td>o<sub>z</sub></td><td>a<sub>z</sub></td><td>p<sub>z</sub></td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;&nbsp; Constraints: &nbsp; |n|=|o|=|a|=1 ,&nbsp; n·o = o·a = a·n = 0 ,&nbsp; <b>n × o = a</b> ,&nbsp; <b>o × a = n</b> ,&nbsp; <b>a × n = o</b>",
              "ar": "قاعدة ذهبية لإيجاد العناصر الناقصة في أي مصفوفة إطار: استخدم الضرب الاتجاهي (Cross Product) <strong>n × o = a</strong> و <strong>o × a = n</strong> بدل الضرب القياسي لوحده، لأن الضرب القياسي بيدي إشارة ± ممكن تخالف قاعدة اليد اليمنى!"
            },
            {
              "label": "Lecture Quiz (Q-2.6) Worked Solution",
              "html": "F = <table class=\"mat\"><tbody><tr><td>?</td><td>0</td><td>−1</td><td>5</td></tr><tr><td>?</td><td>0</td><td>0</td><td>3</td></tr><tr><td>?</td><td>−1</td><td>0</td><td>2</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;⇒&nbsp; n = o × a = [0, 0, −1]<sup>T</sup> × [−1, 0, 0]<sup>T</sup> = <b>[0, 1, 0]<sup>T</sup></b>",
              "ar": "ببساطة: العمود الأول n هو حاصل ضرب o × a، فطلعت n = [0, 1, 0]<sup>T</sup> مباشرة وبإشارة مضمونة 100%!"
            }
          ]
        },
        {
          "isRecordingNotes": true,
          "title": "5. 🎙️ Doctor's Recording Notes, Slide Correction & Exam Traps (Lec 2 Audio · 1:19:17)",
          "titleAr": "5. 🎙️ ملاحظات الدكتور وتصحيح خطأ السلايد وتنبيهات الامتحان (1:19:17)",
          "en": "Critical definitions, repeated exam warnings, board examples, and a live slide correction extracted from the full 1:19:17 Lecture 2 recording.",
          "ar": "أهم التعريفات الدقيقة، التنبيهات المتكررة للامتحان، أمثلة السبورة، وتصحيح خطأ في السلايد مستخرجة بالكامل من ريكورد المحاضرة الثانية (ساعة و19 دقيقة).",
          "points": [
            {
              "head": "⚠️ Payload Definition Trap (Repeated Twice) [01:00–02:20]",
              "en": "Defining Payload as just <em>“the maximum weight a robot can carry”</em> is <strong>WRONG</strong>! You <strong>MUST</strong> add: <strong>“…while still remaining able to perform its intended tasks”</strong> (a weightlifter can lift 200 kg briefly, not walk around working with it).",
              "ar": "تعريف الـ Payload بأنه «أكبر وزن يقدر الروبوت يشيله» فقط <strong>خطأ!</strong> لازم تضيف الشرط الأساسي: <strong>«ويظل قادراً على تنفيذ المهام المطلوبة منه»</strong> (زي رافع الأثقال اللي يشيل 200 كجم لحظياً بس ميقدرش يشتغل بيها)."
            },
            {
              "head": "🎯 Workspace Shape vs. Dimensions Trap (Repeated 5+ Times) [03:00–19:50]",
              "en": "Never write vaguely “the links” or “the joints”! State the exact parameter: <strong>Workspace SHAPE</strong> is determined by <strong>joint TYPES</strong>; <strong>Workspace DIMENSIONS / Reach</strong> are determined by <strong>link LENGTHS</strong>. Remember workspaces have both outer AND inner boundaries (dead zone).",
              "ar": "الدكتور نبّه أكتر من 5 مرات: «متقولش اللينك والجوينت وبس!» — <strong>شكل الـ Workspace</strong> يتحدد بـ<strong>نوع المفاصل (Joint Types)</strong>، بينما <strong>الأبعاد والـ Reach</strong> تتحدد بـ<strong>أطوال اللينكات (Link Lengths)</strong>، وفيه حدود خارجية وحدود داخلية (Dead Zone)."
            },
            {
              "head": "🎯 When Can Accuracy Errors Be Fixed? [06:35–09:35]",
              "en": "An Accuracy/Precision error can be compensated in software <strong>ONLY when Repeatability is HIGH</strong> (consistent systematic error — e.g., always off by <code>−1 cm</code> ⇒ command <code>8 cm</code> to hit <code>7 cm</code>). Low repeatability (random scatter) is unfixable.",
              "ar": "إمتى نقدر نعالج خطأ الـ Accuracy/Precision؟ <strong>فقط لما تكون الـ Repeatability عالية</strong> (الخطأ ثابت وبيتكرر زي <code>−1 cm</code> فنعمله Offset). لو الخطأ عشوائي (Low Repeatability) الروبوت لا يصلح."
            },
            {
              "head": "⚙️ Kinematics Only & Rigid Body = 4×4 Frame [40:31, 68:56]",
              "en": "This course studies <strong>Kinematics ONLY</strong> (pure motion without forces/torques — not Kinetics). Because a rigid body never deforms (not jelly!), attaching a frame reduces representing the entire rigid body to a single <code>4×4</code> Frame Matrix. Bottom row is always <code>[0 0 0 1]</code> because <code>n, o, a</code> are unit vectors (<code>w=0</code>) and <code>p</code> is true distance (<code>w=1</code>).",
              "ar": "نحن ندرس <strong>Kinematics فقط</strong> (حركة بدون قوى وعزوم، وليس Kinetics). وبما أن الجسم الصلب لا يتغير شكله (مش هلامي)، تمثيله يختزل بالكامل في مصفوفة Frame <code>4×4</code>، وصفها الأخير <code>[0 0 0 1]</code> لأن <code>n,o,a</code> متجهات وحدة (<code>w=0</code>) و<code>p</code> مسافة حقيقية (<code>w=1</code>)."
            },
            {
              "head": "🧭 Board Frame Example & Negative-Sign Trap [61:38–68:47]",
              "en": "Given <code>p=(3,5,7)</code>, <code>n ∥ +X</code>, <code>o</code> at <code>45°</code> from <code>+Y</code> toward <code>+Z</code>: using RHR <code>a = n × o</code> rotates <code>90°</code> into the <code>(−Y, +Z)</code> quadrant ⇒ <strong><code>a<sub>y</sub> = −0.707</code>, <code>a<sub>z</sub> = +0.707</code></strong>! Watch quadrant signs carefully.",
              "ar": "في مثال السبورة (<code>p=(3,5,7)</code> و<code>n ∥ +X</code> و<code>o</code> يميل <code>45°</code> مع <code>+Y</code>): بقاعدة اليد اليمنى <code>a = n × o</code> يدخل ربع <code>(−Y, +Z)</code> ← إذن <strong><code>a<sub>y</sub> = −0.707</code></strong> (انتبه للإشارة السالبة!)."
            },
            {
              "head": "🧮 6 Frame Constraints, Max Unknowns & Complex-Root Rejection [71:50–78:25]",
              "en": "The 3×3 orientation block satisfies <strong>6 nonlinear equations</strong> (3 unit-length + 3 orthogonality) ⇒ you can solve at most <strong>6 unknowns</strong> (<code>&gt;6</code> is unsolvable). Keep ALL real non-contradictory solution branches; <strong>REJECT any branch producing complex/imaginary roots</strong> (e.g. <code>n<sub>x</sub>² = −1</code>).",
              "ar": "مصفوفة التوجيه <code>3×3</code> تحكمها <strong>6 معادلات غير خطية</strong> (3 طول وحدة + 3 تعامد) ← أقصى عدد مجاهيل يمكن إيجاده هو <strong>6 مجاهيل فقط</strong>. تُقبل كل الحلول الحقيقية غير المتعارضة، ويُرفض أي فرع يعطي أرقاماً تخيلية/مركبة (<code>Complex</code>)."
            }
          ],
          "callout": {
            "type": "exam",
            "title": "🚨 Slide Error Corrected Live by Doctor (± Root Trap!) [53:40–53:56]",
            "en": "In the vector example (<code>|P| = 5</code> along unit vector <code>q = [0.5, 0.5, q<sub>z</sub>, 0]<sup>T</sup></code> ⇒ <code>q<sub>z</sub>² = 0.5</code>), the slide only took <code>+0.707</code>. Doctor explicitly corrected it: <strong>taking only the positive root is WRONG — keep BOTH solutions <code>q<sub>z</sub> = ±0.707</code></strong>, giving <code>P = [2.5, 2.5, ±3.535, 1]<sup>T</sup></code> (and set <strong><code>w = 1</code></strong>, NOT <code>5</code> or <code>0</code>!).",
            "ar": "تصحيح مهم من الدكتور لخطأ في السلايد: في مثال <code>q<sub>z</sub>² = 0.5</code> السلايد أخذ الجذر الموجب فقط، والدكتور قال صراحةً: <strong>«مش صح آخد الموجب بس، الصح آخد الحلين <code>±0.707</code>!»</strong> وعند ضربه في الطول 5 يصبح <code>P = [2.5, 2.5, ±3.535, 1]<sup>T</sup></code> مع جعل الخانة الرابعة <strong><code>w = 1</code></strong> (وليس 5 أو 0)."
          }
        },
        {
          "id": "lec2-itr-extras",
          "title": "6. 🆕 ITR Additions: Half-DOF, C-Space vs. Task Space vs. Workspace, Wrist & 7 Gripper Types",
          "titleAr": "6. 🆕 إضافات مجلد New: نصف درجة الحرية، فضاء المهمة مقابل فضاء العمل، المعصم و7 أنواع للقوابض",
          "en": "Directly from <code>Lect 3 Robot Manipulator Configurations.pdf</code>, Kevin Lynch's <code>Task Space and Workspace.mp4</code>, and <code>Fatma Kasem</code> notes.",
          "ar": "إضافات مهمة من محاضرة د. عماد الثالثة وفيديو Task Space & Workspace وملاحظات فاطمة قاسم.",
          "points": [
            {
              "head": "½ Half-DOF (Partial Degree of Freedom) — 2 Explicit Scenarios",
              "en": "A joint counts as <strong>½ DOF</strong> instead of 1 full DOF when it is NOT continuously controllable:<br>• <strong>Scenario 1 (Binary ON/OFF):</strong> e.g., a <strong>pneumatic cylinder</strong> that can only be fully extended (ON) or fully retracted (OFF), with no intermediate positions.<br>• <strong>Scenario 2 (Discrete Steps Only):</strong> a joint that can only stop at fixed discrete angles such as <code>0°, 30°, 60°, 90°</code>.<br>• <em>Deficient Examples:</em> 3-DOF (x,y,z only → fixed orientation); 5-DOF (3 rotations + x,y → cannot translate along z); full 6-DOF = Base (Z rot) + Shoulder (Y) + Elbow (X) + 3 Wrist joints (Roll Z, Pitch Y, Yaw X).",
              "ar": "يُحسب المفصل كـ <strong>نصف درجة حرية (½ DOF)</strong> في حالتين:<br>• <strong>الحالة 1:</strong> مشغّل يعمل بنظام ON/OFF فقط (مثل أسطوانة هوائية مفرودة بالكامل أو مقفولة بالكامل بلا أوضاع وسطية).<br>• <strong>الحالة 2:</strong> مفصل يتحرك لزوايا متقطعة محددة فقط مثل <code>0°, 30°, 60°, 90°</code>."
            },
            {
              "head": "🗺️ C-Space vs. Task Space vs. Workspace (Reachable vs. Dexterous)",
              "en": "• <strong>Configuration Space (C-Space):</strong> Space of all possible joint configurations of the robot.<br>• <strong>Task Space:</strong> Space in which the <em>task</em> is naturally expressed — <strong>task-driven, robot-independent!</strong> Examples: marker drawing on a whiteboard = <code>ℝ²</code> (2D plane); <strong>peg-in-hole</strong> = <code>ℝ⁵</code> (3 positions + 2 tilts, rotation about peg axis irrelevant); general rigid body = 6D.<br>• <strong>Workspace:</strong> Set of positions/configurations the end-effector can physically reach — <strong>robot-driven</strong> (link lengths, joint types &amp; limits, e.g. 2R planar arm with 180°/150° limits), <strong>task-independent!</strong><br>• <strong>Reachable Workspace:</strong> All points reachable with <em>at least one</em> orientation.<br>• <strong>Dexterous Workspace:</strong> Subset of points reachable with <em>every arbitrary</em> orientation.<br>• <strong>2 Classic 2D Workspace Sketches (Lect 3):</strong> 2D <code>P–P</code> arm → <strong>2D shaded rectangle</strong>; 2D <code>R–P</code> arm (pitching + telescoping) → <strong>2D annular circular sector (fan/wedge)</strong>.",
              "ar": "• <strong>فضاء التكوين (C-Space):</strong> كل الأوضاع الممكنة لمفاصل الروبوت.<br>• <strong>فضاء المهمة (Task Space):</strong> يعتمد على <strong>المهمة فقط</strong> ولا يعتمد على تصميم الروبوت (مثل الرسم على سبورة <code>ℝ²</code>، وإدخال مسمار في ثقب Peg-in-Hole = <code>ℝ⁵</code> لأن الدوران حول محور المسمار لا يهم).<br>• <strong>فضاء العمل (Workspace):</strong> يعتمد على <strong>تصميم الروبوت وحدود مفاصله</strong> فقط ولا يعتمد على المهمة. وينقسم إلى <strong>Reachable</strong> (أي نقطة يمكن الوصول لها بأي اتجاه) و<strong>Dexterous</strong> (نقاط يمكن الوصول لها بجميع الاتجاهات الممكنة).<br>• <strong>رسمتان جديدتان:</strong> ذراع <code>P–P</code> ثنائي الأبعاد → مستطيل؛ وذراع <code>R–P</code> → قطاع دائري حلقي (مروحة)."
            },
            {
              "head": "🦾 Robot Wrist (Roll / Pitch / Yaw) & 7 End-Effector / Gripper Types (EOAT)",
              "en": "• <strong>Body-and-Arm vs. Wrist Split:</strong> Body-and-arm (typically 3 DOF) positions the wrist in space; <strong>Wrist</strong> (2–3 DOF) orients the tool via <strong>Roll</strong> (rotation about arm axis), <strong>Pitch</strong> (up/down), and <strong>Yaw</strong> (left/right).<br>• <strong>End-of-Arm Tooling (EOAT):</strong> Mounted on the tool plate via a standard mechanical interface; usually powered electrically or pneumatically.<br>• <strong>7 Gripper Types (Lect 3 pp. 23–24):</strong> (1) Parallel-Jaw Gripper, (2) Versatile Planar Gripper, (3) Suction-Cups Gripper, (4) 3-Fingered Gripper, (5) 4-Fingered Gripper, (6) Humanoid Robot Hand, (7) <strong>Fingerless Gripper</strong> (universal granular-jamming balloon gripper).",
              "ar": "• <strong>توزيع الأدوار:</strong> جسم وذراع الروبوت يحدد <em>الموقع</em>، بينما <strong>المعصم (Wrist)</strong> يحدد <em>التوجيه</em> عبر Roll (دوران حول محور الذراع)، Pitch (أعلى/أسفل)، وYaw (يمين/يسار).<br>• <strong>الأنواع الـ 7 للقوابض (EOAT):</strong> فك متوازي، قابض مستوي متعدد، أكواب شفط، 3 أصابع، 4 أصابع، يد بشرية، و<strong>القابض عديم الأصابع (Fingerless Jamming Gripper)</strong>."
            }
          ]
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "27:20",
          "title": "⭐ Chapter One Robotics (27:20) — Unimate Community · جامعة المنوفية",
          "url": "https://www.youtube.com/watch?v=XIbzgvifkz8&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
          "note": "شرح عربي مطابق 100% لكتاب ومنهج د. طارق — يغطي الفصل الأول بالكامل (م1 + بداية م2) في 27 دقيقة!"
        },
        {
          "lang": "AR",
          "featured": true,
          "duration": "44:41",
          "title": "⭐ Chapter 2 Robotics (44:41) — Unimate Community · جامعة المنوفية",
          "url": "https://www.youtube.com/watch?v=ERnWEfiwSeM&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
          "note": "شرح عربي مطابق 100% لكتاب ومنهج د. طارق — يلم الفصل الثاني بالكامل (المحاور، التحويلات 4×4، الـ IK، وD-H) في 45 دقيقة!"
        },
        {
          "lang": "AR",
          "title": "نظام الإحداثيات في الروبوتات الصناعية — الروبوتات بالعربي مع مهند",
          "url": "https://www.youtube.com/watch?v=IpKLidTojR4",
          "note": "شرح عربي مبسط لمحاور الإسناد (World / Joint / Tool Frames) وتوجيه الروبوت."
        },
        {
          "lang": "EN",
          "title": "Payload, Reach & Repeatability: Reading a Robot Spec Sheet — The Robot Lab",
          "url": "https://www.youtube.com/watch?v=hd-_QHzLFgM",
          "note": "Directly covers Ch. 1 robot specifications (Payload, Reach, Repeatability)."
        },
        {
          "lang": "EN",
          "title": "Accuracy vs. Repeatability: Robot Errors & Calibration — NenPower",
          "url": "https://www.youtube.com/watch?v=1OiouOd-xxw",
          "note": "Explains exact bullseye accuracy vs. repeatability and software offset calibration."
        },
        {
          "lang": "EN",
          "title": "4 Types of Robotic Arm Geometry & Workspaces Explained",
          "url": "https://www.youtube.com/watch?v=R0eJXe6R8vY",
          "note": "3D animation of Cartesian, Cylindrical, Spherical & Articulated workspaces."
        }
      ],
      "quiz": [
        {
          "q": "Why is Repeatability considered MUCH more important than Precision in industrial robots?",
          "qAr": "لماذا تُعتبر التكرارية (Repeatability) أهم بكثير من الدقة (Precision) في الروبوتات الصناعية؟",
          "options": [
            "Precision is random and cannot be fixed",
            "Precision is a fixed error that can be calibrated/corrected, while Repeatability is a random error",
            "Repeatability determines maximum payload",
            "Precision only applies to prismatic joints"
          ],
          "correct": 1,
          "expEn": "Precision represents a fixed/systematic offset that can be added or subtracted in software. Repeatability represents random scatter that cannot be compensated.",
          "expAr": "لأن خطأ الـ Precision خطأ ثابت يمكن تعديله بسهولة في البرنامج (بالجمع أو الطرح)، أما خطأ الـ Repeatability فعشوائي ولا يمكن التنبؤ به أو تعويضه."
        },
        {
          "q": "The SHAPE of a robot workspace depends on ______, while its DIMENSIONS depend on ______.",
          "qAr": "يعتمد شكل مساحة عمل الروبوت على ...... بينما تعتمد أبعادها على ......",
          "options": [
            "Payload; controller speed",
            "Robot configuration (joint types); link lengths and joint limits",
            "Link lengths; end effector weight",
            "Actuator voltage; sensors"
          ],
          "correct": 1,
          "expEn": "Joint types & configuration (P/R arrangement) determine the geometric shape (box, cylinder, sphere), while link lengths & stroke limits determine its size/dimensions.",
          "expAr": "نوع وترتيب المفاصل (Configuration) هو اللي بيحدد الشكل الهندسي، بينما أطوال الأذرع وحدود الحركة بتحدد الأبعاد والحجم."
        },
        {
          "q": "What is the value of the scale factor w in a 4×1 homogeneous unit/direction vector?",
          "qAr": "ما قيمة معامل القياس w في مصفوفة متجه الوحدة (Unit Vector) ذي الأبعاد 4×1؟",
          "options": [
            "w = 1",
            "w = 0",
            "w = length of vector",
            "w = −1"
          ],
          "correct": 1,
          "expEn": "A pure direction / unit vector uses scale factor w = 0, whereas a point or actual length vector uses w = 1 (or scaled w > 0).",
          "expAr": "متجه الوحدة (الاتجاه فقط) يكون معامل القياس له w = 0، بينما النقطة أو متجه الطول الحقيقي يكون له w = 1."
        },
        {
          "q": "If V = 3i + 4j + 12k, how is V written in matrix form with a scale factor of 3?",
          "qAr": "إذا كان المتجه V = 3i + 4j + 12k، كيف يُكتب في صورة مصفوفة بمعامل قياس 3؟",
          "options": [
            "[3, 4, 12, 3]^T",
            "[1, 4/3, 4, 3]^T",
            "[9, 12, 36, 3]^T",
            "[9, 12, 36, 1]^T"
          ],
          "correct": 2,
          "expEn": "Since v_i = a_i / w, multiplying each component by w = 3 gives [3×3, 4×3, 12×3, 3]^T = [9, 12, 36, 3]^T.",
          "expAr": "بما أن v_i = a_i / w، نضرب كل مركبة في 3 فتصبح المصفوفة [9, 12, 36, 3]^T."
        },
        {
          "q": "A 4×4 rigid body frame matrix has 12 variable elements (n, o, a, p). How many constraints reduce it to 6 DOF?",
          "qAr": "مصفوفة الإطار 4×4 بها 12 عنصراً متغيراً، كم عدد القيود التي تقلصها إلى 6 درجات حرية؟",
          "options": [
            "3 constraints",
            "4 constraints",
            "6 constraints",
            "9 constraints"
          ],
          "correct": 2,
          "expEn": "There are 6 constraints: 3 unit-length constraints (|n|=|o|=|a|=1) and 3 orthogonality constraints (n·o = o·a = a·n = 0), leaving 12 − 6 = 6 independent DOF.",
          "expAr": "يوجد 6 قيود: 3 شروط لطول الوحدة (طول كل متجه = 1) و3 شروط تعامد، فيتبقى 12 − 6 = 6 درجات حرية."
        },
        {
          "q": "In frame F, if o = [0, 0, −1]^T and a = [−1, 0, 0]^T, what is the right-handed normal vector n?",
          "qAr": "في إطار F إذا كان o = [0, 0, −1]^T و a = [−1, 0, 0]^T، فما قيمة المتجه n؟",
          "options": [
            "[0, 1, 0]^T",
            "[0, −1, 0]^T",
            "[1, 0, 0]^T",
            "[0, 0, 1]^T"
          ],
          "correct": 0,
          "expEn": "Using the right-hand cyclic rule n = o × a = (0, 0, −1) × (−1, 0, 0) = (0, 1, 0)^T.",
          "expAr": "باستخدام القاعدة الدائرية لليد اليمنى n = o × a ينتج [0, 1, 0]^T."
        },
        {
          "q": "What is a 'dexterous point' inside a robot's workspace?",
          "qAr": "ما المقصود بالنقطة الـ Dexterous داخل مساحة عمل الروبوت؟",
          "options": [
            "A point outside the workspace",
            "A point reachable in ANY desired orientation",
            "A point where payload is doubled",
            "A point reachable in only one fixed orientation"
          ],
          "correct": 1,
          "expEn": "Dexterous points (interior workspace) can be reached in any desired orientation, whereas nondexterous points (near boundaries) restrict orientation.",
          "expAr": "هي نقطة داخل مساحة العمل يقدر الروبوت يوصلها بأي زاوية وتوجيه مطلوب، عكس النقاط الـ Nondexterous عند الحدود."
        }
      ]
    },
    {
      "id": "lec3",
      "kind": "lecture",
      "badge": "Lecture 3 · Ch. 2",
      "shortTitle": "Lec 3: Transformations & Inverse",
      "shortTitleAr": "م3: التحويلات الهندسية والمعكوس",
      "title": "Lecture 3: Homogeneous Transformations (Pre vs Post Multiply), Inverse Matrix & Camera Equation",
      "titleAr": "المحاضرة الثالثة: مصفوفات التحويل المتجانسة (الضرب من اليسار مقابل اليمين)، معكوس المصفوفة، ومعادلة الكاميرا",
      "summary": "Pure Translation & Rotation (x, y, z), Golden Rule of Combined Fixed vs Moving Transformations, 4×4 Matrix Inverse shortcut, and Closed Kinematic Chain / Camera-on-Link equations.",
      "summaryAr": "مصفوفات الإزاحة والدوران (حول x و y و z)، القاعدة الذهبية لترتيب التحويلات (الثابت شمال والمتحرك يمين)، قانون معكوس المصفوفة السريع، واشتقاق معادلة الكاميرا المثبتة على الذراع.",
      "sources": [
        "FEE-Robotics-2021-L03.pdf",
        "Robotics Book-TYK-2022-Chap1-2.pdf (Sec 2.6–2.7)",
        "Chapter 2.pdf",
        "ch2.pdf",
        "ch.2(روبوتات صناعيه1).pdf",
        "Lecture 3/Record_/Lec3 Robotics.aac (1:34:58)"
      ],
      "tags": [
        "transformation",
        "translation",
        "rotation",
        "Rot x",
        "Rot y",
        "Rot z",
        "pre-multiply",
        "post-multiply",
        "inverse",
        "camera",
        "kinematic chain"
      ],
      "blocks": [
        {
          "title": "1. Fundamental Homogeneous Transformation Matrices",
          "titleAr": "1. مصفوفات التحويل الأساسية (الإزاحة والدوران)",
          "en": "Every rigid motion is built from 4 basic 4×4 matrices (where <code>Cθ = cos θ</code> and <code>Sθ = sin θ</code>). Notice that rotations about moving axes <code>(n, o, a)</code> use the <strong>EXACT same matrices</strong> as <code>(x, y, z)</code> respectively!",
          "ar": "أي حركة للروبوت بتتكون من 4 مصفوفات أساسية 4×4. ولاحظ إن الدوران حول المحاور المتحركة <code>(n, o, a)</code> بيستخدم <strong>نفس مصفوفات</strong> <code>(x, y, z)</code> بالظبط، الفرق الوحيد بيكون في مكان الضرب (يمين ولا شمال)!",
          "formulas": [
            {
              "label": "Pure Translation & Pure Rotations (x/n, y/o, z/a)",
              "html": "Trans(d<sub>x</sub>,d<sub>y</sub>,d<sub>z</sub>) = <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>d<sub>x</sub></td></tr><tr><td>0</td><td>1</td><td>0</td><td>d<sub>y</sub></td></tr><tr><td>0</td><td>0</td><td>1</td><td>d<sub>z</sub></td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br><br>Rot(x/n, θ) = <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>Cθ</td><td>−Sθ</td><td>0</td></tr><tr><td>0</td><td>Sθ</td><td>Cθ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp; Rot(y/o, θ) = <table class=\"mat\"><tbody><tr><td>Cθ</td><td>0</td><td>Sθ</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>−Sθ</td><td>0</td><td>Cθ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp; Rot(z/a, θ) = <table class=\"mat\"><tbody><tr><td>Cθ</td><td>−Sθ</td><td>0</td><td>0</td></tr><tr><td>Sθ</td><td>Cθ</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
              "ar": "<strong>خدعة لحفظ إشارة السالب (−Sθ) بدون غلط أبداً:</strong> في <code>Rot(x)</code> السالب في الصف الثاني (عمود z)، وفي <code>Rot(z)</code> السالب في الصف الأول (عمود y)، أما <strong><code>Rot(y)</code> فهي الوحيدة المعكوسة</strong>: <code>+Sθ</code> فوق في الصف الأول و <code>−Sθ</code> تحت في الصف الثالث!"
            }
          ]
        },
        {
          "title": "2. The Golden Rule of Multiplication Order (🔥 #1 Exam Question in EVERY Exam!)",
          "titleAr": "2. القاعدة الذهبية لترتيب ضرب المصفوفات (🔥 بتيجي في كل امتحان بلا استثناء!)",
          "en": "Matrix multiplication is <strong>NOT commutative</strong> (<code>A·B ≠ B·A</code>). Every exam (Mid 2022, Final 2022, Final 2023, Mid 2024, Final 2025, Final 2026) asks Question 1 on mixed transformations! Just follow one ironclad rule:",
          "ar": "ضرب المصفوفات غير إبدالي، والسؤال الأول في <strong>كل امتحان</strong> عبارة عن سلسلة تحويلات مختلطة (بعضها حول <code>x, y, z</code> وبعضها حول <code>n, o, a</code>). طبق القاعدة دي ومستحيل تغلط فيها:",
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 135\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Fixed Pre-Multiply vs Moving Post-Multiply Order Rule\">\n  <style>\n    .t{font:700 13px Inter,sans-serif;fill:currentColor}\n    .s{font:600 11.5px Inter,sans-serif;fill:#64748b}\n    .fbox{fill:rgba(37,99,235,.13);stroke:#2563eb;stroke-width:2;rx:10}\n    .mbox{fill:rgba(13,148,136,.13);stroke:#0d9488;stroke-width:2;rx:10}\n    .cbox{fill:rgba(124,58,237,.14);stroke:#7c3aed;stroke-width:2;rx:10}\n  </style>\n  <rect x=\"14\" y=\"18\" width=\"248\" height=\"96\" class=\"fbox\"/>\n  <text x=\"138\" y=\"45\" text-anchor=\"middle\" class=\"t\" style=\"fill:#2563eb\">← PRE-MULTIPLY (LEFT)</text>\n  <text x=\"138\" y=\"67\" text-anchor=\"middle\" class=\"t\">Fixed Axes (x, y, z)</text>\n  <text x=\"138\" y=\"88\" text-anchor=\"middle\" class=\"s\">Latest fixed move goes furthest LEFT</text>\n  <text x=\"138\" y=\"104\" text-anchor=\"middle\" class=\"s\">... · T_fixed2 · T_fixed1</text>\n\n  <rect x=\"282\" y=\"34\" width=\"176\" height=\"64\" class=\"cbox\"/>\n  <text x=\"370\" y=\"62\" text-anchor=\"middle\" class=\"t\" style=\"fill:#7c3aed\">Initial Frame B_old</text>\n  <text x=\"370\" y=\"82\" text-anchor=\"middle\" class=\"s\">(Omit if B_old = I)</text>\n\n  <rect x=\"478\" y=\"18\" width=\"248\" height=\"96\" class=\"mbox\"/>\n  <text x=\"602\" y=\"45\" text-anchor=\"middle\" class=\"t\" style=\"fill:#0d9488\">POST-MULTIPLY (RIGHT) →</text>\n  <text x=\"602\" y=\"67\" text-anchor=\"middle\" class=\"t\">Moving Axes (n, o, a)</text>\n  <text x=\"602\" y=\"88\" text-anchor=\"middle\" class=\"s\">Latest moving move goes furthest RIGHT</text>\n  <text x=\"602\" y=\"104\" text-anchor=\"middle\" class=\"s\">T_mov1 · T_mov2 · ...</text>\n</svg>",
            "caption": "Fixed-axis moves (x, y, z) stack to the LEFT (pre-multiply). Moving-axis moves (n, o, a) stack to the RIGHT (post-multiply)."
          },
          "points": [
            {
              "head": "Worked Mixed Example (Lecture 3 Ex. 10)",
              "en": "Frame B undergoes: (1) <code>T<sub>1</sub> = Rot(x, 90°)</code> [Fixed], (2) <code>T<sub>2</sub> = Trans<sub>noa</sub>(0,0,3)</code> [Moving], (3) <code>T<sub>3</sub> = Rot(z, 90°)</code> [Fixed], (4) <code>T<sub>4</sub> = Trans<sub>noa</sub>(0,5,0)</code> [Moving].<br>⇒ <strong>Frame equation:</strong> <code>B<sub>new</sub> = T<sub>3</sub> · T<sub>1</sub> · B<sub>old</sub> · T<sub>2</sub> · T<sub>4</sub></code><br>⇒ <strong>Point equation (if B<sub>old</sub> = I):</strong> <code>p<sub>new</sub> = T<sub>3</sub> · T<sub>1</sub> · T<sub>2</sub> · T<sub>4</sub> · p<sub>old</sub></code>. For <code>p<sub>old</sub> = [1, 5, 4, 1]<sup>T</sup></code> ⇒ <code>p<sub>new</sub> = [7, 1, 10, 1]<sup>T</sup></code>.",
              "ar": "شوف إزاي رتبناها بسهولة: حطينا <code>B<sub>old</sub></code> في النص. التحويل 1 (ثابت) راح شمالها، التحويل 2 (متحرك) راح يمينها، التحويل 3 (ثابت) راح أقصى الشمال، والتحويل 4 (متحرك) راح أقصى اليمين!"
            }
          ],
          "callout": {
            "type": "exam",
            "title": "Pro Tip for Fast Point Calculation · نصيحة ذهبية لحساب النقطة في الامتحان",
            "en": "To compute <code>p<sub>new</sub> = T<sub>a</sub> · T<sub>b</sub> · T<sub>c</sub> · p<sub>old</sub></code> without multiplying huge 4×4 matrices together, multiply <strong>right-to-left</strong> matrix-by-vector one step at a time! Each 4×4 × 4×1 takes only 5 seconds.",
            "ar": "لو طلب القيمة العددية لـ <code>p<sub>new</sub></code> ما تضربش المصفوفات 4×4 في بعضها الأول وتضيع وقت! اضرب من <strong>اليمين للشمال</strong> (مصفوفة × متجه النقطة) خطوة بخطوة، هتحلها في ثواني وبنسبة خطأ صفر!"
          }
        },
        {
          "title": "3. Inverse of a Homogeneous Transformation Matrix (T⁻¹)",
          "titleAr": "3. معكوس مصفوفة التحويل المتجانسة (T⁻¹)",
          "en": "Because the 3×3 rotation submatrix <code>R</code> is <strong>orthogonal (unitary)</strong>, its inverse is simply its transpose: <code>R⁻¹ = Rᵀ</code>. We NEVER need Gaussian elimination to invert a 4×4 rigid-body transformation matrix!",
          "ar": "بما أن مصفوفة الدوران 3×3 متعامدة (Unitary)، فمعكوسها هو مجرد مدورها <code>Rᵀ</code>! عشان تجيب معكوس أي مصفوفة 4×4 في الامتحان: <strong>دور (Transpose) الجزء 3×3، واحسب العمود الرابع بسالب الضرب القياسي <code>−(p·n), −(p·o), −(p·a)</code></strong>:",
          "formulas": [
            {
              "label": "General 4×4 Inverse Formula (Asked in Final 2022, Final 2025 & Final 2026!)",
              "html": "T = <table class=\"mat\"><tbody><tr><td>n<sub>x</sub></td><td>o<sub>x</sub></td><td>a<sub>x</sub></td><td>p<sub>x</sub></td></tr><tr><td>n<sub>y</sub></td><td>o<sub>y</sub></td><td>a<sub>y</sub></td><td>p<sub>y</sub></td></tr><tr><td>n<sub>z</sub></td><td>o<sub>z</sub></td><td>a<sub>z</sub></td><td>p<sub>z</sub></td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;⇒&nbsp; T<sup>−1</sup> = <table class=\"mat\"><tbody><tr><td>n<sub>x</sub></td><td>n<sub>y</sub></td><td>n<sub>z</sub></td><td>−(p·n)</td></tr><tr><td>o<sub>x</sub></td><td>o<sub>y</sub></td><td>o<sub>z</sub></td><td>−(p·o)</td></tr><tr><td>a<sub>x</sub></td><td>a<sub>y</sub></td><td>a<sub>z</sub></td><td>−(p·a)</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
              "ar": "حيث <code>p·n = p<sub>x</sub>n<sub>x</sub> + p<sub>y</sub>n<sub>y</sub> + p<sub>z</sub>n<sub>z</sub></code> (وما تنساش إشارة <strong>السالب</strong> قبل كل ناتج ضرب قياسي!)."
            }
          ]
        },
        {
          "title": "4. Closed Kinematic Chain & Camera-on-Link Equation",
          "titleAr": "4. معادلة السلسلة الكينماتيكية المغلقة ومسألة الكاميرا",
          "en": "When two paths reach the same frame (e.g., from robot base <code>R</code> or link <code>k</code> to an object <code>obj</code> via the hand/end-effector vs. via a camera), equate both chains and isolate the unknown using inverses! Remember: <code>(<sup>A</sup>T<sub>B</sub>)⁻¹ = <sup>B</sup>T<sub>A</sub></code> and <code>(AB)⁻¹ = B⁻¹A⁻¹</code>.",
          "ar": "مسألة الكاميرا اتكررت في <strong>فاينل 2025 (Q3-a)</strong> و<strong>فاينل 2026 (Q3-A)</strong>! فكرتها إنك بتساوي مسارين بيوصلوا لنفس الهدف (الـ Object): مسار عن طريق اليد (<code>H → E → obj</code>) ومسار عن طريق الكاميرا (<code>cam → obj</code>)، وبعدين تعزل المجهول <code><sup>E</sup>T<sub>obj</sub></code>.",
          "formulas": [
            {
              "label": "Camera Mounted on Link k (e.g., k = 3, 4, or 5)",
              "html": "<sup>R</sup>T<sub>k</sub> · <sup>k</sup>T<sub>H</sub> · <sup>H</sup>T<sub>E</sub> · <sup>E</sup>T<sub>obj</sub> = <sup>R</sup>T<sub>k</sub> · <sup>k</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub><br>Cancel <sup>R</sup>T<sub>k</sub> &nbsp;⇒&nbsp; <b><sup>E</sup>T<sub>obj</sub> = (<sup>H</sup>T<sub>E</sub>)<sup>−1</sup> · (<sup>k</sup>T<sub>H</sub>)<sup>−1</sup> · <sup>k</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub> = <sup>E</sup>T<sub>H</sub> · <sup>H</sup>T<sub>k</sub> · <sup>k</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub></b>",
              "ar": "لاحظ قاعدة اختصار المؤشرات (Chain Rule) للتأكد إن إجابتك صح 100%: <code><sup>E</sup>T<sub><s>H</s></sub> · <sup><s>H</s></sup>T<sub><s>k</s></sub> · <sup><s>k</s></sup>T<sub><s>cam</s></sub> · <sup><s>cam</s></sup>T<sub>obj</sub> = <sup>E</sup>T<sub>obj</sub></code> — كل مؤشر سفلي لازم يطير مع المؤشر العلوي اللي بعده!"
            }
          ]
        },
        {
          "isRecordingNotes": true,
          "title": "5. 🎙️ Doctor's Recording Notes, Exam Policy & 3 HW Workspace Solutions (Lec 3 Audio · 1:34:58)",
          "titleAr": "5. 🎙️ ملاحظات الدكتور وقواعد الامتحان وحل 3 مسائل Workspace (1:34:58)",
          "en": "Mandatory 4×4 exam conventions, mixed Frame-vs-Point rules, doctor's no-manual-multiplication policy, and all 3 homework Workspace board solutions from the full 1:34:58 Lecture 3 recording.",
          "ar": "قواعد الامتحان الحاسمة، الفرق بين الـ Frame والـ Point في التحويلات المختلطة، سياسة عدم ضرب المصفوفات الطويلة يدوياً، وحل مسائل الـ Workspace الثلاث على السبورة من ريكورد المحاضرة الثالثة (ساعة و35 دقيقة).",
          "points": [
            {
              "head": "📐 Always Use 4×4 Homogeneous Matrices — NEVER 3×3 [25:41, 27:27]",
              "en": "Even where a slide solves a pure rotation using a 3×3 matrix, the doctor explicitly requires the full <strong>4×4 matrix</strong> (with 4th column <code>[0,0,0,1]<sup>T</sup></code>). Also note his <strong>self-check [29:03]</strong>: rotating about an axis MUST leave that axis's coordinate unchanged!",
              "ar": "حتى لو السلايد حل الدوران بمصفوفة 3×3، الدكتور اشترط استخدام <strong>المصفوفة الرباعية 4×4 دائماً</strong>. وتأكد من حلك: الدوران حول أي محور لازم يسيب إحداثي المحور ده ثابت بدون تغيير!"
            },
            {
              "head": "🧠 4-Step Rotation Mnemonic & Y/o-Axis Sign Exception [19:47–24:45]",
              "en": "1) Put <code>1</code> on the rotation axis + 2 zeros beside it (<em>«الواحد عايز صفرين جنبه يستند عليهم»</em>). 2) Fill remaining main diagonal with <code>cos θ</code>. 3) Put <code>−sin θ</code> top-right &amp; <code>+sin θ</code> bottom-left — <strong>ONLY <code>Rot(y)</code> / <code>Rot(o)</code> flips them</strong> (<code>+sin θ</code> top-right, <code>−sin θ</code> bottom-left)!",
              "ar": "1) حط <code>1</code> على محور الدوران و«الواحد عايز صفرين جنبه يستند عليهم». 2) باقي القطر الرئيسي <code>cos θ</code>. 3) القطر العكسي <code>−sin θ</code> فوق يمين و<code>+sin θ</code> تحت شمال — <strong>وفقط <code>Rot(y)</code> و<code>Rot(o)</code> اللي بيقلبوا الإشارات!</strong>"
            },
            {
              "head": "⚡ Mixed Transforms: Frame (Q_old in Middle) vs. Point (T₁ in Middle!) [50:35–58:15]",
              "en": "First label every <code>T<sub>i</sub></code> as <code>Pre</code> (fixed XYZ) or <code>Post</code> (moving noa).<br>• <strong>For a Frame <code>Q</code>:</strong> put <code>Q<sub>old</sub></code> in the middle, place every <code>Pre</code> left &amp; every <code>Post</code> right (e.g. <code>Q<sub>new</sub> = T<sub>6</sub> T<sub>3</sub> Q<sub>old</sub> T<sub>1</sub> T<sub>2</sub> T<sub>4</sub> T<sub>5</sub></code>).<br>• <strong>For a Point <code>p</code>:</strong> NEVER put <code>p<sub>old</sub></code> in the middle (<code>4×1 · 4×4</code> is illegal!). Put <strong><code>T<sub>1</sub></code> in the middle</strong>, add <code>Pre</code> left &amp; <code>Post</code> right from <code>T<sub>2</sub></code> onward, then compute <code>p<sub>new</sub> = T<sub>total</sub> · p<sub>old</sub></code>. Use the exam's symbol (don't blindly write <code>F</code> if exam says <code>Q</code>!).",
              "ar": "اكتب جنب كل مصفوفة <code>Pre</code> أو <code>Post</code> الأول.<br>• <strong>للـ Frame <code>Q</code>:</strong> حط <code>Q<sub>old</sub></code> في النص، وكل <code>Pre</code> شمالها وكل <code>Post</code> يمينها.<br>• <strong>للنقطة <code>p</code>:</strong> ممنوع تحط <code>p<sub>old</sub></code> في النص لأن <code>(4×1)·(4×4)</code> مستحيل رياضياً! حط <strong><code>T<sub>1</sub></code> في النص</strong> وابنِ <code>T<sub>total</sub></code> ثم اضرب <code>T<sub>total</sub> · p<sub>old</sub></code>. والتزم برموز المسألة!"
            },
            {
              "head": "🚫 Pure Matrix Traps & Fast Inverse Minus-Sign Trap [39:58, 70:26, 80:59]",
              "en": "• Never put point coordinates inside a pure Rotation's 4th column, and never add the original point inside a pure Translation matrix.<br>• In <code>T<sup>−1</sup></code>, <strong>never forget the minus signs</strong> <code>−(n·p), −(o·p), −(a·p)</code> — and remember <code>R<sup>−1</sup> = R<sup>T</sup></code> holds ONLY for orthogonal rotation matrices.<br>• In closed-loop equations: no division/crossing out — peel strictly from outside edges (<code>من الأطراف</code>) and self-check with index flipping <code>(<sup>A</sup>T<sub>B</sub>)<sup>−1</sup> = <sup>B</sup>T<sub>A</sub></code>!",
              "ar": "• لا تضع إحداثيات النقطة داخل عمود مصفوفة الدوران، ولا تجمع النقطة الأصلية داخل مصفوفة الإزاحة.<br>• في <code>T<sup>−1</sup></code>: <strong>«أوعى تنسى إشارة السالب»</strong> قبل <code>−(n·p), −(o·p), −(a·p)</code>!<br>• في معادلات الحلقات المغلقة: لا يوجد قسمة أو شطب — فك بالمعكوس من الأطراف فقط، وراجع حلك بقاعدة قلب الفهارس <code>(<sup>A</sup>T<sub>B</sub>)<sup>−1</sup> = <sup>B</sup>T<sub>A</sub></code>."
            }
          ],
          "table": {
            "headers": [
              "HW Problem [85:15–95:16]",
              "Configuration",
              "Exact Board Workspace Solution",
              "Key Trap Noted by Doctor"
            ],
            "rows": [
              [
                "<strong>HW 1</strong>",
                "R–P–R (Base rotary + vertical prismatic <code>L<sub>2</sub></code> + top pitch arm <code>L<sub>1</sub></code>)",
                "<strong>Solid Cylinder</strong> (radius <code>L<sub>1</sub></code>, height <code>L<sub>2</sub></code>) topped by a <strong>Hemisphere</strong> (radius <code>L<sub>1</sub></code>), minus central robot body volume.",
                "When the base rotates, EVERY link above it rotates with it («كعبي بيدور فجسمي كله دار»)."
              ],
              [
                "<strong>HW 2</strong>",
                "R–R–R Articulated (Base + shoulder <code>L<sub>1</sub></code> + elbow <code>L<sub>2</sub></code>)",
                "<strong>Solid Hemisphere</strong> of radius <code>L<sub>1</sub> + L<sub>2</sub></code>, minus central body volume.",
                "Floor prevents full lower hemisphere."
              ],
              [
                "<strong>HW 3</strong>",
                "R–P–P Planar (Base rotary + two perpendicular horizontal prismatics <code>L<sub>1</sub>, L<sub>2</sub></code>)",
                "<strong>2D Annulus / CD-disc shape («سي دي»)</strong> — NOT 3D! Outer radius = <strong><code>√(L<sub>1</sub>² + L<sub>2</sub>²)</code></strong>.",
                "<strong>TRAP:</strong> Max reach of two perpendicular prismatics is <code>√(L<sub>1</sub>²+L<sub>2</sub>²)</code>, NOT <code>L<sub>1</sub>+L<sub>2</sub></code>!"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "🔥 MAJOR EXAM POLICY: Do NOT Multiply Long 4×4 Chains Manually! [58:24–59:24]",
            "en": "For multi-step transformation problems (e.g. 4–6 sequential 4×4 matrices), write each individual <code>4×4</code> matrix (<code>T<sub>1</sub>…T<sub>n</sub></code>) and the final correctly ordered symbolic equation, then <strong>STOP</strong> — do NOT spend pages multiplying 6 matrices by hand! <em>«أنا مش بمتحنك بتعرف تضرب ماتريسيز ولا لأ، أنا بمتحنك بتعرف روبوتات ولا لأ!»</em> (And for manual pure translation, keep orientation as-is and just add <code>d<sub>x</sub>, d<sub>y</sub>, d<sub>z</sub></code> to <code>p<sub>x</sub>, p<sub>y</sub>, p<sub>z</sub></code>.)",
            "ar": "<strong>سياسة امتحان مريحة جداً:</strong> في مسائل السلاسل الطويلة (4–6 مصفوفات 4×4)، اكتب كل مصفوفة <code>T<sub>i</sub></code> لوحدها ثم اكتب المعادلة الرمزية النهائية بالترتيب الصح و<strong>قف هنا — لا تضرب المصفوفات يدوياً!</strong> («أنا مش بمتحنك في ضرب الماتريسيز، أنا بمتحنك في الروبوتات!»)."
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "44:41",
          "title": "⭐ Chapter 2 Robotics (44:41) — Unimate Community · جامعة المنوفية",
          "url": "https://www.youtube.com/watch?v=ERnWEfiwSeM&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
          "note": "شرح عربي مطابق 100% لكتاب ومنهج د. طارق — يلم الفصل الثاني بالكامل (المحاور، التحويلات 4×4، الـ IK، وD-H) في 45 دقيقة!"
        },
        {
          "lang": "AR",
          "title": "كينماتيكا الروبوتات — Homogeneous Transformation Matrix (Mohamed Omar)",
          "url": "https://www.youtube.com/watch?v=-B9yP-D3MQA",
          "note": "شرح عربي مباشر لمصفوفات التحويل المتجانسة 4×4 المطابقة لمنهج Ch. 2."
        },
        {
          "lang": "EN",
          "title": "Intro to the Homogeneous Transformation Matrix — Angela Sodemann",
          "url": "https://www.youtube.com/watch?v=WsVNH0aFppU",
          "note": "Short, crystal-clear introduction to 4×4 Homogeneous Transformation Matrices."
        },
        {
          "lang": "EN",
          "title": "HTM from Rotation Matrix — Angela Sodemann",
          "url": "https://www.youtube.com/watch?v=fXewWpehAWw",
          "note": "Combining rotation and translation cleanly inside the 4×4 matrix."
        },
        {
          "lang": "EN",
          "title": "Homogeneous Transformation Matrix Worked Example — Angela Sodemann",
          "url": "https://www.youtube.com/watch?v=tAu8-gkxAcE",
          "note": "Fast step-by-step coordinate transformation example."
        }
      ],
      "quiz": [
        {
          "q": "When a frame undergoes transformations relative to the FIXED reference axes (x, y, z), how must the transformation matrices be multiplied?",
          "qAr": "عندما يتحرك إطار بالنسبة للمحاور الثابتة (x, y, z)، كيف يتم ضرب مصفوفات التحويل؟",
          "options": [
            "Post-multiplied (placed on the RIGHT)",
            "Pre-multiplied (placed on the LEFT)",
            "Added together",
            "Order does not matter"
          ],
          "correct": 1,
          "expEn": "Transformations about fixed reference axes (x, y, z) are PRE-multiplied (stacked to the LEFT). Transformations about moving/current axes (n, o, a) are POST-multiplied (RIGHT).",
          "expAr": "التحويلات حول المحاور الثابتة (x, y, z) تُضرب من اليسار (Pre-multiply)، أما حول المحاور المتحركة (n, o, a) فتُضرب من اليمين (Post-multiply)."
        },
        {
          "q": "A frame F undergoes: (1) T1 = Rot(y, 90°) [fixed], (2) T2 = Rot(n, 90°) [moving], (3) T3 = Trans_xyz(0,2,4) [fixed]. What is F_new?",
          "qAr": "إذا تعرض الإطار F للتحويلات: (1) T1 ثابت، (2) T2 متحرك، (3) T3 ثابت، فما معادلة F_new؟",
          "options": [
            "T1 · T2 · T3 · F_old",
            "T3 · T1 · F_old · T2",
            "T1 · T3 · F_old · T2",
            "F_old · T1 · T2 · T3"
          ],
          "correct": 1,
          "expEn": "Fixed moves T1 then T3 pre-multiply on the left (T3 · T1); moving move T2 post-multiplies on the right → F_new = T3 · T1 · F_old · T2.",
          "expAr": "الثابت يروح شمال بالترتيب العكسي (T3 · T1)، والمتحرك يروح يمين (T2)، إذن F_new = T3 · T1 · F_old · T2."
        },
        {
          "q": "In the 3×3 matrix Rot(y, θ), where is the negative sine term (−sin θ) located?",
          "qAr": "في مصفوفة الدوران حول محور y المسماة Rot(y, θ)، أين تقع إشارة (−sin θ)؟",
          "options": [
            "Row 1, Column 3",
            "Row 3, Column 1",
            "Row 2, Column 3",
            "Row 1, Column 2"
          ],
          "correct": 1,
          "expEn": "Rot(y, θ) has +sin θ at (1, 3) and −sin θ at (3, 1), opposite to Rot(x) and Rot(z) which have −sin θ above the diagonal.",
          "expAr": "مصفوفة Rot(y, θ) هي الوحيدة التي تقع فيها −sin θ في الصف الثالث العمود الأول، و +sin θ في الصف الأول العمود الثالث."
        },
        {
          "q": "What is the (2, 4) entry (second row, fourth column) of T⁻¹?",
          "qAr": "ما هي قيمة العنصر في الصف الثاني والعمود الرابع من معكوس المصفوفة T⁻¹؟",
          "options": [
            "−p_y",
            "−(p · n)",
            "−(p · o)",
            "−(p · a)"
          ],
          "correct": 2,
          "expEn": "The 4th column of T⁻¹ is [−(p·n), −(p·o), −(p·a), 1]^T, so row 2 is −(p·o).",
          "expAr": "العمود الرابع في المعكوس هو بالترتيب: −(p·n) ثم −(p·o) ثم −(p·a) ثم 1، إذن الصف الثاني هو −(p·o)."
        },
        {
          "q": "Point P = (2, 3, 4)^T is rotated 90° about the fixed x-axis. What is P_new?",
          "qAr": "تم تدوير النقطة P = (2, 3, 4)^T بزاوية 90° حول محور x الثابت، ما هي إحداثياتها الجديدة؟",
          "options": [
            "(2, 4, −3)^T",
            "(2, −4, 3)^T",
            "(−3, 2, 4)^T",
            "(4, 3, −2)^T"
          ],
          "correct": 1,
          "expEn": "With cos 90°=0, sin 90°=1: x' = x = 2, y' = 0(3) − 1(4) = −4, z' = 1(3) + 0(4) = 3 → (2, −4, 3)^T.",
          "expAr": "بتطبيق Rot(x, 90°): إحداثي x ثابت = 2، و y الجديد = −z = −4، و z الجديد = y = 3."
        },
        {
          "q": "A camera is mounted on Link 4. Knowing ⁴T_H, ᴴT_E, ⁴T_cam, and ᶜᵃᵐT_obj, what is ᴱT_obj?",
          "qAr": "كاميرا مثبتة على الوصلة الرابعة، ما هي معادلة ᴱT_obj لتحريك الأداة نحو الجسم؟",
          "options": [
            "⁴T_H · ᴴT_E · ⁴T_cam · ᶜᵃᵐT_obj",
            "(⁴T_H)⁻¹ · (ᴴT_E)⁻¹ · ⁴T_cam · ᶜᵃᵐT_obj",
            "(ᴴT_E)⁻¹ · (⁴T_H)⁻¹ · ⁴T_cam · ᶜᵃᵐT_obj",
            "ᶜᵃᵐT_obj · ⁴T_cam · (ᴴT_E)⁻¹"
          ],
          "correct": 2,
          "expEn": "From ⁴T_H · ᴴT_E · ᴱT_obj = ⁴T_cam · ᶜᵃᵐT_obj, left-multiply by (ᴴT_E)⁻¹(⁴T_H)⁻¹ (order reverses when inverting a product!).",
          "expAr": "لما ننقل ⁴T_H · ᴴT_E للطرف التاني بالمعكوس، الترتيب بيتعكس فتصبح (ᴴT_E)⁻¹ · (⁴T_H)⁻¹ · ⁴T_cam · ᶜᵃᵐT_obj."
        }
      ]
    },
    {
      "id": "lec4",
      "kind": "lecture",
      "badge": "Lecture 4 · Ch. 2",
      "shortTitle": "Lec 4: Position & Orientation IK",
      "shortTitleAr": "م4: كينماتيكس الموقع والتوجيه",
      "title": "Lecture 4: Forward & Inverse Kinematics — Cartesian, Cylindrical, Spherical, RPY & Euler Angles",
      "titleAr": "المحاضرة الرابعة: الكينماتيكس الأمامية والعكسية — الموقع (ديكارتي، أسطواني، كروي) والتوجيه (RPY و Euler)",
      "summary": "Forward vs Inverse Kinematics, position matrices & IK for Cartesian, Cylindrical & Spherical robots (plus orientation restoration), and orientation matrices & decoupling for RPY and Euler angles.",
      "summaryAr": "الفرق بين الكينماتيكس الأمامية والعكسية، مصفوفات وحلول الموقع للروبوت الديكارتي والأسطواني والكروي (مع استعادة التوجيه)، ومصفوفات التوجيه RPY وزوايا Euler.",
      "sources": [
        "FEE-Robotics-2021-L04.pdf",
        "Robotics Book-TYK-2022-Chap1-2.pdf (Sec 2.9–2.11)",
        "Chapter 2.pdf",
        "ch2.pdf",
        "ch.2(روبوتات صناعيه1).pdf",
        "Lecture 4 Mid1/Record_/Lec4 Robotics.aac (59:32)"
      ],
      "tags": [
        "forward kinematics",
        "inverse kinematics",
        "Cartesian",
        "Cylindrical",
        "Spherical",
        "RPY",
        "Euler",
        "orientation restoration",
        "ATAN2"
      ],
      "blocks": [
        {
          "title": "1. Forward vs. Inverse Kinematics",
          "titleAr": "1. الكينماتيكس الأمامية (FK) مقابل العكسية (IK)",
          "en": "• <strong>Forward Kinematics (FK):</strong> Given all joint variables (angles θ and slide lengths d/r/ℓ) → calculate the hand position &amp; orientation matrix <code><sup>R</sup>T<sub>H</sub></code>.<br>• <strong>Inverse Kinematics (IK):</strong> Given the desired hand position &amp; orientation → calculate the required joint variables. <em>IK is more important in practice</em> (the controller must compute joint commands), but FK equations are derived first to solve IK.",
          "ar": "• <strong>الأمامية (FK)</strong>: معاك زوايا وأطوال المفاصل وعايز تحسب اليد وصلت فين (<code><sup>R</sup>T<sub>H</sub></code>).<br>• <strong>العكسية (IK)</strong>: معاك المكان اللي عايز اليد تروحله وعايز تحسب كل موتور يتحرك بزاوية أو مسافة قد إيه — ودي الأهم عملياً بس لازم نطلع معادلات الأمامية الأول عشان نحل العكسية."
        },
        {
          "title": "2. Position Kinematics: Cartesian, Cylindrical & Spherical",
          "titleAr": "2. كينماتيكس الموقع: الديكارتي والأسطواني والكروي (🔥 مهمة جداً للفاينل)",
          "en": "Study the 3 classic position transformations, how to <strong>restore original orientation</strong> without moving the origin (using post-multiplied moving-axis rotations), and how to solve their Inverse Kinematics (asked in <strong>Final 2025 Q5-a</strong> and <strong>Final 2026 Q4-A</strong>!):",
          "ar": "ركز جداً في مصفوفة الروبوت الأسطواني (جت في <strong>فاينل 2025</strong>) ومصفوفة الروبوت الكروي (جت في <strong>فاينل 2026</strong>)! وإياك تنسى فحص الربع (Quadrant Check) لما تحسب الزاوية <code>tan⁻¹</code>!",
          "formulas": [
            {
              "label": "1) Cartesian Position — T_cart(p_x, p_y, p_z)",
              "html": "T<sub>cart</sub> = <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>p<sub>x</sub></td></tr><tr><td>0</td><td>1</td><td>0</td><td>p<sub>y</sub></td></tr><tr><td>0</td><td>0</td><td>1</td><td>p<sub>z</sub></td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;⇒&nbsp; IK: directly read p<sub>x</sub>, p<sub>y</sub>, p<sub>z</sub>.",
              "ar": "أبسط نوع: قيم الإزاحات المطلوبة هي نفسها إحداثيات النقطة مباشرة."
            },
            {
              "label": "2) Cylindrical Position — T_cyl(r, α, ℓ) = Trans(0,0,ℓ)·Rot(z,α)·Trans(r,0,0)",
              "html": "T<sub>cyl</sub>(r, α, ℓ) = <table class=\"mat\"><tbody><tr><td>Cα</td><td>−Sα</td><td>0</td><td>r Cα</td></tr><tr><td>Sα</td><td>Cα</td><td>0</td><td>r Sα</td></tr><tr><td>0</td><td>0</td><td>1</td><td>ℓ</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br><b>Restore orientation:</b> T<sub>cyl</sub>(r, α, ℓ) · Rot(a, −α) &nbsp;&nbsp;|&nbsp;&nbsp; <b>IK (with r &gt; 0):</b> ℓ = p<sub>z</sub>, &nbsp; r = √(p<sub>x</sub>² + p<sub>y</sub>²), &nbsp; α = ATAN2(p<sub>y</sub>, p<sub>x</sub>)",
              "ar": "<strong>قاعدة فحص الربع في الأسطواني:</strong> بما أن <code>r &gt; 0</code> دائماً (طول ذراع موجب)، فإشارة <code>p<sub>x</sub></code> تحدد إشارة <code>cos α</code> وإشارة <code>p<sub>y</sub></code> تحدد إشارة <code>sin α</code>، وبكده تختار الربع الصحيح وترفض الزاوية التانية (زي مسألة فاينل 2025 للنقطة (1, −1, 2) ← الربع الرابع ← α = −45° و r = √2 = 1.414)."
            },
            {
              "label": "3) Spherical Position — T_sph(r, β, γ) = Rot(z,γ)·Rot(y,β)·Trans(0,0,r)",
              "html": "T<sub>sph</sub>(r, β, γ) = <table class=\"mat\"><tbody><tr><td>Cβ Cγ</td><td>−Sγ</td><td>Sβ Cγ</td><td>r Sβ Cγ</td></tr><tr><td>Cβ Sγ</td><td>Cγ</td><td>Sβ Sγ</td><td>r Sβ Sγ</td></tr><tr><td>−Sβ</td><td>0</td><td>Cβ</td><td>r Cβ</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br><b>Restore orientation:</b> T<sub>sph</sub> · Rot(o, −β) · Rot(a, −γ) &nbsp;&nbsp;|&nbsp;&nbsp; <b>IK:</b> r = √(p<sub>x</sub>²+p<sub>y</sub>²+p<sub>z</sub>²), &nbsp; tan γ = p<sub>y</sub>/p<sub>x</sub>, &nbsp; cos β = p<sub>z</sub>/r",
              "ar": "في الروبوت الكروي يوجد <strong>حلّان رياضيان</strong> للموقع لأن إشارة <code>sin β</code> قد تكون موجبة أو سالبة: مثلاً للوصول إلى (3, 4, 7) نحصل على <code>r = 8.6</code> مع <code>(γ=53.1°, β=35.5°)</code> أو <code>(γ=233.1°, β=−35.5°)</code>. لاستعادة التوجيه بدون تغيير الموقع نضرب من <strong>اليمين</strong> في <code>Rot(o, −β)·Rot(a, −γ)</code>."
            }
          ]
        },
        {
          "title": "3. Orientation Kinematics: RPY Angles & Euler Angles",
          "titleAr": "3. كينماتيكس التوجيه: زوايا RPY وزوايا Euler",
          "en": "To adjust orientation <strong>WITHOUT changing the hand's origin position</strong>, all wrist rotations MUST be performed about the <strong>current moving axes (n, o, a)</strong> (post-multiplied!).",
          "ar": "عشان تغير توجيه اليد (Orientation) <strong>بدون ما تحرك مكان نقطة الأصل</strong>، لازم كل الدورانات تكون حول المحاور المتحركة <code>(n, o, a)</code> (يعني ضرب من اليمين!).",
          "formulas": [
            {
              "label": "Roll-Pitch-Yaw: RPY(φ_a, φ_o, φ_n) = Rot(a, φ_a) · Rot(o, φ_o) · Rot(n, φ_n)",
              "html": "RPY = <table class=\"mat\"><tbody><tr><td>Cφ<sub>a</sub>Cφ<sub>o</sub></td><td>Cφ<sub>a</sub>Sφ<sub>o</sub>Sφ<sub>n</sub> − Sφ<sub>a</sub>Cφ<sub>n</sub></td><td>Cφ<sub>a</sub>Sφ<sub>o</sub>Cφ<sub>n</sub> + Sφ<sub>a</sub>Sφ<sub>n</sub></td><td>0</td></tr><tr><td>Sφ<sub>a</sub>Cφ<sub>o</sub></td><td>Sφ<sub>a</sub>Sφ<sub>o</sub>Sφ<sub>n</sub> + Cφ<sub>a</sub>Cφ<sub>n</sub></td><td>Sφ<sub>a</sub>Sφ<sub>o</sub>Cφ<sub>n</sub> − Cφ<sub>a</sub>Sφ<sub>n</sub></td><td>0</td></tr><tr><td>−Sφ<sub>o</sub></td><td>Cφ<sub>o</sub>Sφ<sub>n</sub></td><td>Cφ<sub>o</sub>Cφ<sub>n</sub></td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br><b>RPY Inverse Formulas (Sheet Pr. 2.23):</b><br>φ<sub>a</sub> = ATAN2(n<sub>y</sub>, n<sub>x</sub>) &nbsp;or&nbsp; ATAN2(−n<sub>y</sub>, −n<sub>x</sub>) &nbsp;|&nbsp; φ<sub>o</sub> = ATAN2(−n<sub>z</sub>, n<sub>x</sub>Cφ<sub>a</sub> + n<sub>y</sub>Sφ<sub>a</sub>) &nbsp;|&nbsp; φ<sub>n</sub> = ATAN2(−a<sub>y</sub>Cφ<sub>a</sub> + a<sub>x</sub>Sφ<sub>a</sub>, o<sub>y</sub>Cφ<sub>a</sub> − o<sub>x</sub>Sφ<sub>a</sub>)",
              "ar": "<strong>RPY</strong> عبارة عن 3 دورانات حول المحاور المتحركة بالترتيب: <code>a → o → n</code> (Roll حول a، Pitch حول o، Yaw حول n). ولحساب الزوايا العكسية بنفك الارتباط بضرب الطرفين من اليسار في <code>Rot(a, φ<sub>a</sub>)⁻¹</code>."
            },
            {
              "label": "Euler Angles: Euler(φ, θ, ψ) = Rot(a, φ) · Rot(o, θ) · Rot(a, ψ)",
              "html": "Euler = <table class=\"mat\"><tbody><tr><td>Cφ Cθ Cψ − Sφ Sψ</td><td>−Cφ Cθ Sψ − Sφ Cψ</td><td>Cφ Sθ</td><td>0</td></tr><tr><td>Sφ Cθ Cψ + Cφ Sψ</td><td>−Sφ Cθ Sψ + Cφ Cψ</td><td>Sφ Sθ</td><td>0</td></tr><tr><td>−Sθ Cψ</td><td>Sθ Sψ</td><td>Cθ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br><b>Euler Inverse Formulas (Sheet Pr. 2.24):</b><br>φ = ATAN2(a<sub>y</sub>, a<sub>x</sub>) &nbsp;or&nbsp; ATAN2(−a<sub>y</sub>, −a<sub>x</sub>) &nbsp;|&nbsp; ψ = ATAN2(−n<sub>x</sub>Sφ + n<sub>y</sub>Cφ, −o<sub>x</sub>Sφ + o<sub>y</sub>Cφ) &nbsp;|&nbsp; θ = ATAN2(a<sub>x</sub>Cφ + a<sub>y</sub>Sφ, a<sub>z</sub>)",
              "ar": "<strong>Euler Angles</strong> زي RPY بالظبط ما عدا إن الدوران الثالث بيرجع يدور حول محور <code>a</code> تاني (يعني <code>a → o → a</code>). ملحوظة: في الكتاب وملخص <code>ch2.pdf</code> في غلطة مطبعية مكتوب في السطر النصي <code>Rot(n, ψ)</code> لكن الصح هو <code>Rot(a, ψ)</code> والمصفوفة نفسها محسوبة صح على <code>a</code>!"
            },
            {
              "label": "Combined 6-DOF Position + Orientation Equations",
              "html": "Spherical-RPY: <b><sup>R</sup>T<sub>H</sub> = T<sub>Sph</sub>(r, β, γ) · RPY(φ<sub>a</sub>, φ<sub>o</sub>, φ<sub>n</sub>)</b> &nbsp;&nbsp;|&nbsp;&nbsp; Cartesian-Euler: <b><sup>R</sup>T<sub>H</sub> = T<sub>cart</sub>(p<sub>x</sub>, p<sub>y</sub>, p<sub>z</sub>) · Euler(φ, θ, ψ)</b>",
              "ar": "لتركيب روبوت 6 درجات حرية (3 موقع + 3 توجيه): بنضرب مصفوفة الموقع الأول وبعدها على اليمين مصفوفة التوجيه."
            }
          ]
        },
        {
          "isRecordingNotes": true,
          "title": "4. 🎙️ Doctor's Recording Notes: What's GIVEN in Exam & Critical IK Traps (Lec 4 Audio · 59:32)",
          "titleAr": "4. 🎙️ ملاحظات الدكتور: المصفوفات المعطاة في الامتحان وفخاخ الحل العكسي (59:32)",
          "en": "Crucial exam memorization rules (which matrices are GIVEN), hand re-alignment trap, Spherical 2-branch IK, ASTC quadrant rule, and Midterm/Sections scope directly from the 59:32 Lecture 4 recording.",
          "ar": "قواعد الامتحان الذهبية (المصفوفات المعطاة Given ومش للحفظ)، فخ إعادة توجيه اليد، الحل بفرعين في Spherical IK، وقاعدة الإشارات ASTC من ريكورد المحاضرة الرابعة (59 دقيقة).",
          "points": [
            {
              "head": "🎁 Matrices GIVEN in the Exam — Do NOT Memorize! [22:38, 36:05, 38:54]",
              "en": "Doctor explicitly confirmed <strong>3 complex matrices are GIVEN in the exam</strong>: <strong>1) Spherical <code>T<sub>sph</sub>(r, β, γ)</code></strong>, <strong>2) <code>RPY</code> matrix</strong>, and <strong>3) <code>Euler</code> matrix</strong>. Understand how they are derived and how to solve IK with them (<em>«استحالة الحفظ يجيب فهم، لكن الفهم يجيب حفظ»</em>). For <code>T<sub>cyl</sub></code>, derive mentally: orientation = <code>Rot(z,α)</code>, position = <code>[r cosα, r sinα, l]<sup>T</sup></code>.",
              "ar": "الدكتور أكد صراحةً إن <strong>3 مصفوفات معقدة بتكون معطاة (GIVEN) في الامتحان ولا تُحفظ</strong>: مصفوفة <strong><code>Spherical</code></strong> ومصفوفة <strong><code>RPY</code></strong> ومصفوفة <strong><code>Euler</code></strong>! المطلوب تفهم جت منين وإزاي تتعامل معاها في مسائل الـ IK («استحالة الحفظ يجيب فهم، لكن الفهم يجيب حفظ»)."
            },
            {
              "head": "🔄 Orientation Re-Alignment Trap (Local vs. Fixed Axes!) [11:17–13:20, 23:18–25:58]",
              "en": "To align a Cylindrical or Spherical hand back parallel to fixed <code>X,Y,Z</code> (restoring <code>3×3 = I</code> without moving off the target), you MUST <strong>post-multiply rotations around local/moving axes</strong>: <code>Rot(a, −α)</code> for Cylindrical, or <code>Rot(o, −β)·Rot(a, −γ)</code> for Spherical. Rotating around fixed <code>Z</code> or <code>Y</code> swings the hand <strong>away from the target point</strong>!",
              "ar": "<strong>فخ خطير:</strong> لإعادة توجيه اليد لتوازي المحاور الثابتة مع بقائها في نفس النقطة، اضرب من اليمين (Post) بدورانات حول <strong>المحاور المتحركة</strong> (<code>Rot(a,−α)</code> أو <code>Rot(o,−β)·Rot(a,−γ)</code>). الدوران حول <code>Z</code> أو <code>Y</code> الثابتة هيطير اليد بعيد عن الهدف!"
            },
            {
              "head": "➕ Why r > 0 Always & ASTC Quadrant Rule [14:40–19:45]",
              "en": "Prismatic reach <code>r</code> is strictly positive (<code>r &gt; 0</code> — opposite side is reached by rotating the base <code>180°</code>). Doctor solves IK angles using <code>tan</code> + the <strong>ASTC rule («كل جبار ظالم جته داهية»)</strong>: always intersect the quadrants of <code>tan</code> with the sign of <code>sin</code> or <code>cos</code> using <code>r &gt; 0</code> (e.g., <code>(3, −4, 7)</code> ⇒ <code>tanα = −4/3</code> [Q2,Q4] ∩ <code>sinα &lt; 0</code> [Q3,Q4] ⇒ <strong>Q4</strong>).",
              "ar": "طول المفصل الخطي <code>r &gt; 0</code> دائماً (للوصول للجهة المقابلة يدور الروبوت <code>180°</code>). حدد الربع دائماً بتقاطع إشارة <code>tan</code> مع إشارة <code>sin</code> أو <code>cos</code> بقاعدة <strong>ASTC («كل جبار ظالم جته داهية»)</strong> ولا تثق بقيمة واحدة للآلة الحاسبة!"
            },
            {
              "head": "🌿 Spherical IK MUST Split into 2 Branches [26:02–32:18]",
              "en": "In Spherical IK (e.g. target <code>(3,4,7)</code>), <code>tanγ = 4/3</code> gives <code>γ ∈ Q1</code> OR <code>γ ∈ Q3</code>, and <code>r sinβ cosγ = 3</code> cannot eliminate a quadrant immediately because <code>sinβ</code> is also unknown! You MUST solve <strong>both branches</strong> (Branch 1: <code>γ∈Q1 ⇒ β∈Q1</code>; Branch 2: <code>γ∈Q3 ⇒ β∈Q4</code>). Reject a branch <strong>ONLY</strong> if it gives <code>r &lt; 0</code>, complex <code>r</code>, or an algebraic contradiction — otherwise <strong>both are valid</strong>!",
              "ar": "في <strong>Spherical IK</strong> (مثل هدف <code>(3,4,7)</code>)، لا يمكنك حذف أحد ربعي <code>γ</code> فوراً لأن <code>sinβ</code> مجهولة أيضاً! لازم تحل <strong>الفرعين معاً</strong> (<code>γ∈Q1 ⇒ β∈Q1</code> و<code>γ∈Q3 ⇒ β∈Q4</code>). لا ترفض فرعاً إلا لو أعطى <code>r &lt; 0</code> أو جذراً تخيلياً أو تناقضاً، وإلا <strong>الحلان صحيحان</strong>!"
            },
            {
              "head": "✈️ RPY Reverse Order (a→o→n), Zero 4th Column & 6 Configs [32:42–41:14]",
              "en": "RPY uses <strong>moving-frame post-multiplication in REVERSE order <code>a → o → n</code></strong> (NOT <code>n→o→a</code>); Euler uses <code>a → o → a</code>. RPY's 4th column is <code>[0,0,0,1]<sup>T</sup></code> because local rotations turn the hand <strong>in place</strong>. Combining arm + wrist post-multiplies: <code>T<sub>total</sub> = T<sub>sph</sub>·T<sub>RPY</sub></code>. Classic configs = <code>3 × 2 = 6</code> (not <code>3 + 2 = 5</code>).",
              "ar": "مصفوفة RPY بترتيب <strong>معكوس حول المحاور المتحركة <code>a → o → n</code></strong> (ضرب Post)، وEuler بترتيب <code>a → o → a</code>. عمودها الرابع <code>[0,0,0,1]<sup>T</sup></code> لأن اليد تدور في مكانها دون انتقال. عدد التكوينات الكلاسيكية = <code>3 × 2 = 6</code>."
            },
            {
              "head": "🧩 Cartesian Non-Origin Start & Camera Chain Stop Point [06:04, 45:35, 53:17]",
              "en": "If a Cartesian arm starts at <code>(2,3,4)</code> and targets <code>(5,6,7)</code>, joint displacements are the <strong>differences</strong> <code>(3,3,3)</code>. For closed-loop chain problems (Camera on Link 5): 1) sketch diagram, 2) write two continuous paths, 3) isolate unknown symbolically with inverses, 4) <strong>STOP — do NOT multiply matrices!</strong>",
              "ar": "في الروبوت الديكارتي لو لم يبدأ من الأصل: الإزاحة المطلوبة = <strong>الهدف − الموقع الحالي</strong>. وفي مسألة الكاميرا/الحلقة المغلقة: ارسم → اكتب المسارين المتصلين → اعزل المجهول بالمعكوس → <strong>قف بدون ضرب مصفوفات!</strong>"
            }
          ],
          "callout": {
            "type": "exam",
            "title": "📋 Exam Scope & Logistics Confirmed by Doctor [46:45–47:00, 54:03–56:45]",
            "en": "• <strong>Sections ARE included</strong> in exams (<em>«For sure! السكاشن معانا»</em>).<br>• Written/essay questions can be <strong>either theory OR a problem</strong>.<br>• Ch.1 rapid-fire exam checklist recapped by doctor: scientific robot definition (links+joints+end-effector+task+reprogrammable), 3 classifications, robotics definition, <strong>4 programming modes</strong>, 4 specs, and Workspace shape/dimensions (<strong>watch the ground constraint:</strong> «مفيش حاجة تحت الأرض»!).",
            "ar": "• <strong>السكاشن داخلة في الامتحان بالتأكيد</strong> («For sure! السكاشن معانا»).<br>• السؤال المقالي ممكن يكون <strong>نظري أو مسألة</strong>.<br>• راجع قائمة الفصل الأول التي أكد عليها الدكتور: تعريف الروبوت، التصنيفات الثلاثة، <strong>طرق البرمجة الـ 4</strong>، المواصفات الـ 4، ورسم الـ Workspace مع مراعاة إن <strong>مفيش مساحة تحت الأرض</strong>!"
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "44:41",
          "title": "⭐ Chapter 2 Robotics (44:41) — Unimate Community · جامعة المنوفية",
          "url": "https://www.youtube.com/watch?v=ERnWEfiwSeM&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
          "note": "شرح عربي مطابق 100% لكتاب ومنهج د. طارق — يلم الفصل الثاني بالكامل (المحاور، التحويلات 4×4، الـ IK، وD-H) في 45 دقيقة!"
        },
        {
          "lang": "EN",
          "title": "Inverse Kinematics of Cylindrical Manipulator — Mikko De Torres",
          "url": "https://www.youtube.com/watch?v=aObSxGzoN4I",
          "note": "Direct worked derivation of Cylindrical robot IK (r, α, l) matching Lec 4."
        },
        {
          "lang": "EN",
          "title": "Inverse Kinematics of Spherical Manipulator — Mikko De Torres",
          "url": "https://www.youtube.com/watch?v=8w_xYAc00QE",
          "note": "Step-by-step Spherical robot IK (r, β, γ) matching Lec 4 & Final 2026 Q4."
        },
        {
          "lang": "EN",
          "title": "Roll-Pitch-Yaw (RPY) Angles in Robotics — Mecharithm (Lesson 11)",
          "url": "https://www.youtube.com/watch?v=Hg3EGzB3oqQ",
          "note": "Clear visual guide to Roll, Pitch, Yaw orientation matrices and wrists."
        },
        {
          "lang": "EN",
          "title": "Robot Kinematics: Euler Angles & Orientation Rotations — The Thinking Frame",
          "url": "https://www.youtube.com/watch?v=p-ts7F1RZbw",
          "note": "Fixed vs. moving axes and Euler angle sequences clearly visualized."
        }
      ],
      "quiz": [
        {
          "q": "To change the orientation of a robot hand WITHOUT changing its position, rotations must be performed about which axes?",
          "qAr": "لتغيير توجيه يد الروبوت بدون تغيير موقعها، يجب أن تكون الدورانات حول أي محاور؟",
          "options": [
            "Fixed world axes (x, y, z)",
            "Current moving axes (n, o, a)",
            "Only the z-axis",
            "Base axes"
          ],
          "correct": 1,
          "expEn": "Rotations about fixed axes revolve the frame origin around the world origin, changing position. Post-multiplying moving-axis (n, o, a) rotations keeps the origin fixed.",
          "expAr": "الدوران حول المحاور الثابتة هيحرك نقطة الأصل معاه، أما الدوران حول المحاور المتحركة (n, o, a) فبيلف اليد في مكانها بدون تغيير موقعها."
        },
        {
          "q": "What sequence of rotations restores the orientation of a Spherical robot frame T_sph(r, β, γ) back to parallel with the reference frame?",
          "qAr": "ما هي سلسلة الدورانات التي تعيد توجيه الروبوت الكروي ليصبح موازياً للإطار المرجعي بدون تغيير موقعه؟",
          "options": [
            "Rot(z, −γ)·Rot(y, −β) pre-multiplied",
            "T_sph · Rot(o, −β) · Rot(a, −γ) post-multiplied",
            "T_sph · Rot(n, −β) · Rot(o, −γ)",
            "T_sph · Rot(a, −γ) only"
          ],
          "correct": 1,
          "expEn": "Post-multiplying T_sph by Rot(o, −β) then Rot(a, −γ) cancels the y and z rotations while leaving the position vector unchanged.",
          "expAr": "نضرب من اليمين (محاور متحركة) في Rot(o, −β) ثم Rot(a, −γ) فتلغي الدورانات دون تغيير موقع اليد."
        },
        {
          "q": "For a cylindrical robot moving to (1, −1, 2), what are the verified parameters (r, α, ℓ) with r > 0?",
          "qAr": "لروبوت أسطواني يتحرك للنقطة (1, −1, 2)، ما هي القيم الصحيحة لـ (r, α, ℓ)؟",
          "options": [
            "r = 3.16, α = −18.4°, ℓ = 2",
            "r = 1.414, α = −45°, ℓ = 2",
            "r = 1.414, α = 135°, ℓ = 2",
            "r = 2, α = 45°, ℓ = −1"
          ],
          "correct": 1,
          "expEn": "ℓ = p_z = 2, r = √(1² + (−1)²) = √2 ≈ 1.414, and since p_x > 0, p_y < 0 (Quadrant IV), α = −45° (135° is rejected since r > 0).",
          "expAr": "ℓ = 2، و r = √(1+1) = 1.414، وبما أن x موجبة و y سالبة (الربع الرابع) فإن α = −45° ونرفض 135°."
        },
        {
          "q": "What is the exact sequence of moving-axis rotations in Euler(φ, θ, ψ) angles?",
          "qAr": "ما هو الترتيب الصحيح للدورانات في زوايا Euler(φ, θ, ψ)؟",
          "options": [
            "Rot(a, φ) · Rot(o, θ) · Rot(n, ψ)",
            "Rot(a, φ) · Rot(o, θ) · Rot(a, ψ)",
            "Rot(n, φ) · Rot(o, θ) · Rot(a, ψ)",
            "Rot(x, φ) · Rot(y, θ) · Rot(z, ψ)"
          ],
          "correct": 1,
          "expEn": "Euler angles rotate about a → o → a: Rot(a, φ) · Rot(o, θ) · Rot(a, ψ). (RPY is a → o → n.)",
          "expAr": "زوايا Euler هي بالترتيب a ثم o ثم a مرة أخرى: Rot(a, φ)·Rot(o, θ)·Rot(a, ψ)، بينما RPY هي a ثم o ثم n."
        },
        {
          "q": "By inspection of a 4×4 matrix ^R T_H, which element MUST be 0 if a 3-axis Spherical robot can achieve that exact pose?",
          "qAr": "بمجرد النظر لمصفوفة 4×4، أي عنصر يجب أن يساوي صفر حتى يستطيع روبوت كروي 3 محاور تحقيق نفس الوضع؟",
          "options": [
            "Element (1, 2)",
            "Element (3, 2)",
            "Element (3, 3)",
            "Element (2, 1)"
          ],
          "correct": 1,
          "expEn": "In T_sph(r, β, γ), element (3, 2) = o_z is identically 0! (See Sheet Problem 2.28-b.)",
          "expAr": "في مصفوفة الروبوت الكروي T_sph العنصر في الصف الثالث العمود الثاني (o_z) يساوي صفر دائماً."
        },
        {
          "q": "For a spherical robot moving to (1, 2, −3), what is r and which quadrant is β in (for r > 0, sin β > 0)?",
          "qAr": "لروبوت كروي يتحرك للنقطة (1, 2, −3)، ما قيمة r وفي أي ربع تقع الزاوية β؟",
          "options": [
            "r = √14 ≈ 3.742, β ≈ 143.3° (Quadrant II)",
            "r = 6, β = 36.7° (Quadrant I)",
            "r = √14 ≈ 3.742, β ≈ 36.7° (Quadrant I)",
            "r = √5, β = 90°"
          ],
          "correct": 0,
          "expEn": "r = √(1² + 2² + (−3)²) = √14 ≈ 3.7417. Since p_z = r cos β = −3 < 0, cos β < 0 so β = cos⁻¹(−3/√14) ≈ 143.3° (Quadrant II)!",
          "expAr": "r = √14 ≈ 3.742، وبما أن p_z = −3 سالبة إذن cos β سالبة، فتقع β في الربع الثاني وقيمتها 143.3°."
        }
      ]
    },
    {
      "id": "lec5",
      "kind": "lecture",
      "badge": "Lecture 5 · Ch. 9 Part 1",
      "shortTitle": "Lec 5: Sensors I (LVDT & Encoders)",
      "shortTitleAr": "م5: الحساسات 1 (LVDT والإنكودر)",
      "title": "Lecture 5: Robot Sensors I — Proximity, Switches, Potentiometers, LVDT & Digital Optical Encoders",
      "titleAr": "المحاضرة الخامسة: حساسات الروبوت (الجزء الأول) — حساسات القرب، المفاتيح، البوتنشيوميتر، الـ LVDT والإنكودر الضوئي",
      "summary": "Mechatronic sensors vs transducers, proximity modes (Opposed, Retroreflective, Diffuse), limit switches & debouncing, potentiometers, LVDT & resolver, and Absolute (Gray vs Binary XOR) vs Incremental Quadrature optical encoders.",
      "summaryAr": "الفرق بين Sensor و Transducer، حساسات القرب الضوئية، مفاتيح النهاية ومشكلة الـ Switch Bounce، الـ LVDT وإزالة التضمين، والإنكودر الضوئي المطلق (كود جراي وبوابة XOR) مقابل التزايدي (Quadrature 1X/2X/4X).",
      "sources": [
        "Lecture 5/PDF/Chapter 9 - Part 1.pdf (Alciatore & Histand pp. 375–390)",
        "Lecture 5/Record_/lec 5 robotic اول 27 دقيقة من المحاضرة فقط .aac (00:00–27:09)"
      ],
      "tags": [
        "sensors",
        "transducer",
        "proximity",
        "limit switch",
        "SPDT",
        "debounce",
        "potentiometer",
        "LVDT",
        "resolver",
        "encoder",
        "Gray code",
        "XOR",
        "quadrature",
        "HCTL-2016"
      ],
      "blocks": [
        {
          "title": "1. Sensors vs. Transducers & Proximity / Limit Switches",
          "titleAr": "1. الفرق بين Sensor و Transducer + حساسات القرب ومفاتيح النهاية",
          "en": "A <strong>Sensor</strong> detects a physical quantity (position, speed, force, strain, temp) and produces a usable electrical signal. A <strong>Transducer</strong> is the active sensing element inside the sensor that converts energy from one physical form to another.",
          "ar": "<strong>الحساس (Sensor)</strong> هو النظام الكامل اللي بيقيس الكمية الفيزيائية ويطلع إشارة مناسبة للمعالج، أما الـ <strong>Transducer</strong> فهو العنصر النشط الداخلي اللي بيحوّل الطاقة الفيزيائية لإشارة كهربية.",
          "points": [
            {
              "head": "Photoemitter-Detector Proximity Modes (3 Types)",
              "en": "• <strong>Opposed Mode:</strong> Emitter and detector face each other; object <em>interrupts</em> the beam.<br>• <strong>Retroreflective Mode:</strong> Emitter &amp; detector in one housing facing a reflector; object <em>interrupts</em> beam.<br>• <strong>Proximity (Diffuse) Mode:</strong> Emitter &amp; detector in one housing; object itself <em>reflects</em> light back.",
              "ar": "• <strong>Opposed</strong>: المرسل والمستقبل قصاد بعض والجسم بيقطع الشعاع.<br>• <strong>Retroreflective</strong>: المرسل والمستقبل في نفس العلبة وفي عاكس قصادهم والجسم بيقطع الشعاع.<br>• <strong>Diffuse (Proximity)</strong>: المرسل والمستقبل مع بعض والشعاع بيخبط في الجسم نفسه ويرتد للمستقبل."
            },
            {
              "head": "Limit Switches & Switch Bounce",
              "en": "<strong>Pole (P)</strong> = moving contact; <strong>Throw (T)</strong> = fixed contact terminal; <strong>NO</strong> = Normally Open, <strong>NC</strong> = Normally Closed (e.g., SPST, SPDT — two SPDT switches make a household 3-way stair light!). Mechanical switches suffer from rapid <strong>Switch Bounce</strong> on open/close and MUST be <strong>debounced</strong> in hardware or software.",
              "ar": "المفاتيح الميكانيكية (SPST, SPDT) بتعاني من اهتزاز كهربائي سريع لحظة الضغط اسمه <strong>Switch Bounce</strong> بيخلي المعالج يقرأ الضغطة الواحدة كذا مرة، فلازم نعمله <strong>Debouncing</strong> بالهاردوير أو السوفتوير."
            }
          ]
        },
        {
          "title": "2. Potentiometer, LVDT & Resolver",
          "titleAr": "2. المقاومة المتغيرة (Potentiometer) والـ LVDT والـ Resolver",
          "en": "A <strong>Potentiometer</strong> acts as a cheap analog voltage divider whose output voltage varies linearly with wiper angle/position. For much higher accuracy and temperature stability, we use an <strong>LVDT</strong>:",
          "ar": "البوتنشيوميتر بسيط ورخيص كـ Voltage Divider، لكن لو عايزين دقة عالية وتأثر قليل بالحرارة بنستخدم الـ <strong>LVDT</strong>:",
          "points": [
            {
              "head": "LVDT (Linear Variable Differential Transformer)",
              "en": "• <strong>Structure:</strong> 1 AC-excited primary winding + 2 secondary windings wired in <strong>series-opposing</strong> + movable iron core.<br>• <strong>At Null (Center):</strong> Both secondaries have equal amplitude and 180° opposite phase → cancel out (<code>V<sub>out</sub> = 0</code>).<br>• <strong>Displacement:</strong> Amplitude grows linearly with distance; moving left vs. right causes a <strong>180° phase reversal</strong>.<br>• <strong>Demodulation + RC LPF:</strong> A diode-bridge demodulator converts phase into <strong>+ or − DC sign</strong> (gives magnitude + direction), smoothed by an RC low-pass filter.<br>• <strong>Design Rule:</strong> Excitation frequency <code>f<sub>ex</sub> ≥ 10 × f<sub>core,max</sub></code>.<br>• <strong>Pros/Cons:</strong> High accuracy, strong signal, low temp sensitivity; limited stroke &amp; limited frequency response (core inertia + LPF).",
              "ar": "• <strong>التركيب:</strong> ملف ابتدائي عليه جهد AC + ملفين ثانويين متوصلين <strong>عكس بعض (Series-Opposing)</strong> + قلب حديدي متحرك.<br>• <strong>عند المنتصف (Null):</strong> الجهدين متساويين ومعكوسين فيلغوا بعض ويبقى الخرج = 0.<br>• <strong>عند الحركة:</strong> سعة الخرج تزيد طردياً مع المسافة، والاتجاه (يمين ولا شمال) بيتعرف من <strong>انقلاب الطور 180°</strong>.<br>• <strong>الـ Demodulator وفلتر RC:</strong> قنطرة الدايود بتحوّل الطور لإشارة موجبة أو سالبة، والفلتر بينعّمها لإشارة DC. <strong>شرط التصميم:</strong> تردد الإثارة لا يقل عن <strong>10 أضعاف</strong> أقصى تردد لحركة القلب.<br>• <strong>الـ Resolver:</strong> هو النسخة الدورانية من LVDT، بملفين ثانويين بينهم زاوية 90° بيطلعوا إشارات تتناسب مع <code>sin θ</code> و <code>cos θ</code>."
            }
          ]
        },
        {
          "title": "3. Digital Optical Encoders: Absolute (Gray Code) vs. Incremental (Quadrature)",
          "titleAr": "3. الإنكودر الضوئي الرقمي: المطلق (Gray Code) مقابل التزايدي (Quadrature)",
          "en": "Optical encoders convert rotary/linear motion into digital pulses using a patterned code disk between LEDs and photodetectors.",
          "ar": "الإنكودر الضوئي بيحوّل حركة المحور لنبضات رقمية مباشرة للمعالج، وبينقسم لنوعين رئيسيين لازم تفرق بينهم كويس جداً:",
          "formulas": [
            {
              "label": "Absolute Encoder Resolution & Gray-to-Binary XOR Equations (Eq. 9.1)",
              "html": "Resolution = <span class=\"frac\"><span class=\"num\">360°</span><span class=\"den\">2<sup>N</sup></span></span> &nbsp;(e.g., N=4 → 22.5° ; N=8 → 1.406°)<br><b>Gray-to-Binary Conversion (MSB identical, cascade XOR):</b><br>B<sub>3</sub> = G<sub>3</sub> ,&nbsp; B<sub>2</sub> = B<sub>3</sub> ⊕ G<sub>2</sub> ,&nbsp; B<sub>1</sub> = B<sub>2</sub> ⊕ G<sub>1</sub> ,&nbsp; B<sub>0</sub> = B<sub>1</sub> ⊕ G<sub>0</sub> &nbsp;&nbsp;(General: B<sub>i</sub> = B<sub>i+1</sub> ⊕ G<sub>i</sub>)",
              "ar": "<strong>ليه بنستخدم Gray Code بدل Binary العادي؟</strong> لأن في الباينري العادي ممكن الـ 4 بتات يتغيروا مع بعض (مثلاً من <code>0111</code> لـ <code>1000</code> أو <code>1111</code> لـ <code>0000</code>)، فأي انحراف بسيط يعمل خطأ يوصل لـ 15 خطوة! أما في <strong>Gray Code</strong> فبت واحد فقط بيتغير في كل خطوة، فأقصى خطأ محتمل هو <strong>1 count فقط</strong>!"
            }
          ],
          "table": {
            "headers": [
              "Feature",
              "Absolute Encoder (المطلق)",
              "Incremental / Relative Encoder (التزايدي)"
            ],
            "rows": [
              [
                "Output",
                "Unique N-bit word for every angle (Gray code).",
                "Pulse trains on Channels A &amp; B (90° = ¼ cycle apart) + optional Index Z (1 pulse/rev)."
              ],
              [
                "Power Loss",
                "<strong>Retains exact position</strong> immediately on power-up!",
                "Loses position on power-off → needs <strong>homing with limit switch</strong>."
              ],
              [
                "Cost &amp; Resolution",
                "More expensive, more tracks (N tracks).",
                "Cheaper, higher resolution per dollar (only 1 track + 2 offset sensors)."
              ],
              [
                "Direction &amp; Jitter",
                "Read directly from successive codes.",
                "Phase lead/lag of A &amp; B detects CW/CCW and gives <strong>zero net error under jitter</strong>."
              ],
              [
                "Decoding Modes",
                "XOR Gray-to-Binary circuit (Eq. 9.1).",
                "<strong>1X</strong> (1 edge), <strong>2X</strong> (2 edges), <strong>4X</strong> (all rising &amp; falling edges of A &amp; B). IC: <code>HP HCTL-2016</code>."
              ]
            ]
          },
          "points": [
            {
              "head": "1X Quadrature Direction Rule & Threaded Design Example C.4",
              "en": "• <strong>1X Direction Rule:</strong> Falling edge of A while B = 1 ⇒ <strong>CW</strong>; Falling edge of B while A = 1 ⇒ <strong>CCW</strong> (implemented using 2 D flip-flops + up/down counter).<br>• <strong>Design Example C.4:</strong> Uses Master PIC + Slave <strong>PIC16F84</strong> + <strong>HCTL-2016</strong> 16-bit quadrature decoder IC. Slave latches counter via active-low <code>OE</code>, toggles <code>SEL</code> (0 = high byte, 1 = low byte) to read 16 bits over 8-bit <code>PORTB</code>, and transmits at 9600 baud via <code>SEROUT</code>.",
              "ar": "• في فك التشفير <strong>1X</strong>: لو الحافة الهابطة لـ A جت و B=1 يبقى دوران مع عقارب الساعة (CW)، ولو الحافة الهابطة لـ B جت و A=1 يبقى عكس عقارب الساعة (CCW). وميزة وجود قناتين (A و B) إنه لو المحور اهتز في مكانه (Jitter) بيعمل نبضة CW ونبضة CCW فيلغوا بعض وما يحصلش خطأ تراكمي."
            }
          ]
        },
        {
          "isRecordingNotes": true,
          "title": "4. 🎙️ Doctor's Recording Notes & Sensor Exam Traps (Lec 5 Audio · First 27:09)",
          "titleAr": "4. 🎙️ ملاحظات الدكتور وفخاخ الحساسات من الريكورد (أول 27:09 من المحاضرة)",
          "en": "Conceptual traps, verbal analogies, and heavily emphasized LVDT explanations extracted from the available 27:09 Lecture 5 recording (note: the audio file ends abruptly at <code>27:09</code> right as Optical Encoders begin).",
          "ar": "أهم أسئلة الفهم والتشبيهات وشرح الـ LVDT المُركَّز عليه من التسجيل المتاح للمحاضرة الخامسة (أول 27 دقيقة فقط — ينقطع التسجيل عند بداية شرح الـ Optical Encoders).",
          "points": [
            {
              "head": "🎛️ 'ABCs of Control' — Why Sensors Are Mandatory [00:00–03:25]",
              "en": "Every robot joint (rotary directly, or prismatic via <strong>rack &amp; pinion</strong>) reduces to controlling a motor. Doctor's rule (<em>«أ ب كنترول»</em>): you cannot control any quantity without <strong>measuring it first</strong> and comparing actual vs. desired (20°C hall-temperature analogy).",
              "ar": "أي مفصل (دوراني مباشرة أو خطي عبر جريدة مسننة وترس <code>Rack &amp; Pinion</code>) يعود للتحكم في موتور. قاعدة «أ ب كنترول»: مستحيل تتحكم في متغير بدون ما تقيسه الأول بسنسور وتقارنه بالقيمة المطلوبة (مثال حرارة المدرج 20°C)."
            },
            {
              "head": "🔦 Optical Proximity Failure Questions Asked Live [06:06–09:00]",
              "en": "• <strong>Through-Beam</strong> (TX opposite RX): <strong>FAILS on transparent objects</strong> (light passes straight through to the receiver).<br>• <strong>Retro-Reflective</strong> (TX+RX same side + reflector): <strong>FAILS on reflective objects</strong> (the object itself bounces light back just like the reflector!).",
              "ar": "• <strong>Through-Beam:</strong> <strong>يفشل مع الأجسام الشفافة</strong> لأن الضوء يمر خلالها للمستقبل.<br>• <strong>Retro-Reflective:</strong> <strong>يفشل مع الأجسام العاكسة</strong> لأن الجسم نفسه يعكس الإشارة مثل العاكس تماماً!"
            },
            {
              "head": "🔘 Switches, Push-Buttons & Workspace Limit Switches [09:21–12:03]",
              "en": "Know <strong>SPST</strong> vs. <strong>SPDT</strong>, <strong>Latching</strong> (wall light switch holds state) vs. <strong>Momentary Push-Button</strong> (NO/NC springs back upon release), and <strong>Limit Switches</strong> mounted at workspace boundaries to stop links physically.",
              "ar": "فرّق بين <strong>SPST</strong> و<strong>SPDT</strong>، والمفتاح الثابت (مثل مفتاح إضاءة الحائط) مقابل الـ <strong>Push-Button (NO / NC)</strong> الذي يعود لوضعه بمجرد رفع يدك، ودور الـ <strong>Limit Switch</strong> في حماية حدود الـ Workspace."
            },
            {
              "head": "🎚️ Potentiometer Transduction Chain (Repeated Twice) [12:07–15:20]",
              "en": "<code>Mechanical Angle (θ) → Wiper Displacement → Resistance Change (R ∝ L) → Voltage Change (V)</code> — converted specifically to <strong>voltage</strong> because controllers easily measure voltage.",
              "ar": "سلسلة التحويل في المقاومة المتغيرة (كررها الدكتور مرتين): <code>زاوية ميكانيكية (θ) ← حركة المؤشر ← تغير المقاومة (R ∝ L) ← تغير جهد (V)</code> ليسهل على الكنترولر قياسه."
            },
            {
              "head": "🧲 LVDT — Most Heavily Emphasized Topic (11 Full Minutes!) [15:23–26:00]",
              "en": "Doctor quizzed the full name word-by-word twice [18:04, 22:34]: <strong>Linear</strong> (prismatic motion), <strong>Variable Differential</strong> (opposing secondaries <code>V<sub>S1</sub> − V<sub>S2</sub></code>), <strong>Transformer</strong> (AC primary + ferromagnetic core vs. air). Centered = Null (<code>0 V</code>); shift left/right gives <code>+</code>/<code>−</code> (magnitude = distance, sign = direction). Adding a <strong>bridge rectifier + filter</strong> converts AC output to steady proportional DC.",
              "ar": "أكثر جزء ركز عليه الدكتور (11 دقيقة كاملة واختبر الطلبة في معناه كلمة بكلمة): <strong>Linear</strong> (حركة خطية)، <strong>Differential</strong> (فرق جهد ملفين ثانويين متعاكسين)، <strong>Transformer</strong> (ملف ابتدائي AC وقلب حديدي). المنتصف = <code>0 V</code>، والحركة يمين/شمال تعطي مقدار الإزاحة وإشارتها (<code>+/−</code>). وإضافة <strong>قنطرة توحيد وفلتر</strong> تحول الخرج إلى جهد DC ثابت يتناسب مع الإزاحة."
            }
          ],
          "callout": {
            "type": "exam",
            "title": "🚨 Classic Exam Trap [25:10–25:33]: Is the LVDT a Proximity Sensor?",
            "en": "<strong>NO! («لأ طبعاً، ده اتربط / اتمسك!»)</strong> — A proximity sensor strictly detects targets <strong>without physical contact</strong>, whereas the LVDT's movable core rod MUST be mechanically attached to the moving prismatic joint! <em>(Recording ends at 27:09 at the Optical Encoder intro; full encoder formulas above come from Ch. 9 Part 1 slides/textbook.)</em>",
            "ar": "<strong>فخ امتحان مباشر:</strong> «هل نقدر نسمي الـ LVDT حساس تقارب (Proximity Sensor)؟» — <strong>لا طبعاً!</strong> لأن حساس التقارب يعمل <strong>بدون تلامس</strong>، بينما قلب الـ LVDT يكون مربوطاً ميكانيكياً بالمفصل المتحرك! <em>(ينتهي الريكورد عند 27:09 في بداية الـ Optical Encoder؛ وباقي شرح الإنكودر بالأعلى من سلايدز وكتاب الفصل 9.)</em>"
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "47:40",
          "title": "⭐ Chapter 9 Part 1 Robotics (47:40) — Unimate Community · جامعة المنوفية",
          "url": "https://www.youtube.com/watch?v=n2zyzzD_ZQs&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
          "note": "شرح عربي كامل للجزء الأول من الحساسات (بما فيه باقي الـ Optical Encoders اللي انقطعت في ريكورد م5 بعد الدقيقة 27!)."
        },
        {
          "lang": "AR",
          "title": "شرح بسيط عن حساس الإزاحة الخطية LVDT — بالعربي",
          "url": "https://www.youtube.com/watch?v=8MNvdriec40",
          "note": "شرح عربي مختصر وسريع لفكرة عمل الـ LVDT وحالات وضع الصفر والانحراف."
        },
        {
          "lang": "AR",
          "title": "شرح الـ Rotary Encoder بالعربي — تراب الماث",
          "url": "https://www.youtube.com/watch?v=MRvjT-Ejf0A",
          "note": "توضيح سريع ومباشر باللغة العربية لفكرة الـ Rotary Optical Encoder."
        },
        {
          "lang": "EN",
          "title": "Photoelectric Proximity Sensors: Through-Beam, Retro-Reflective & Diffuse — RealPars",
          "url": "https://www.youtube.com/watch?v=l1rjErRvbgw",
          "note": "Animated comparison matching exact Lec 5 optical proximity slides & traps."
        },
        {
          "lang": "EN",
          "title": "LVDT Explained: How a Displacement Sensor Works — RealPars",
          "url": "https://www.youtube.com/watch?v=o_hEmYip248",
          "note": "Crisp animation of primary/secondary coils, soft-iron core, null & phase shift."
        },
        {
          "lang": "EN",
          "title": "Rotary Encoders Explained: Incremental vs. Absolute, Quadrature & Gray Code — Crash Course Instrumentation",
          "url": "https://www.youtube.com/watch?v=Zot_ZbCyO_E",
          "note": "Covers A/B quadrature, Z index, 4X decoding, and Gray code in one short video."
        }
      ],
      "quiz": [
        {
          "q": "In an LVDT, what is the recommended minimum primary excitation frequency relative to the maximum frequency of core motion?",
          "qAr": "في حساس الـ LVDT، ما هو الحد الأدنى الموصى به لتردد الإثارة بالنسبة لأقصى تردد لحركة القلب؟",
          "options": [
            "Equal (1×)",
            "At least 2×",
            "At least 10×",
            "At least 100×"
          ],
          "correct": 2,
          "expEn": "The primary excitation frequency should be at least 10 times the maximum expected frequency of core motion (f_ex ≥ 10 f_core,max) so the LPF can cleanly separate carrier ripples from motion.",
          "expAr": "يجب أن يكون تردد الإثارة أكبر من أو يساوي 10 أضعاف أقصى تردد لحركة القلب الحديدي حتى يستطيع فلتر RC فصل الإشارة بنجاح."
        },
        {
          "q": "What is the angular resolution of an 8-bit absolute optical encoder?",
          "qAr": "ما هي دقة التمييز الزاوي (Angular Resolution) لإنكودر مطلق 8-bit؟",
          "options": [
            "45°",
            "22.5°",
            "1.406°",
            "0.35°"
          ],
          "correct": 2,
          "expEn": "Resolution = 360° / 2^N = 360° / 2^8 = 360° / 256 = 1.40625°.",
          "expAr": "القانون هو 360° / 2^N = 360 / 256 = 1.406 درجة."
        },
        {
          "q": "Convert the 4-bit Gray code G = 1101 to Natural Binary using B_i = B_{i+1} ⊕ G_i.",
          "qAr": "حوّل كود جراي رباعي البت G = 1101 إلى ثنائي طبيعي (Natural Binary):",
          "options": [
            "1001 (Decimal 9)",
            "1101 (Decimal 13)",
            "1010 (Decimal 10)",
            "1110 (Decimal 14)"
          ],
          "correct": 0,
          "expEn": "B3 = G3 = 1; B2 = 1 ⊕ 1 = 0; B1 = 0 ⊕ 0 = 0; B0 = 0 ⊕ 1 = 1 → Binary = 1001 (= 9, matches Table 9.1!).",
          "expAr": "ننزل أول بت B3=1، ثم نعمل XOR متتالي: 1⊕1=0، 0⊕0=0، 0⊕1=1، الناتج 1001 (رقم 9)."
        },
        {
          "q": "Why is Gray code used instead of Natural Binary on absolute encoder code disks?",
          "qAr": "لماذا يُستخدم كود جراي (Gray Code) بدلاً من الثنائي الطبيعي في أقراص الإنكودر المطلق؟",
          "options": [
            "It requires fewer tracks",
            "Only ONE bit changes between adjacent sectors, limiting max transition error to 1 count",
            "It needs no photodetectors",
            "It outputs analog voltage"
          ],
          "correct": 1,
          "expEn": "In Natural Binary, multiple bits flip simultaneously (e.g. 0111→1000), risking huge misalignment errors. Gray code changes only 1 bit per step.",
          "expAr": "لأن في كود جراي بت واحد فقط يتغير بين كل قطاعين متجاورين، مما يحصر أقصى خطأ قراءة عند الحافة في خطوة واحدة فقط (1 count)."
        },
        {
          "q": "In an incremental quadrature encoder, what is the phase shift between Channel A and Channel B, and how much resolution does 4X decoding provide?",
          "qAr": "ما فرق الطور بين القناة A والقناة B في الإنكودر التزايدي، وما فائدة فك التشفير 4X؟",
          "options": [
            "180° (½ cycle); 2× pulses",
            "90° (¼ cycle); 4 pulses per cycle (every rising & falling edge of A and B)",
            "45°; 8 pulses per cycle",
            "0°; same pulses"
          ],
          "correct": 1,
          "expEn": "Channels A and B are 90° (¼ cycle) out of phase. 4X decoding triggers on every positive and negative edge of both A and B, quadrupling effective resolution.",
          "expAr": "فرق الطور ربع دورة (90°)، وفك التشفير 4X يعدّ كل حافة صاعدة وهابطة في القناتين A و B معاً فيضاعف الدقة 4 مرات."
        },
        {
          "q": "What happens to an incremental encoder vs. an absolute encoder after a power outage on a robot arm?",
          "qAr": "ما الفرق بين الإنكودر التزايدي والمطلق عند انقطاع الكهرباء وعودتها لذراع روبوت؟",
          "options": [
            "Both retain exact position",
            "Absolute retains exact position; incremental loses position and must run a homing routine with limit switches",
            "Incremental retains position; absolute must be homed",
            "Both lose position permanently"
          ],
          "correct": 1,
          "expEn": "Absolute encoders immediately output the unique angle code on power-up; incremental encoders only count relative pulses and must return to a known home switch.",
          "expAr": "الإنكودر المطلق يعرف مكانه فوراً عند عودة الكهرباء، أما التزايدي فينسى موقعه ويحتاج يرجع لنقطة البداية (Homing) باستخدام Limit Switch."
        }
      ]
    },
    {
      "id": "lec6",
      "kind": "lecture",
      "badge": "Lecture 6 · Ch. 9 Part 2",
      "shortTitle": "Lec 6: Sensors II (Strain & Bridge)",
      "shortTitleAr": "م6: الحساسات 2 (الإنفعال وقنطرة ويتستون)",
      "title": "Lecture 6: Robot Sensors II — Strain Gages, Gage Factor, Wheatstone Bridge & Stress States (Rosettes)",
      "titleAr": "المحاضرة السادسة: حساسات الإجهاد والإنفعال (Strain Gages)، قنطرة ويتستون، تعويض الحرارة، والـ Rosettes",
      "summary": "Bonded metal foil strain gage construction & derivation (Poisson's ratio + piezoresistive effect), Gage Factor F, Wheatstone bridge (static balanced vs dynamic unbalanced), 3-wire lead & dummy-gage temperature compensation, uniaxial/biaxial pressure vessels, and 45° rectangular rosettes.",
      "summaryAr": "مقياس الإنفعال المعدني واشتقاق معادلة تغير المقاومة ومعامل القياس F، قنطرة ويتستون (المتزنة وغير المتزنة)، تعويض الأسلاك (3-Wire) وتعويض الحرارة بالـ Dummy Gage، وحساب الإجهادات أحادية وثنائية المحور ووردة الإنفعال 45°.",
      "sources": [
        "Lecture 6/PDF/Chapter 9 - Part 2.pdf (Alciatore & Histand pp. 391–402)",
        "Lecture 6/Record_/Lecture 6 Robotics.aac (38:35)"
      ],
      "tags": [
        "strain gage",
        "constantan",
        "polyimide",
        "Poisson",
        "piezoresistive",
        "gage factor",
        "Wheatstone bridge",
        "dummy gage",
        "3-wire",
        "pressure vessel",
        "rosette"
      ],
      "blocks": [
        {
          "title": "1. Electrical Resistance Strain Gage & Gage Factor (F)",
          "titleAr": "1. مقياس الإنفعال الكهربي (Strain Gage) ومعامل القياس F",
          "en": "A <strong>bonded metal foil strain gage</strong> consists of a thin metallic foil grid (usually <strong>constantan</strong>) deposited on a thin insulating <strong>polyimide</strong> backing (typical length 5–15 mm), adhesively bonded with epoxy/cyanoacrylate. Strain gages measure stress directly and <strong>force (load cells), pressure (diaphragms), and temperature</strong> indirectly.",
          "ar": "مقياس الإنفعال عبارة عن شريحة معدنية رقيقة جداً (غالباً من سبيكة Constantan) على قاعدة بلاستيكية عازلة (Polyimide) بتتلزق على الجسم المراد قياسه. لما الجسم يتشد أو ينضغط، طول السلك ومساحة مقطعه ومقاومته النوعية بتتغير، فبتتغير مقاومته الكهربية <code>ΔR</code>.",
          "formulas": [
            {
              "label": "Strain Gage Derivation & Gage Factor (Eqs. 9.2–9.13)",
              "html": "R = <span class=\"frac\"><span class=\"num\">ρ L</span><span class=\"den\">A</span></span> &nbsp;⇒&nbsp; <span class=\"frac\"><span class=\"num\">dR/R</span><span class=\"den\">ε<sub>axial</sub></span></span> = <b>1</b> (length) + <b>2ν</b> (area/Poisson) + <span class=\"frac\"><span class=\"num\">dρ/ρ</span><span class=\"den\">ε<sub>axial</sub></span></span> (piezoresistive) = <b>F</b><br><br><b>Gage Factor:</b> &nbsp; F = <span class=\"frac\"><span class=\"num\">ΔR / R</span><span class=\"den\">ε<sub>axial</sub></span></span> &nbsp;⟺&nbsp; <b>ΔR = R · F · ε</b><br>Typical metal foil values: <b>F ≈ 2.0</b> (80% geometry 1+2ν ≈ 1.6, 20% piezoresistive ≈ 0.4), &nbsp; <b>R ≈ 120 Ω</b>, &nbsp; transverse sensitivity ≈ 1%.",
              "ar": "<strong>مثال 9.1 من الكتاب:</strong> لو <code>R = 120 Ω</code> و <code>F = 2.0</code> والإنفعال <code>ε = 100 με = 10⁻⁴</code> ← تغير المقاومة <code>ΔR = 120 × 2.0 × 0.0001 = 0.024 Ω</code>! لاحظ إن التغير صغير جداً، عشان كده محتاجين <strong>قنطرة ويتستون</strong> نقيسه بيها بدقة!"
            }
          ]
        },
        {
          "title": "2. Wheatstone Bridge & Temperature / Leadwire Compensation",
          "titleAr": "2. قنطرة ويتستون (Wheatstone Bridge) وتعويض الحرارة والأسلاك",
          "en": "Because <code>ΔR</code> is tiny (milliohms), a <strong>Wheatstone bridge</strong> is far superior to a voltage divider: it zeroes easily, provides high sensitivity, and cancels temperature &amp; leadwire errors.",
          "ar": "قنطرة ويتستون أفضل بكتير من مجزئ الجهد العادي لأنها بتسمح بالتصفير الدقيق، وحساسيتها أعلى، والأهم إنها بتلغي أخطاء الحرارة ومقاومة الأسلاك الطويلة.",
          "diagram": {
            "svg": "<svg viewBox=\"0 0 700 190\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Wheatstone Bridge and Gray-to-Binary XOR\">\n  <style>\n    .t{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s{font:600 11px Inter,sans-serif;fill:#64748b}\n    .ln{stroke:currentColor;stroke-width:2;fill:none}\n    .acc{stroke:#2563eb;stroke-width:2;fill:rgba(37,99,235,.12)}\n    .teal{stroke:#0d9488;stroke-width:2;fill:rgba(13,148,136,.12)}\n  </style>\n  <!-- Wheatstone Bridge -->\n  <g transform=\"translate(20,10)\">\n    <text x=\"145\" y=\"14\" text-anchor=\"middle\" class=\"t\">Wheatstone Bridge (Quarter / Half Bridge)</text>\n    <polygon points=\"145,32 230,95 145,158 60,95\" class=\"ln\"/>\n    <circle cx=\"145\" cy=\"32\" r=\"4\" fill=\"#2563eb\"/><text x=\"155\" y=\"36\" class=\"s\">+Vex</text>\n    <circle cx=\"145\" cy=\"158\" r=\"4\" fill=\"#2563eb\"/><text x=\"155\" y=\"164\" class=\"s\">GND</text>\n    <circle cx=\"60\" cy=\"95\" r=\"4\" fill=\"#0d9488\"/><text x=\"42\" y=\"99\" class=\"t\">A</text>\n    <circle cx=\"230\" cy=\"95\" r=\"4\" fill=\"#0d9488\"/><text x=\"242\" y=\"99\" class=\"t\">B</text>\n    <line x1=\"64\" y1=\"95\" x2=\"226\" y2=\"95\" stroke=\"#0d9488\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/>\n    <rect x=\"116\" y=\"82\" width=\"58\" height=\"26\" rx=\"6\" class=\"teal\"/>\n    <text x=\"145\" y=\"99\" text-anchor=\"middle\" class=\"t\">V_out</text>\n    <text x=\"86\" y=\"57\" class=\"t\" style=\"fill:#2563eb\">R1 (Active)</text>\n    <text x=\"195\" y=\"57\" class=\"t\">R2</text>\n    <text x=\"72\" y=\"142\" class=\"t\" style=\"fill:#0d9488\">R4 (Dummy/Pot)</text>\n    <text x=\"198\" y=\"142\" class=\"t\">R3</text>\n  </g>\n  <!-- Servo PWM Waveform -->\n  <g transform=\"translate(355,10)\">\n    <text x=\"165\" y=\"14\" text-anchor=\"middle\" class=\"t\">50 Hz Servo PWM Signal (T = 20 ms)</text>\n    <line x1=\"20\" y1=\"65\" x2=\"315\" y2=\"65\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n    <path d=\"M20,65 L40,65 L40,32 L72,32 L72,65 L260,65 L260,32 L292,32 L292,65 L315,65\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\"/>\n    <text x=\"56\" y=\"27\" text-anchor=\"middle\" class=\"s\" style=\"fill:#2563eb\">1.0 ms → 0° (5%)</text>\n    <line x1=\"20\" y1=\"115\" x2=\"315\" y2=\"115\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n    <path d=\"M20,115 L40,115 L40,82 L88,82 L88,115 L260,115 L260,82 L308,82 L308,115 L315,115\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"2.4\"/>\n    <text x=\"70\" y=\"77\" text-anchor=\"middle\" class=\"s\" style=\"fill:#0d9488\">1.5 ms → 90° (7.5%)</text>\n    <line x1=\"20\" y1=\"165\" x2=\"315\" y2=\"165\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n    <path d=\"M20,165 L40,165 L40,132 L104,132 L104,165 L260,165 L260,132 L315,132\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.4\"/>\n    <text x=\"76\" y=\"127\" text-anchor=\"middle\" class=\"s\" style=\"fill:#d97706\">2.0 ms → 180° (10%)</text>\n    <text x=\"168\" y=\"180\" text-anchor=\"middle\" class=\"s\">Period T = 20 ms (Frequency f = 50 Hz)</text>\n  </g>\n</svg>",
            "caption": "Left: Wheatstone bridge (R1 active gage, R4 pot or temperature-compensating dummy gage). Right: 50 Hz Servo PWM reference (used in Lab 8)."
          },
          "formulas": [
            {
              "label": "Static Balanced vs. Dynamic Unbalanced Wheatstone Bridge (Eqs. 9.17–9.22)",
              "html": "<b>Static Balance (V<sub>out</sub> = 0):</b> &nbsp; <span class=\"frac\"><span class=\"num\">R<sub>1</sub></span><span class=\"den\">R<sub>4</sub></span></span> = <span class=\"frac\"><span class=\"num\">R<sub>2</sub></span><span class=\"den\">R<sub>3</sub></span></span> &nbsp;⇒&nbsp; R<sub>1</sub> = <span class=\"frac\"><span class=\"num\">R<sub>4</sub> R<sub>2</sub></span><span class=\"den\">R<sub>3</sub></span></span> &nbsp;(independent of V<sub>ex</sub>!)<br><br><b>Dynamic Unbalanced Mode:</b> &nbsp; V<sub>out</sub> = V<sub>ex</sub> (<span class=\"frac\"><span class=\"num\">R<sub>1</sub></span><span class=\"den\">R<sub>1</sub> + R<sub>4</sub></span></span> − <span class=\"frac\"><span class=\"num\">R<sub>2</sub></span><span class=\"den\">R<sub>2</sub> + R<sub>3</sub></span></span>) &nbsp;&nbsp;|&nbsp;&nbsp; <span class=\"frac\"><span class=\"num\">ΔV<sub>out</sub></span><span class=\"den\">V<sub>ex</sub></span></span> = <span class=\"frac\"><span class=\"num\">R<sub>1</sub> + ΔR<sub>1</sub></span><span class=\"den\">R<sub>1</sub> + ΔR<sub>1</sub> + R<sub>4</sub></span></span> − <span class=\"frac\"><span class=\"num\">R<sub>2</sub></span><span class=\"den\">R<sub>2</sub> + R<sub>3</sub></span></span>",
              "ar": "في الوضع الساكن المتزن (Balance) القيمة لا تعتمد على جهد التغذية <code>V<sub>ex</sub></code>. أما في الوضع الديناميكي غير المتزن بنقيس الجهد <code>ΔV<sub>out</sub></code> بعد تكبيره بمكبر تفاضلي عالي المعاوقة. ملحوظة: لو زوّدنا <code>V<sub>ex</sub></code> زيادة عن اللزوم بيحصل تسخين ذاتي (Self-heating <code>I²R</code>) يبوّظ القراءة!"
            }
          ],
          "points": [
            {
              "head": "3-Wire Lead Compensation (Quarter Bridge) & Dummy Gage (Half Bridge)",
              "en": "• <strong>3-Wire Quarter Bridge:</strong> Moves one leadwire resistance <code>R'</code> into leg <code>R<sub>1</sub></code> and an identical <code>R'</code> into adjacent leg <code>R<sub>4</sub></code> so thermal leadwire changes cancel out (3rd wire goes to high-Z voltmeter).<br>• <strong>Dummy Gage Temperature Compensation (Half Bridge):</strong> Mount an identical unloaded <strong>dummy gage</strong> on an unstressed piece of the same material at the same temperature and wire it in the <strong>adjacent leg (R<sub>4</sub>)</strong> → thermal drift cancels out completely!",
              "ar": "• <strong>توصيل الـ 3 أسلاك (3-Wire):</strong> بيحط سلك في فرع <code>R<sub>1</sub></code> وسلك مماثل في الفرع المجاور <code>R<sub>4</sub></code> فيلغوا تأثير تغير حرارة الأسلاك.<br>• <strong>الـ Dummy Gage (Half-Bridge):</strong> بنلزق حساس تاني مطابق على قطعة غير محمّلة من نفس المادة وفي نفس الحرارة ونوصله في الفرع المجاور <code>R<sub>4</sub></code>، فأي تغير حراري يحصل في الاتنين زي بعض ويلغي نفسه ويفضل الإنفعال الميكانيكي فقط!"
            }
          ]
        },
        {
          "title": "3. Measuring Stress States: Uniaxial, Biaxial (Pressure Vessel) & 45° Rosette",
          "titleAr": "3. قياس حالات الإجهاد المختلفة: أحادي، ثنائي (أوعية الضغط)، ووردة الإنفعال 45°",
          "en": "Depending on whether the stress direction is known or unknown, we use 1, 2, or 3 strain gages:",
          "ar": "عدد المقاييس المطلوبة بيعتمد على معرفتك باتجاهات الإجهاد الرئيسية (Principal Axes):",
          "formulas": [
            {
              "label": "1) Uniaxial (1 Gage) & 2) Biaxial / Thin-Walled Pressure Vessel (2 Gages, t/r < 1/10)",
              "html": "<b>Uniaxial:</b> σ<sub>x</sub> = E ε<sub>x</sub> ,&nbsp; Force P = A E ε<sub>x</sub><br><b>Biaxial (2 orthogonal gages):</b> σ<sub>x</sub> = <span class=\"frac\"><span class=\"num\">E</span><span class=\"den\">1 − ν²</span></span>(ε<sub>x</sub> + ν ε<sub>y</sub>) ,&nbsp; σ<sub>y</sub> = <span class=\"frac\"><span class=\"num\">E</span><span class=\"den\">1 − ν²</span></span>(ε<sub>y</sub> + ν ε<sub>x</sub>)<br><b>Cylindrical Pressure Vessel:</b> σ<sub>hoop</sub> = <span class=\"frac\"><span class=\"num\">p r</span><span class=\"den\">t</span></span> ,&nbsp; σ<sub>axial</sub> = <span class=\"frac\"><span class=\"num\">p r</span><span class=\"den\">2 t</span></span> &nbsp;⇒&nbsp; p = <span class=\"frac\"><span class=\"num\">t E</span><span class=\"den\">r(1 − ν²)</span></span>(ε<sub>x</sub> + ν ε<sub>y</sub>)",
              "ar": "في أوعية الضغط الأسطوانية رقيقة الجدران (<code>t/r &lt; 1/10</code>)، الإجهاد المحيطي (Hoop) ضعف الإجهاد الطولي (Axial)، وبقياس <code>ε<sub>x</sub></code> و <code>ε<sub>y</sub></code> نقدر نحسب الضغط الداخلي <code>p</code> بدقة."
            },
            {
              "label": "3) Rectangular 45° Strain Gage Rosette (3 Gages, Unknown Principal Axes — Eqs. 9.34–9.36)",
              "html": "σ<sub>max,min</sub> = <span class=\"frac\"><span class=\"num\">E</span><span class=\"den\">2</span></span> [ <span class=\"frac\"><span class=\"num\">ε<sub>a</sub> + ε<sub>c</sub></span><span class=\"den\">1 − ν</span></span> ± <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">1 + ν</span></span> √(2(ε<sub>a</sub> − ε<sub>b</sub>)² + 2(ε<sub>b</sub> − ε<sub>c</sub>)²) ]<br>τ<sub>max</sub> = <span class=\"frac\"><span class=\"num\">E</span><span class=\"den\">2(1 + ν)</span></span> √(2(ε<sub>a</sub> − ε<sub>b</sub>)² + 2(ε<sub>b</sub> − ε<sub>c</sub>)²) &nbsp;&nbsp;|&nbsp;&nbsp; tan(2θ<sub>p</sub>) = <span class=\"frac\"><span class=\"num\">2ε<sub>b</sub> − ε<sub>a</sub> − ε<sub>c</sub></span><span class=\"den\">ε<sub>a</sub> − ε<sub>c</sub></span></span>",
              "ar": "لو اتجاهات الإجهاد الرئيسية غير معروفة، لازم نستخدم <strong>3 مقاييس</strong> مع بعض على شكل وردة بزاوية 45° (Rectangular Rosette) عشان نحسب أقصى وأقل إجهاد رئيسي وأقصى إجهاد قص والزاوية <code>θ<sub>p</sub></code>."
            }
          ]
        },
        {
          "isRecordingNotes": true,
          "title": "4. 🎙️ Doctor's Recording Notes, Major Scope Cut & Master Checklist (Lec 6 Audio · 38:35)",
          "titleAr": "4. 🎙️ ملاحظات الدكتور وتحديد المحذوفات وخلاصة الامتحان (38:35)",
          "en": "Critical exam scope clarification (which Ch. 9 Part 2 equations are NOT for derivation!), doctor's 3.5-minute end-of-lecture master checklist, physical-vs-schematic trap, and Final Exam confirmations from the full 38:35 Lecture 6 recording.",
          "ar": "توضيح حاسم لحدود الامتحان (المعادلات غير المطلوبة للاستنتاج)، الخلاصة الشاملة التي راجعها الدكتور في آخر المحاضرة، فخ الفرق بين الرسم الكهربي والتركيب الفيزيائي، وتأكيد دخول السكاشن في الفاينال (ريكورد 38:35).",
          "points": [
            {
              "head": "📏 Zigzag Grid = 1 Bridge Arm & Amplification Intuition [03:50–07:45, 10:50]",
              "en": "Students wondered how the zigzag connects to the Wheatstone bridge — the entire zigzag foil is simply <strong>ONE resistor</strong> (1 of the 4 arms). Folding it into <code>N</code> lines amplifies micrometer elongation by <code>N×</code> (e.g., 6 lines = 6×; 10 lines on slide Fig. 9.19 = 10×). Boiler/pressure-vessel wall expansion was used as the practical example [11:14].",
              "ar": "الـ Zigzag بالكامل يمثل <strong>مقاومة واحدة فقط</strong> (ذراع واحد من قنطرة ويتستون). ثني السلك <code>N</code> مرة يكبّر الاستطالة الميكرومترية <code>N</code> ضعف (6 خطوط = 6×، 10 خطوط = 10×). ومثال تطبيقي: قياس تمدد جدار الغلاية البخارية لمنع انفجارها."
            },
            {
              "head": "🧭 Active vs. Passive Direction & Live Rosette Exercise [05:18, 30:04–31:27]",
              "en": "<strong>Active direction:</strong> parallel to grid lines (feels elongation). <strong>Passive direction:</strong> perpendicular (zero response if bonded 90° off!). Be ready to <strong>look at a 3-gage rosette image and identify each gage's active direction</strong> — the doctor quizzed students live on this at <code>30:59–31:27</code>!",
              "ar": "<strong>الاتجاه الفعال (Active):</strong> موازٍ لخطوط الـ Zigzag، و<strong>الاتجاه غير الفعال (Passive):</strong> عمودي عليها (لو لزقته غلط بزاوية 90° هيعطي صفر!). تدرب على <strong>تحديد الاتجاه الفعال لكل مقياس في صورة Rosette</strong> — الدكتور اختبر الطلبة عليها مباشرة في المحاضرة!"
            },
            {
              "head": "⚖️ Role of Variable Resistor (R₄) & 3-Wire Thermal Compensation [12:53–20:19]",
              "en": "The variable resistor in the bridge is strictly for <strong>initial zeroing/calibration</strong> (<code>V<sub>AB</sub> = 0</code> at zero load, absorbing baseline wire resistance). For remote gages, 2 wires put both leads in 1 branch (temperature drift causes false readings) ⇒ <strong>3-wire layout</strong> puts one lead in each of 2 adjacent arms so thermal drift cancels in the ratio.",
              "ar": "المقاومة المتغيرة وظيفتها فقط <strong>ضبط وضع الصفر (Zeroing/Balance)</strong> قبل التحميل. ولمنع القراءة الكاذبة من سخونة الأسلاك الطويلة: نستخدم <strong>توصيلة 3 أسلاك</strong> لتوزيع الأسلاك على فرعين متجاورين فيُلغي تأثير الحرارة نفسه في النسبة."
            },
            {
              "head": "⚠️ BIG MISTAKE: Circuit Schematic vs. Physical 90° Mounting of Dummy Gage [19:41–29:03]",
              "en": "To cancel thermal drift inside the gage itself, connect 2 identical gages in 2 adjacent arms at the same temperature. Doctor warned strongly [27:56]: <strong>do NOT confuse the circuit diagram (where Active and Dummy symbols look identical) with physical mounting!</strong> Physically on the part, the Active gage aligns parallel to strain while the Dummy/Passive gage is rotated <strong>90° (perpendicular)</strong> (or mounted on an unloaded reference piece per textbook) so it feels temperature ONLY.",
              "ar": "<strong>خطأ شائع حذر منه الدكتور بشدة [27:56]:</strong> لا تخلط بين رسمة الدائرة الكهربية (حيث يظهر الرمزان متشابهين) وبين <strong>التركيب الفيزيائي</strong>! فيزيائياً في نفس المكان والحرارة، يوضع الـ Active موازياً للاستطالة والـ Dummy/Passive <strong>عمودياً بزاوية 90°</strong> (أو على قطعة غير محمّلة حسب الكتاب) في فرع مجاور ليحس بالحرارة فقط فتُلغى الحرارة وتبقى الاستطالة فقط."
            },
            {
              "head": "📌 End-of-Sensors Declaration & Final Exam Includes Sections [35:47–38:38]",
              "en": "At <code>35:47</code> doctor declared: <strong>«بكده أنهينا جزء الـ Sensors»</strong> (no accelerometers, piezo, Hall-effect, or vision covered in lectures). At <code>37:26–37:58</code> he explicitly warned: <strong>Sections &amp; Labs carry major weight and ARE included in the Final Exam!</strong><br><em>🆕 Note for ITR (`new` folder) Track:</em> Dr. Emad's syllabus continues Sensors beyond Strain Gages (Capacitive, Proximity, IR, Ultrasonic, LiDAR, IMU, GPS/IPS &amp; Cameras) — all fully covered in <strong>Backup Module 2 (ITR — Optional)</strong>!",
              "ar": "في الدقيقة <code>35:47</code> أعلن الدكتور: <strong>«بكده أنهينا جزء الـ Sensors»</strong> (انتهى عند الـ Strain Gages فقط). وفي <code>37:26</code> أكد بوضوح: <strong>امتحان الفاينال يتضمن السكاشن والمعامل زي ما حصل في الميدتيرم!</strong><br><em>🆕 تنبيه لمنهج ITR (مجلد New):</em> د. عماد يكمل الحساسات بعد الـ Strain Gages (السعوية والقرب والمسافة والـ IMU وGPS والكاميرات) — ومشروحة بالكامل في <strong>الوحدة الاحتياطية 2 (ITR — اختياري)</strong>!"
            }
          ],
          "callout": {
            "type": "exam",
            "title": "🚨 HUGE EXAM SCOPE CLARIFICATION [12:41, 31:31–31:58]: Derivations Are Read-Only!",
            "en": "When asked directly whether Ch. 9 Part 2's equations are required, the doctor answered: <strong>«المعادلات اللي موجودة في الجزء ده من الكتاب معاكم، اقروها لكن مش للاستنتاج، يعني للعلم مش أكتر — يهمني تفهم فكرة السنسور وتستخدمه صح.»</strong><br>• <strong>NOT for derivation:</strong> Gage factor derivation (Eqs. 9.3–9.13), dynamic unbalanced bridge (Eqs. 9.19–9.23), and solid-mechanics Hooke's law / pressure-vessel / rosette stress formulas (Eqs. 9.24–9.36).<br>• <strong>ONLY 2 formulas emphasized:</strong> <code>R = ρ L/A</code> and Wheatstone balance <code>R<sub>1</sub>/R<sub>2</sub> = R<sub>3</sub>/R<sub>4</sub> ⇒ V<sub>AB</sub> = 0</code>.",
            "ar": "<strong>بشارة وتوضيح حاسم من الدكتور عن المعادلات:</strong> سأله طالب مباشرة عن معادلات الجزء ده، فأجاب: <strong>«اقروها لكن مش للاستنتاج — للعلم مش أكتر! يهمني تفهم فكرة السنسور وتعرف تستخدمه صح.»</strong><br>• <strong>للعلم فقط (ليست للاستنتاج):</strong> استنتاج Gage Factor ومعادلات الجهد غير المتزن وقوانين الإجهاد والـ Rosette المعقدة (Eqs. 9.3–9.36).<br>• <strong>المعادلتان الأساسيتان فقط:</strong> <code>R = ρ L/A</code> وشرط اتزان قنطرة ويتستون <code>R<sub>1</sub>/R<sub>2</sub> = R<sub>3</sub>/R<sub>4</sub> ⇒ V<sub>AB</sub> = 0</code>."
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "22:21",
          "title": "⭐ Chapter 9 Part 2 Robotics (22:21) — Unimate Community · جامعة المنوفية",
          "url": "https://www.youtube.com/watch?v=EEkgMYkzD4U&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
          "note": "شرح عربي سريع ومركّز لمقاييس الانفعال Strain Gages وقنطرة ويتستون وتعويض الحرارة في 22 دقيقة فقط!"
        },
        {
          "lang": "AR",
          "title": "شرح Strain Gauge وقنطرة ويتستون (Wheatstone Bridge) ببساطة — Automation Work Time",
          "url": "https://www.youtube.com/watch?v=tEXn9zA1NhY",
          "note": "شرح عربي عملي ممتع يربط مقياس الانفعال بقنطرة ويتستون."
        },
        {
          "lang": "AR",
          "title": "شرح Wheatstone Bridge بالتفصيل — م. أحمد بسيوني",
          "url": "https://www.youtube.com/watch?v=YMaAUs4ZQmg",
          "note": "سكشن عربي يوضح شرط اتزان قنطرة ويتستون وطريقة الحساب السريعة."
        },
        {
          "lang": "EN",
          "title": "Strain Gauges with Quarter-Wheatstone Bridge — engrSMART",
          "url": "https://www.youtube.com/watch?v=cecXs_ex_dA",
          "note": "Focused lab walkthrough of a single active gage in a Wheatstone bridge."
        },
        {
          "lang": "EN",
          "title": "Strain Gauges with Half- & Full-Wheatstone Bridge — engrSMART",
          "url": "https://www.youtube.com/watch?v=ViRI8ThFvmw",
          "note": "Active + Dummy half-bridge configuration & thermal drift cancellation."
        },
        {
          "lang": "EN",
          "title": "Temperature Compensation of Strain Gage Sensors — VishayIntertech",
          "url": "https://www.youtube.com/watch?v=L2tw5_gellA",
          "note": "Short visual demonstration of thermal compensation with adjacent dummy gages."
        }
      ],
      "quiz": [
        {
          "q": "A bonded metal foil strain gage has R = 120 Ω and Gage Factor F = 2.0. What is ΔR when subjected to a strain of 100 με (10⁻⁴)?",
          "qAr": "مقياس إنفعال مقاومته 120 أوم ومعامل القياس F = 2.0، كم يكون التغير ΔR عند إنفعال 100 ميكروسترين؟",
          "options": [
            "0.24 Ω",
            "0.024 Ω",
            "2.4 Ω",
            "0.0024 Ω"
          ],
          "correct": 1,
          "expEn": "ΔR = R · F · ε = 120 × 2.0 × (100 × 10⁻⁶) = 0.024 Ω (Textbook Example 9.1).",
          "expAr": "بالتعويض المباشر: ΔR = 120 × 2.0 × 0.0001 = 0.024 أوم (مثال 9.1 في الكتاب)."
        },
        {
          "q": "In the Gage Factor equation F = 1 + 2ν + (dρ/ρ)/ε, for a typical metal (F = 2.0, ν = 0.3), what fraction comes from geometry vs. the piezoresistive effect?",
          "qAr": "لمعدن عادي (F = 2.0, ν = 0.3)، ما هي نسبة تأثير تغير الأبعاد الهندسية مقابل التأثير البيزومقاومي؟",
          "options": [
            "50% geometry, 50% piezoresistive",
            "80% geometry (1.6), 20% piezoresistive (0.4)",
            "20% geometry, 80% piezoresistive",
            "100% geometry, 0% piezoresistive"
          ],
          "correct": 1,
          "expEn": "1 + 2(0.3) = 1.6 out of 2.0 = 80% geometric change; remaining 0.4 out of 2.0 = 20% piezoresistive effect (Class Discussion Item 9.8).",
          "expAr": "الجزء الهندسي 1 + 2(0.3) = 1.6 يمثل 80% من F، والجزء البيزومقاومي المتبقي 0.4 يمثل 20%."
        },
        {
          "q": "How is a dummy strain gage wired in a Wheatstone bridge to cancel temperature errors?",
          "qAr": "أين يُوصل مقياس الإنفعال الوهمي (Dummy Gage) في قنطرة ويتستون لإلغاء أخطاء الحرارة؟",
          "options": [
            "In series with the excitation voltage",
            "In an adjacent bridge leg, bonded to an unloaded sample of the same material at the same temperature",
            "In the opposite diagonal leg on a heated block",
            "Replaced by a capacitor"
          ],
          "correct": 1,
          "expEn": "Placing an unloaded identical dummy gage in the adjacent leg (e.g., R4 next to active R1) ensures equal thermal ΔR shifts in both legs cancel out in V_out.",
          "expAr": "يُلصق على عينة غير محمّلة من نفس المادة في نفس الحرارة ويُوصل في الفرع المجاور (R4) حتى تتلاشى التغيرات الحرارية المتساوية."
        },
        {
          "q": "Why should the excitation voltage V_ex of a strain-gage Wheatstone bridge NOT be made arbitrarily high?",
          "qAr": "لماذا لا يجب رفع جهد التغذية V_ex لقنطرة ويتستون بشكل مبالغ فيه؟",
          "options": [
            "It lowers the output voltage",
            "It causes I²R self-heating of the strain gage, introducing thermal drift or damage",
            "It changes Poisson's ratio",
            "It turns the bridge into AC"
          ],
          "correct": 1,
          "expEn": "Excessive V_ex increases current through the small foil gage, causing I²R self-heating error (Class Discussion Item 9.9).",
          "expAr": "رفع الجهد زيادة يسبب تسخين ذاتي (I²R) للشريحة الدقيقة مما يؤدي لانحراف القراءة أو تلف الحساس."
        },
        {
          "q": "How many strain gages (and at what angles) are in a standard rectangular strain gage rosette used when principal stress axes are UNKNOWN?",
          "qAr": "كم عدد مقاييس الإنفعال في الـ Rectangular Rosette المستخدمة عند عدم معرفة اتجاهات الإجهاد الرئيسية؟",
          "options": [
            "1 gage at 0°",
            "2 gages at 90°",
            "3 gages spaced 45° apart (0°, 45°, 90°)",
            "4 gages at 30°"
          ],
          "correct": 2,
          "expEn": "A general planar stress state with unknown principal axes requires 3 strain measurements (ε_a, ε_b, ε_c), typically in a 45° rectangular rosette.",
          "expAr": "تتطلب 3 مقاييس بزاوية 45° بين كل مقياس وآخر (0° و 45° و 90°) لتحديد الإجهادات الرئيسية وزاويتها."
        },
        {
          "q": "In a thin-walled cylindrical pressure vessel (t/r < 1/10), how does hoop stress σ_x compare to axial stress σ_y?",
          "qAr": "في وعاء ضغط أسطواني رقيق الجدار، ما العلاقة بين الإجهاد المحيطي (Hoop) والإجهاد الطولي (Axial)؟",
          "options": [
            "σ_x = σ_y",
            "σ_x = 2 σ_y (pr/t vs pr/2t)",
            "σ_x = 0.5 σ_y",
            "σ_x = 4 σ_y"
          ],
          "correct": 1,
          "expEn": "Hoop stress σ_x = pr/t is exactly twice the axial stress σ_y = pr/(2t) (Eq. 9.31).",
          "expAr": "الإجهاد المحيطي (pr/t) يساوي ضعف الإجهاد الطولي (pr/2t)."
        }
      ]
    },
    {
      "id": "lec7",
      "kind": "lecture",
      "badge": "Lecture 7 · Ch. 2 (L05)",
      "shortTitle": "Lec 7: D-H Representation",
      "shortTitleAr": "م7: تمثيل دينافيت-هارتنبرج (D-H)",
      "title": "Lecture 7: Denavit–Hartenberg (D-H) Representation, 4 Steps, Parameters & General Matrix",
      "titleAr": "المحاضرة السابعة: طريقة دينافيت-هارتنبرج (D-H) — الخطوات الأربع، المعاملات الأربع، ومصفوفة التحويل العامة",
      "summary": "The universal Denavit–Hartenberg modeling method: 4 frame-assignment steps, 4 line-pair cases for X-axes, exact definitions of (θ, d, a, α), general matrix A_{n+1}, 8 golden rules, and 2R / 3R / 6R worked examples.",
      "summaryAr": "الطريقة القياسية لنمذجة أي روبوت (D-H): الخطوات الأربع لتوزيع المحاور، حالات الخطوط الأربعة في الفراغ لتحديد محور X، تعريف المعاملات (θ, d, a, α)، مصفوفة A_{n+1}، القواعد الثمانية المهمة، وأمثلة محلولة.",
      "sources": [
        "Lecture 7/PDF/FEE-Robotics-2021-L05.pdf",
        "Lecture 7/Record_/Lecture 7 Robotics D-H.aac (1:14:23)",
        "Robotics Book-TYK-2022-Chap1-2.pdf (Sec 2.12)",
        "ch.2(روبوتات صناعيه1).pdf (pp. 8–11)"
      ],
      "tags": [
        "D-H",
        "Denavit-Hartenberg",
        "common normal",
        "theta",
        "d",
        "a",
        "alpha",
        "A matrix",
        "skew",
        "intersecting",
        "parallel",
        "forward kinematics"
      ],
      "blocks": [
        {
          "title": "1. Why D-H? & The 4 Frame-Assignment Steps (🔥 Guaranteed Exam Question!)",
          "titleAr": "1. لماذا نستخدم طريقة D-H؟ والخطوات الأربع الأساسية (🔥 سؤال مضمون في الامتحان!)",
          "en": "Special forms (Cartesian, Cylindrical, Spherical) fail whenever a robot has link offsets, joint twists, or articulated chains. The <strong>Denavit–Hartenberg (D-H)</strong> convention systematically models <em>any</em> serial manipulator in <strong>4 steps</strong> (notice you NEVER even need to draw the Y-axis!):",
          "ar": "طريقة <strong>D-H</strong> هي الطريقة العالمية الموحدة اللي بتشتغل مع أي روبوت مهما كان معقد (SCARA, PUMA, Articulated). السؤال ده جه في <strong>ميدتيرم 2022، فاينل 2022، فاينل 2023، وفاينل 2025</strong>! اتبع الـ 4 خطوات دول بالترتيب:",
          "points": [
            {
              "head": "Step 1: Number the Joints",
              "en": "Number joints sequentially from the base (<code>0</code> or <code>1</code>) up to the Hand (<code>H</code> or <code>n</code>). In Dr. Tarek's convention, frame <code>0</code> sits at Joint 1 (base), frame <code>1</code> at Joint 2, ..., frame <code>H</code> at the Hand.",
              "ar": "<strong>الخطوة 1:</strong> رقّم المفاصل بالترتيب من القاعدة (<code>0</code>) لحد اليد (<code>H</code>)."
            },
            {
              "head": "Step 2: Assign Z-Axis for Each Joint",
              "en": "• <strong>Revolute (R) joint:</strong> <code>Z</code> lies along the <strong>axis of rotation</strong>.<br>• <strong>Prismatic (P) joint:</strong> <code>Z</code> lies along the <strong>direction of linear motion</strong>.<br>• <strong>Hand <code>Z<sub>H</sub></code>:</strong> Arbitrary → choose it parallel/collinear with the previous Z-axis.",
              "ar": "<strong>الخطوة 2 (تحديد محاور Z):</strong> للمفصل الدوراني ← مع محور الدوران؛ للمفصل الخطي ← مع اتجاه الحركة الخطية؛ ولليد <code>Z<sub>H</sub></code> ← خده موازي لآخر Z قبله عشان تبسط الجدول."
            },
            {
              "head": "Step 3: Determine X-Axis (4 Line-Pair Cases in 3D Space)",
              "en": "<code>X<sub>n</sub></code> must be the <strong>common normal</strong> (perpendicular) to BOTH <code>Z<sub>n−1</sub></code> and <code>Z<sub>n</sub></code>, pointing from <code>Z<sub>n−1</sub></code> toward <code>Z<sub>n</sub></code>:<br>• <strong>Case 1 — Skew lines:</strong> Unique shortest perpendicular line between them.<br>• <strong>Case 2 — Intersecting lines:</strong> Put <code>X<sub>n</sub></code> at their intersection, perpendicular to their plane (<code>Z<sub>n−1</sub> × Z<sub>n</sub></code>) → here <code>a = 0</code>!<br>• <strong>Case 3 — Parallel lines:</strong> Infinitely many common normals → choose one passing through the previous X-axis / along the physical link.<br>• <strong>Case 4 — Coincident lines:</strong> Infinitely many normals → choose parallel to previous X.<br>• <strong>Base <code>X<sub>0</sub></code>:</strong> Arbitrary ⊥ <code>Z<sub>0</sub></code> → choose parallel to Universe <code>X<sub>u</sub></code>.",
              "ar": "<strong>الخطوة 3 (تحديد محاور X):</strong> كل <code>X<sub>n</sub></code> لازم يكون <strong>العمودي المشترك (Common Normal)</strong> على <code>Z<sub>n−1</sub></code> و <code>Z<sub>n</sub></code> معاً!<br>• لو المحورين <strong>متخالفين (Skew)</strong>: العمودي المشترك وحيد (أقصر مسافة بينهم).<br>• لو <strong>متقاطعين (Intersecting)</strong>: نرسم X عند نقطة التقاطع عمودي على مستواهم، وهنا <code>a = 0</code>.<br>• لو <strong>متوازيين أو منطبقين</strong>: يوجد عدد لا نهائي، فنختاره موازي لـ X السابق أو مع جسم الذراع.<br>• و<code>X<sub>0</sub></code> نختاره موازي لـ <code>X<sub>u</sub></code>."
            },
            {
              "head": "Step 4: Fill the 4 D-H Parameters Table (n → n+1)",
              "en": "To move Frame <code>n</code> onto Frame <code>n+1</code> (in EXACT order <code>θ → d → a → α</code>):<br>1. <strong><code>θ</code> (Joint Angle):</strong> Rotate about <code>Z<sub>n</sub></code> so <code>X<sub>n</sub> ∥ X<sub>n+1</sub></code> (<em>variable for R joint</em>).<br>2. <strong><code>d</code> (Link Offset):</strong> Translate along <code>Z<sub>n</sub></code> so <code>X<sub>n</sub></code> coincides with <code>X<sub>n+1</sub></code> (<em>variable for P joint</em>).<br>3. <strong><code>a</code> (Link Length):</strong> Translate along <code>X<sub>n+1</sub></code> so origin <code>O<sub>n</sub></code> coincides with <code>O<sub>n+1</sub></code>.<br>4. <strong><code>α</code> (Link Twist):</strong> Rotate about <code>X<sub>n+1</sub></code> so <code>Z<sub>n</sub></code> coincides with <code>Z<sub>n+1</sub></code>.",
              "ar": "<strong>الخطوة 4 (ملء جدول D-H من الفريم n للفريم n+1 بالترتيب):</strong><br>1. <strong><code>θ</code></strong>: زاوية الدوران حول <code>Z<sub>n</sub></code> لتوازي <code>X<sub>n</sub></code> مع <code>X<sub>n+1</sub></code> (متغيرة لو المفصل دوراني R).<br>2. <strong><code>d</code></strong>: المسافة على محور <code>Z<sub>n</sub></code> لانطباق خط <code>X<sub>n</sub></code> على <code>X<sub>n+1</sub></code> (متغيرة لو المفصل خطي P).<br>3. <strong><code>a</code></strong>: المسافة على محور <code>X<sub>n+1</sub></code> لانطباق نقطة الأصل <code>O<sub>n</sub></code> على <code>O<sub>n+1</sub></code>.<br>4. <strong><code>α</code></strong>: زاوية الدوران حول <code>X<sub>n+1</sub></code> لانطباق <code>Z<sub>n</sub></code> على <code>Z<sub>n+1</sub></code> (استخدم قاعدة اليد اليمنى لتحديد الإشارة + أو −!)."
            }
          ]
        },
        {
          "title": "2. General D-H Transformation Matrix A_{n+1}",
          "titleAr": "2. مصفوفة التحويل العامة لـ D-H",
          "en": "Because all four sub-moves are about current local axes, we <strong>post-multiply</strong> them in order <code>θ → d → a → α</code>:",
          "ar": "لأن الحركات الأربع كلها بالنسبة للمحاور المحلية الحالية، بنضربها من اليمين بالترتيب <code>θ → d → a → α</code> فبتطلع المصفوفة الشهيرة (لازم تحفظها صم!):",
          "formulas": [
            {
              "label": "Standard D-H Matrix A_{n+1} & Total Forward Kinematics",
              "html": "A<sub>n+1</sub> = Rot(z, θ) · Trans(0, 0, d) · Trans(a, 0, 0) · Rot(x, α) = <table class=\"mat\"><tbody><tr><td>Cθ</td><td>−Sθ Cα</td><td>Sθ Sα</td><td>a Cθ</td></tr><tr><td>Sθ</td><td>Cθ Cα</td><td>−Cθ Sα</td><td>a Sθ</td></tr><tr><td>0</td><td>Sα</td><td>Cα</td><td>d</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br><br><b>Total Robot Matrix:</b> &nbsp; <sup>R</sup>T<sub>H</sub> = A<sub>1</sub> · A<sub>2</sub> · ... · A<sub>n</sub> &nbsp;&nbsp;|&nbsp;&nbsp; <sup>U</sup>T<sub>H</sub> = <sup>U</sup>T<sub>0</sub> · <sup>0</sup>T<sub>H</sub>",
              "ar": "أول ما تملأ جدول D-H، عوض بصفوف الجدول في المصفوفة دي تحصل على <code>A<sub>1</sub>, A<sub>2</sub>, ...</code> ثم اضربهم بالترتيب تحصل على <code><sup>0</sup>T<sub>H</sub></code>."
            }
          ]
        },
        {
          "title": "3. Lecture Worked Examples & The 8 Critical D-H Rules",
          "titleAr": "3. أمثلة المحاضرة والقواعد الثمانية الذهبية للتحقق من حلك",
          "en": "Always check your D-H table against these classic rules from Book pp. 75–76:",
          "ar": "قبل ما تسلم ورقة الامتحان، راجع جدول D-H بتاعك على القواعد الذهبية دي:",
          "table": {
            "headers": [
              "Robot Example",
              "Row",
              "θ",
              "d",
              "a",
              "α"
            ],
            "rows": [
              [
                "<strong>Ex 1:</strong> 2-DOF Planar 2R (a₁, a₂)",
                "0 → 1",
                "θ₁ (var)",
                "0",
                "a₁",
                "0°"
              ],
              [
                "Ex 1 (cont.)",
                "1 → H",
                "θ₂ (var)",
                "0",
                "a₂",
                "0°"
              ],
              [
                "<strong>Ex 2:</strong> 3-DOF with Twist Wrist (a₁, d₃)",
                "0 → 1",
                "θ₁ (var)",
                "0",
                "a₁",
                "0°"
              ],
              [
                "Ex 2 (cont.)",
                "1 → 2",
                "90° + θ₂ (var)",
                "0",
                "0",
                "90°"
              ],
              [
                "Ex 2 (cont.)",
                "2 → H",
                "θ₃ (var)",
                "d₃",
                "0",
                "0°"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "8 Critical D-H Verification Rules (Book pp. 75–76) · 8 قواعد ذهبية للتأكد من الجدول",
            "en": "1. <strong>Never transform along Y!</strong> If you feel you need a Y translation/rotation, your X-axis assignment is wrong or an intermediate frame is missing.<br>2. Total number of <strong>joint variables</strong> in your table MUST equal the robot's <strong>DOF</strong>.<br>3. Reversing a chosen Z or X axis changes individual <code>A<sub>i</sub></code> matrices, but NOT the final <code><sup>0</sup>T<sub>H</sub></code>.<br>4. Because D-H has no Y-axis parameter, it <strong>cannot model tiny manufacturing misalignments</strong> between nominally parallel axes.",
            "ar": "1. <strong>ممنوع تماماً أي حركة أو دوران حول محور Y!</strong> لو احتجت Y اعرف فوراً إن اختيارك لمحور X فيه خطأ.<br>2. عدد المتغيرات في الجدول لازم يساوي عدد درجات حرية الروبوت (DOF) بالظبط.<br>3. لو عكست اتجاه محور Z أو X مش غلط — هيغير إشارات صفوف الجدول لكن المصفوفة النهائية <code><sup>0</sup>T<sub>H</sub></code> بتفضل مطابقة.<br>4. طريقة D-H ما بتقدرش تمثّل عيوب التصنيع الدقيقة (التفاوتات) بين محورين المفروض متوازيين لأنها بتحتاج تحويل حول Y."
          }
        },
        {
          "isRecordingNotes": true,
          "title": "4. 🎙️ Doctor's Recording Notes: Grading Policy, Self-Check Trick & Board Examples (Lec 7 Audio · 1:14:23)",
          "titleAr": "4. 🎙️ ملاحظات الدكتور: نظام تصحيح D-H وخدعة التأكد وأمثلة السبورة (1:14:23)",
          "en": "Strict exam grading policy, instant completeness self-check, live student traps caught in class, and worked Example 3 (3-DOF RRR with <code>90° + θ₂</code> offset) from the full 1:14:23 Lecture 7 recording.",
          "ar": "قواعد التصحيح الحاسمة في الامتحان، خدعة التأكد السريع من صحة جدول D-H، أخطاء الطلبة في المحاضرة، وحل المثال الثالث على السبورة (بفخ <code>90° + θ₂</code>) من ريكورد المحاضرة السابعة (ساعة و14 دقيقة).",
          "points": [
            {
              "head": "✅ Instant D-H Table Self-Check Trick [33:52–35:08, 53:40]",
              "en": "<strong>EVERY</strong> constant link dimension (<code>L<sub>1</sub>, a<sub>1</sub>, d<sub>3</sub></code>) and <strong>EVERY</strong> joint variable (<code>θ<sub>i</sub>, d<sub>i</sub></code>) of the robot MUST appear in your D-H table. If even one robot symbol is missing, your table is <strong>guaranteed wrong</strong>! (Necessary check — go back and re-verify your frames.)",
              "ar": "<strong>خدعة التأكد الفوري:</strong> كل طول/ثابت في الروبوت وكل متغير مفصل (<code>θ<sub>i</sub>, d<sub>i</sub></code>) <strong>لازم يظهر في جدول D-H</strong>! لو في رمز واحد ما ظهرش في الجدول يبقى حلك غلط بنسبة 100% وراجع خطواتك فوراً."
            },
            {
              "head": "🔢 Doctor's 4-Word Formula & Moving-Frame Post-Multiply [25:24–38:45]",
              "en": "Each row performs 4 cumulative steps — first 2 on <code>Z</code>, last 2 on <code>X</code>:<br>1) <code>θ</code>: <code>X<sub>n</sub> ∥ X<sub>n+1</sub></code> (about Z) · 2) <code>d</code>: <code>X<sub>n</sub></code> coincides with <code>X<sub>n+1</sub></code> (along Z) · 3) <code>a</code>: <code>O<sub>n</sub></code> coincides with <code>O<sub>n+1</sub></code> (along X) · 4) <code>α</code>: <code>Z<sub>n</sub></code> coincides with <code>Z<sub>n+1</sub></code> (about X).<br>Because joint frames are <strong>moving frames</strong> (not Universe), both <code>A<sub>n+1</sub></code> and <code><sup>0</sup>T<sub>H</sub> = A<sub>1</sub>·A<sub>2</sub>…</code> are <strong>POST-MULTIPLIED</strong>! <code>Y</code>-axis is never mentioned (fixed by default via <code>Z × X</code>).",
              "ar": "اختصار الـ 4 خطوات التراكمية (أول 2 على <code>Z</code> وآخر 2 على <code>X</code>): <code>θ</code> توازي X ← <code>d</code> انطباق X ← <code>a</code> انطباق الأصل ← <code>α</code> انطباق Z. وبما أن محاور المفاصل <strong>متحركة (Moving)</strong> فالضرب دائماً <strong>Post-multiply</strong>، ولا نذكر محور <code>Y</code> أبداً لأنه محدد تلقائياً."
            },
            {
              "head": "⚠️ Top 4 Live Student Traps Caught in Class [10:29, 47:22, 64:25]",
              "en": "1) <strong>2D Optical Illusion [10:29]:</strong> Never let a 2D drawing fool you — draw out-of-plane <code>Z</code> axes tilted and write side comments (<code>Z<sub>1</sub> ⊥ L<sub>2</sub></code>, <code>X<sub>H</sub> ∥ X<sub>2</sub> at θ<sub>3</sub>=0</code>).<br>2) <strong>Numeric Snapshot Trap [47:22]:</strong> NEVER write <code>45°</code> or <code>90°</code> for a movable joint — always write its variable (<code>θ<sub>1</sub>, θ<sub>2</sub></code>).<br>3) <strong>Constant Offset Trap (<code>90° + θ<sub>2</sub></code>) [64:25]:</strong> Draw the zero pose (<code>θ=0</code>, arm stretched flat) on scratch paper to spot built-in <code>90°</code> offsets!<br>4) <strong>Parallel vs. Intersecting <code>X</code> [32:18]:</strong> Pick <code>X<sub>i</sub></code> along the link intersecting <code>X<sub>i−1</sub></code> to force <code>d = 0</code>.",
              "ar": "1) <strong>خداع الرسم ثنائي الأبعاد:</strong> «إياك الرسمة توحي لك بمعلومة غلط» — ارسم <code>Z</code> العمودي مائلاً واكتب ملاحظات جانبية (مثل <code>X<sub>H</sub> ∥ X<sub>2</sub> at θ<sub>3</sub>=0</code>).<br>2) <strong>فخ الزاوية الرقمية:</strong> لا تكتب <code>45°</code> أو <code>90°</code> لمفصل متحرك، اكتب المتغير <code>θ<sub>i</sub></code>.<br>3) <strong>فخ الإزاحة الثابتة (<code>90° + θ<sub>2</sub></code>):</strong> ارسم الوضع الصفري مفروداً على الهامش لتكتشف أي <code>90°</code> ثابتة!<br>4) اختر <code>X<sub>i</sub></code> متقاطعاً مع <code>X<sub>i−1</sub></code> لتصفير <code>d = 0</code>."
            },
            {
              "head": "✍️ Practice Advice & Exam Schedule Note [39:10, 41:09, 52:43]",
              "en": "Doctor warned: <em>«لو أجلته لبكرة ضاع منك — القراءة فقط كأنك ما ذاكرتش!»</em> Cover textbook tables and draw frames by hand, silently narrating each step to yourself in the exam. Confirmed at <code>41:09</code>: <em>«مفيش ميد تاني بتاعنا»</em> (no 2nd midterm for this course).",
              "ar": "نصيحة الدكتور: <strong>حل بإيدك فوراً</strong> (قراءة الحلول الجاهزة لا تكفي!)، وفي الامتحان «كلم نفسك في سرك» في كل خطوة. وأكد في الدقيقة <code>41:09</code> إنه لا يوجد ميدتيرم ثانٍ للمادة."
            }
          ],
          "table": {
            "headers": [
              "Board Ex. 3 (3-DOF RRR w/ Axial Twist) [54:25–69:14]",
              "θ",
              "d",
              "a",
              "α",
              "Doctor's Board Note"
            ],
            "rows": [
              [
                "<code>0 → 1</code>",
                "<code>θ<sub>1</sub></code>",
                "<code>0</code>",
                "<code>a<sub>1</sub></code>",
                "<code>0</code>",
                "Same as 2-DOF planar RR (Ex. 2)."
              ],
              [
                "<code>1 → 2</code>",
                "<strong><code>90° + θ<sub>2</sub></code></strong>",
                "<strong><code>d<sub>4</sub></code></strong>",
                "<code>0</code>",
                "<code>+90°</code>",
                "<code>90°</code> zero-pose offset! Doctor named unlabeled sub-length <code>d<sub>4</sub></code> when placing <code>X<sub>2</sub></code> physically at Joint 2."
              ],
              [
                "<code>2 → H</code>",
                "<code>θ<sub>3</sub></code>",
                "<strong><code>d<sub>3</sub> − d<sub>4</sub></code></strong>",
                "<code>0</code>",
                "<code>0</code>",
                "Remaining distance <code>d<sub>3</sub> − d<sub>4</sub></code>; <code>X<sub>H</sub> ∥ X<sub>2</sub> at θ<sub>3</sub>=0</code>. (Placing <code>X<sub>2</sub></code> at <code>Z<sub>1</sub>∩Z<sub>2</sub></code> is also valid!)"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "🚨 STRICT EXAM GRADING POLICY [59:55–61:06]: No Frame Drawing = ZERO!",
            "en": "<strong>«لو واحد في الامتحان ما عملش الرسمة وكتب الجدول ياخد كام؟ صفر! مفيش حاجة اسمها جدول بدون رسم؛ الجدول جاي من الرسم!»</strong><br>• <strong>Step 1 is ALWAYS drawing numbered joints + all Z-axes + all X-axes</strong> on the robot.<br>• <strong>Follow-Through Credit (التصحيح التتابعي):</strong> If you make one mistake drawing an axis, you lose marks <strong>once</strong> on the drawing — as long as your D-H table accurately matches <strong>your own drawing</strong>, you will NOT be penalized again on the table!",
            "ar": "<strong>قانون تصحيح حاسم:</strong> كتابة جدول D-H بدون رسم أرقام المفاصل ومحاور <code>Z</code> و<code>X</code> على الروبوت = <strong>صفر فوراً!</strong><br>• <strong>التصحيح التتابعي (ميزة ممتازة):</strong> لو أخطأت في رسم محور واحد تنقص على الرسمة <strong>مرة واحدة فقط</strong>، ولو جدولك مطابق تماماً لرسمتك تاخد درجة الجدول كاملة!"
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "44:41",
          "title": "⭐ Chapter 2 Robotics (44:41) — Unimate Community · جامعة المنوفية",
          "url": "https://www.youtube.com/watch?v=ERnWEfiwSeM&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
          "note": "شرح عربي مطابق 100% لكتاب ومنهج د. طارق — يلم الفصل الثاني بالكامل (المحاور، التحويلات 4×4، الـ IK، وD-H) في 45 دقيقة!"
        },
        {
          "lang": "AR",
          "title": "شرح Denavit-Hartenberg (DH) بالتفصيل بالعربي — Rasmi Bakkar",
          "url": "https://www.youtube.com/watch?v=tj2_C1BXHF8",
          "note": "شرح عربي مباشر لخطوات تعيين المحاور واستخراج جدول معاملات D-H."
        },
        {
          "lang": "EN",
          "title": "Denavit-Hartenberg Intro (P1) — Angela Sodemann",
          "url": "https://www.youtube.com/watch?v=BkMQ5Rek_vM",
          "note": "Fast, clear overview of why D-H works for any robot geometry."
        },
        {
          "lang": "EN",
          "title": "Denavit-Hartenberg Frame Assignment Rules (P2) — Angela Sodemann",
          "url": "https://www.youtube.com/watch?v=E6DUNZkuwhY",
          "note": "Step-by-step Z-axis and X-axis common-normal rules."
        },
        {
          "lang": "EN",
          "title": "HTM by Denavit-Hartenberg Table (P2) — Angela Sodemann",
          "url": "https://www.youtube.com/watch?v=4WRhVqQaZTE",
          "note": "Filling θ, d, a, α and building the A matrices quickly."
        }
      ],
      "quiz": [
        {
          "q": "In D-H frame assignment, how is the Z-axis assigned for a Prismatic joint vs. a Revolute joint?",
          "qAr": "في طريقة D-H، كيف يتم تحديد محور Z للمفصل الخطي (Prismatic) مقابل المفصل الدوراني (Revolute)؟",
          "options": [
            "Both perpendicular to motion",
            "Prismatic: along linear motion; Revolute: along axis of rotation",
            "Prismatic: along link width; Revolute: along link length",
            "Both always point vertically up"
          ],
          "correct": 1,
          "expEn": "Rule 2: Z points along the direction of sliding for a prismatic joint, and along the rotation axis for a revolute joint.",
          "expAr": "للمفصل الخطي (P) يكون Z في اتجاه الحركة الخطية، وللمفصل الدوراني (R) يكون Z منطبقاً على محور الدوران."
        },
        {
          "q": "Which of the 4 D-H parameters is the joint variable for a Prismatic (P) joint, and which for a Revolute (R) joint?",
          "qAr": "أي معامل من معاملات D-H الأربعة يكون متغيراً للمفصل الخطي (P)، وأيهم للمفصل الدوراني (R)؟",
          "options": [
            "a for P, α for R",
            "d for P, θ for R",
            "θ for P, d for R",
            "α for P, a for R"
          ],
          "correct": 1,
          "expEn": "d (translation along Z) is variable for a Prismatic joint; θ (rotation about Z) is variable for a Revolute joint. a and α are constant link dimensions.",
          "expAr": "المعامل d هو المتغير للمفصل الخطي (P)، والمعامل θ هو المتغير للمفصل الدوراني (R)، بينما a و α ثوابت هندسية للوصلة."
        },
        {
          "q": "If two consecutive Z-axes (Z_{n−1} and Z_n) INTERSECT, what is the value of link length a_n and how is X_n chosen?",
          "qAr": "إذا تقاطع محوران متتاليان Z_{n−1} و Z_n، ما قيمة a_n وكيف نختار X_n؟",
          "options": [
            "a_n = L, X_n along Z_n",
            "a_n = 0, X_n is perpendicular to the plane of both Z-axes at their intersection",
            "a_n = 90°, X_n parallel to Z_0",
            "Not allowed in D-H"
          ],
          "correct": 1,
          "expEn": "Intersecting Z-axes have zero perpendicular distance between them (a_n = 0), and X_n is drawn normal to their plane (direction of Z_{n−1} × Z_n).",
          "expAr": "لما يتقاطع المحوران تكون المسافة العمودية بينهما a_n = 0، ونرسم X_n عند نقطة التقاطع عمودياً على مستواهما."
        },
        {
          "q": "In the general D-H matrix A_{n+1}, what is the 4th column (position vector)?",
          "qAr": "في مصفوفة D-H العامة A_{n+1}، ما هي عناصر العمود الرابع (عمود الموقع)؟",
          "options": [
            "[d Cθ, d Sθ, a, 1]^T",
            "[a Cθ, a Sθ, d, 1]^T",
            "[a Sα, a Cα, d, 1]^T",
            "[0, 0, d, 1]^T"
          ],
          "correct": 1,
          "expEn": "The 4th column of A_{n+1} is always [a cos θ, a sin θ, d, 1]^T.",
          "expAr": "العمود الرابع في مصفوفة D-H دائماً هو [a cos θ, a sin θ, d, 1]^T."
        },
        {
          "q": "Which axis is NEVER used for a translation or rotation in standard D-H transformations?",
          "qAr": "أي محور لا يُستخدم أبداً في الإزاحة أو الدوران داخل تحويلات D-H القياسية؟",
          "options": [
            "X-axis",
            "Y-axis",
            "Z-axis",
            "All three are used"
          ],
          "correct": 1,
          "expEn": "D-H uses only Z (θ, d) and X (a, α). Needing a Y-axis motion indicates an error in frame assignment (or tiny manufacturing misalignment).",
          "expAr": "طريقة D-H تعتمد على محوري Z و X فقط ولا تستخدم محور Y إطلاقاً."
        },
        {
          "q": "In the right-hand rule for finding α (rotation about X_n to bring Z_{n−1} to Z_n), pointing your right thumb along +X_n curls your fingers in which direction?",
          "qAr": "عند تطبيق قاعدة اليد اليمنى لتحديد إشارة α حول محور X_n، إلى أي اتجاه تشير الأصابع الملتفة عند توجيه الإبهام نحو +X_n؟",
          "options": [
            "Negative (−) angle direction",
            "Positive (+) angle direction",
            "Always 90°",
            "Along Z_0"
          ],
          "correct": 1,
          "expEn": "Point right thumb along +X_n: if turning Z_{n−1} to Z_n follows your curled fingers, α is POSITIVE (+); if against them, α is NEGATIVE (−).",
          "expAr": "وجّه إبهام اليد اليمنى مع +X_n: لو دوران Z القديم لـ Z الجديد مع اتجاه لفّ صوابعك تبقى α موجبة (+)، ولو عكسها تبقى سالبة (−)."
        }
      ]
    },
    {
      "id": "lec8",
      "kind": "lecture",
      "badge": "Lecture 8 · D-H & Trajectory",
      "shortTitle": "Lec 8: D-H Practice & Trajectory",
      "shortTitleAr": "م8: تطبيقات D-H وتخطيط المسار والتحكم",
      "title": "Lecture 8: Live D-H Exam Modeling, Trajectory Planning (Cubic & Via-Points) & Closed-Loop Controller",
      "titleAr": "المحاضرة الثامنة: تطبيقات عملية على D-H + تخطيط المسار (المعادلة التكعيبية والنقاط البينية) + دائرة التحكم المغلقة",
      "summary": "Complete walkthrough of Dr. Tarek's Lecture 8 whiteboard D-H practice (Wall-Painting RPP, SCARA, 3R Articulated, Planar RRP), plus full exam-ready guide to Joint-Space Trajectory Planning (Cubic Polynomials & Via-Point Heuristic) and Closed-Loop Feedback Controller diagram.",
      "summaryAr": "شرح مسائل السبورة في المحاضرة 8 (روبوت الدهان والـ SCARA والذراع 3R و RRP مع قاعدة اليد اليمنى)، بالإضافة لدرس تخطيط المسار (المعادلة التكعيبية وحساب سرعات النقاط البينية — فاينل 2022 و2025) ومخطط دائرة التحكم المغلقة.",
      "sources": [
        "Lecture 8/Record_/Lecture 8 Robotics.aac (44:16)",
        "Lecture 8/Record_/20191125_033611.mp4 (01:38 — Stacked vs. Forked Links sketch)",
        "Lecture 8/Record_/20191125_033800.mp4 (20:14 — Pr. 2.19 4-DOF SCARA full whiteboard solution)",
        "Chapter 2.pdf (pp. 80–81: Pr. 2.18, Pr. 2.19, Pr. 2.20)",
        "Past-Exam Archive Bonus: Final 2022 Q2/Q3-b/Q4 · Final 2025 Q2/Q4 · Mid 2022 Q1"
      ],
      "tags": [
        "D-H practice",
        "SCARA",
        "3R articulated",
        "RRP",
        "trajectory planning",
        "cubic polynomial",
        "via points",
        "velocity",
        "acceleration",
        "feedback loop",
        "controller"
      ],
      "blocks": [
        {
          "title": "1. Lecture 8 Exact Whiteboard Solutions: Pr. 2.18 (Wall-Painting RPP) & Pr. 2.19 (4-DOF RRPR SCARA)",
          "titleAr": "1. المسائل المحلولة فعلياً على السبورة في المحاضرة 8: Pr. 2.18 (روبوت الدهان) و Pr. 2.19 (SCARA 4-DOF)",
          "en": "In Lecture 8's audio (44:16) and smartboard videos (<code>20191125_033611.mp4</code> &amp; <code>20191125_033800.mp4</code>), Dr. Tarek solves <strong>2 of the 3 Chapter 2 D-H problems</strong> step-by-step on the board — <strong><code>Pr. 2.18</code> (3-DOF Wall-Painting RPP)</strong> and <strong><code>Pr. 2.19</code> (4-DOF RRPR SCARA)</strong> — leaving <code>Pr. 2.20</code> (3-DOF planar RPR spraying robot) for student hand-practice. Below are his <strong>exact smartboard D-H tables</strong> (plus the Final 2023/2025 3R Articulated robot for exam comparison).",
          "ar": "في تسجيلات وفيديوهات السبورة للمحاضرة 8، حل د. طارق <strong>مسألتين بالكامل من نهاية الفصل الثاني</strong> هما <strong><code>Pr. 2.18</code> (روبوت دهان الحوائط 3-DOF RPP)</strong> و<strong><code>Pr. 2.19</code> (روبوت SCARA 4-DOF RRPR)</strong> وترك <code>Pr. 2.20</code> للتدريب باليد. بالأسفل الجداول المطابقة تماماً لما كتبه الدكتور على السبورة (بالإضافة لروبوت 3R من امتحانات الفاينال).",
          "table": {
            "headers": [
              "Robot (Source)",
              "Link",
              "θ",
              "d",
              "a",
              "α",
              "Doctor's Exact Board Reasoning (EN / AR)"
            ],
            "rows": [
              [
                "<strong>Pr. 2.18: Wall-Painting RPP (3-DOF)</strong><br>(Lec 8 Audio 00:48–19:22 · <code>l<sub>1</sub>,l<sub>2</sub>,l<sub>3</sub></code> in <code><sup>U</sup>T<sub>0</sub></code>)",
                "0 → 1",
                "<strong>θ<sub>0</sub></strong> (var)",
                "<strong>l<sub>4</sub></strong> (var)",
                "0",
                "0",
                "<code>z<sub>0</sub>, z<sub>1</sub></code> coincident UP; <code>x<sub>1</sub> ∥ x<sub>0</sub></code> only at <code>θ<sub>0</sub>=0</code>; slide <code>l<sub>4</sub></code> along <code>z<sub>0</sub></code>."
              ],
              [
                "Pr. 2.18 (Wall-Painting RPP)",
                "1 → 2",
                "0",
                "0",
                "<strong>l<sub>5</sub></strong> (const)",
                "<strong>−90°</strong>",
                "<code>z<sub>1</sub>, z<sub>2</sub></code> skew by block offset <code>l<sub>5</sub></code>; <code>x<sub>1</sub>, x<sub>2</sub></code> collinear forever; RHR <code>z<sub>1</sub>→z<sub>2</sub></code> about <code>x<sub>2</sub></code> = <code>−90°</code>."
              ],
              [
                "Pr. 2.18 (Wall-Painting RPP)",
                "2 → H",
                "<strong>+90°</strong> (const)",
                "<strong>l<sub>6</sub></strong> (var)",
                "0",
                "0",
                "Given <code>x<sub>H</sub></code> points downward (<code>+90°</code> from <code>x<sub>2</sub></code> about <code>z<sub>2</sub></code>); prismatic stroke <code>l<sub>6</sub></code> along <code>z<sub>2</sub></code>."
              ],
              [
                "<strong>Pr. 2.19: 4-DOF SCARA (RRPR)</strong><br>(Lec 8 Video 2 · <code>d<sub>1</sub></code> in <code><sup>U</sup>T<sub>0</sub></code>)",
                "0 → 1",
                "<strong>θ<sub>0</sub></strong> (var)",
                "0",
                "<strong>d<sub>3</sub></strong>",
                "0",
                "<strong>NOT −90°</strong> (3D snapshot trap!); <code>x<sub>0</sub></code> at Link 1 midline intersects <code>x<sub>1</sub></code> ⇒ <code>d=0</code>; Link 1 = <code>d<sub>3</sub></code>."
              ],
              [
                "Pr. 2.19 (4-DOF SCARA · Video 2)",
                "1 → 2",
                "<strong>θ<sub>1</sub></strong> (var)",
                "<strong>2 d<sub>2</sub></strong>",
                "<strong>d<sub>4</sub></strong>",
                "<strong>180°</strong>",
                "Stacked links (Video 1) ⇒ midline-to-midline height = <code>d<sub>2</sub> + d<sub>2</sub> = 2d<sub>2</sub></code>; <code>z<sub>1</sub></code> UP vs <code>z<sub>2</sub></code> DOWN ⇒ <code>180° (= −180°)</code>."
              ],
              [
                "Pr. 2.19 (4-DOF SCARA · Video 2)",
                "2 → 3",
                "0",
                "<strong>d<sub>6</sub></strong> (var)",
                "0",
                "0",
                "<strong><code>x<sub>2</sub> ∥ x<sub>3</sub></code> FOREVER</strong> (Joint 2 is prismatic; Joint 3 only rotates what's AFTER it!); Dr. Tarek defines variable stroke <code>d<sub>6</sub></code>."
              ],
              [
                "Pr. 2.19 (4-DOF SCARA · Video 2)",
                "3 → H",
                "<strong>θ<sub>3</sub></strong> (var)",
                "<strong>d<sub>5</sub> − d<sub>6</sub></strong>",
                "0",
                "0",
                "<code>x<sub>H</sub> ∥ x<sub>3</sub> @ θ<sub>3</sub>=0</code> (rotary Joint 3); remaining quill length from Joint 3 to Hand = <code>d<sub>5</sub> − d<sub>6</sub></code>."
              ],
              [
                "<strong>3R Articulated</strong><br>(Final 2023 &amp; 2025 Q2)",
                "0 → 1 / 1→2 / 2→H",
                "θ<sub>1</sub> / θ<sub>2</sub> / θ<sub>3</sub>",
                "L<sub>1</sub> / 0 / 0",
                "0 / L<sub>2</sub> / L<sub>3</sub>",
                "+90° / 0° / 0°",
                "Classic elbow arm: <code>z<sub>0</sub></code> up intersects <code>z<sub>1</sub> ∥ z<sub>2</sub> ∥ z<sub>H</sub></code> (out of page)."
              ]
            ]
          },
          "callout": {
            "type": "warn",
            "title": "⚠️ Smartboard Page-81 Label Caution (Pr. 2.19 vs. Pr. 2.20)",
            "en": "In Video 1 &amp; Video 2, the textbook page shows the <strong>Pr. 2.19 SCARA diagram</strong> directly above <strong>Pr. 2.20's text caption</strong> (<em>“A special 3-DOF spraying robot...”</em>) because Pr. 2.19's text was at the bottom of p. 80! Do NOT confuse them — the solved SCARA is <strong>Pr. 2.19</strong>, and <strong>Pr. 2.20</strong> is left for you to practice by hand.",
            "ar": "<strong>تنبيه مهم عند مشاهدة فيديو السبورة:</strong> في صفحة 81 من الكتاب تظهر رسمة <strong>Pr. 2.19 (SCARA)</strong> فوق نص مسألة <strong>Pr. 2.20</strong> مباشرة (لأن نص 2.19 كان في أسفل صفحة 80)! المسألة المحلولة في الفيديو هي <strong>Pr. 2.19</strong>، أما <strong>Pr. 2.20</strong> فتركها الدكتور لتتدرب عليها بيدك."
          }
        },
        {
          "isRecordingNotes": true,
          "title": "2. 🎙️ Doctor's Recording Notes: Final Exam D-H Format, Video 1 Sketch & Critical Traps",
          "titleAr": "2. 🎙️ ملاحظات الدكتور من التسجيل والفيديوهات: شكل سؤال الفاينال وفخاخ D-H",
          "en": "Direct Final Exam Q&amp;A, the Video 1 stacked-vs-clevis link diagram, and every verbal D-H trap Dr. Tarek caught live in Lecture 8 (<code>Lecture 8 Robotics.aac</code> + both smartboard videos).",
          "ar": "إجابة الدكتور المباشرة عن شكل سؤال D-H في الفاينال، رسمة الفيديو الأول للينكات المتراكبة مقابل المفصل الشوكي، وأهم فخاخ المحاضرة الثامنة.",
          "points": [
            {
              "head": "🧱 Video 1 Sketch: Stacked Links (d = 2d₂) vs. Clevis / Forked Joint (d = 0) [Video 1 · Audio 21:00–23:45]",
              "en": "Before solving <code>Pr. 2.19</code>, Dr. Tarek drew two side-view sketches: <strong>1) Stacked/Overlapping Links (SCARA):</strong> Link 2 sits <em>on top of</em> Link 1 ⇒ their centerlines are vertically offset by <code>d<sub>2</sub> + d<sub>2</sub> = 2d<sub>2</sub></code> (never miss this <code>d</code>!). <strong>2) Clevis / Forked Joint (link inside a U-slot):</strong> both centerlines are collinear in the same plane ⇒ <code>d = 0</code>.",
              "ar": "في الفيديو الأول (<code>20191125_033611.mp4</code>) رسم د. طارق مقطعين جانبيين: <strong>1) لينكات متراكبة فوق بعضها (مثل SCARA):</strong> خطا المنتصف في مستويين مختلفين ← لازم وجود إزاحة رأسية <code>d = 2d<sub>2</sub></code>! <strong>2) وصلة شوكية (لينك داخل لينك):</strong> خطا المنتصف على استقامة واحدة ← <code>d = 0</code>."
            },
            {
              "head": "⚙️ 'A Joint Moves Only What Is AFTER It' — The x₂ ∥ x₃ Forever Trap [06:51, 31:31–32:00]",
              "en": "<em>«كل جوينت بتتحرك، كل الأجزاء اللي بعدها بتتحرك معاها؛ الجوينت ما بتحركش اللي قبلها!»</em> In <code>Pr. 2.19</code>, students thought <code>x<sub>2</sub></code> and <code>x<sub>3</sub></code> rotate relative to each other because Joint 3 is rotary — <strong>WRONG!</strong> Joint 3 only rotates <code>x<sub>H</sub></code> (after it). Between Frame 2 &amp; Frame 3 is prismatic Joint 2 ⇒ <strong><code>x<sub>2</sub> ∥ x<sub>3</sub></code> forever (<code>θ = 0</code>)</strong>, whereas <code>x<sub>H</sub> ∥ x<sub>3</sub> @ θ<sub>3</sub> = 0</code>!",
              "ar": "<strong>قاعدة ذهبية:</strong> «الجوينت بتحرك اللي بعدها بس، مش اللي قبلها!» في <code>Pr. 2.19</code>، المفصل 3 الدوراني يدور <code>x<sub>H</sub></code> فقط، أما بين Frame 2 وFrame 3 فيوجد المفصل 2 الخطي ← إذن <strong><code>x<sub>2</sub> ∥ x<sub>3</sub></code> دائماً (<code>θ = 0</code>)</strong>، بينما <code>x<sub>H</sub> ∥ x<sub>3</sub> @ θ<sub>3</sub> = 0</code>!"
            },
            {
              "head": "👀 3D Snapshot Optical Illusion Trap (θ₀, NOT −90°!) [34:43–37:16]",
              "en": "In <code>Pr. 2.19</code> Row <code>0→1</code>, a student answered <code>−90°</code> because <code>x<sub>0</sub></code> and <code>x<sub>1</sub></code> looked perpendicular on the isometric figure. Dr. Tarek warned: <em>«ما تنساش إنك شغال 3D — الرسمة دي لقطة لحظية مش ثابتة!»</em> For any rotary joint, write the variable <strong><code>θ<sub>0</sub></code></strong>! Also note: <strong><code>+180°</code> and <code>−180°</code> are identical</strong> [40:06].",
              "ar": "في صف <code>0→1</code> في <code>Pr. 2.19</code>، طالب قال <code>−90°</code> لأن <code>x<sub>0</sub>, x<sub>1</sub></code> ظهروا متعامدين في الرسم! نبّه الدكتور: <strong>«اوعى الرسمة تخدعك — دي لقطة لحظية لمفصل متحرك 3D!»</strong> فتكتب المتغير <strong><code>θ<sub>0</sub></code></strong>. وأكد أيضاً: <strong><code>+180°</code> هي نفسها <code>−180°</code></strong>."
            },
            {
              "head": "🔎 Why Base Offsets (l₁,l₂,l₃ & d₁) Aren't in the 0→H Table [17:15–19:21]",
              "en": "In the D-H completeness self-check, every <strong>internal</strong> link length and DOF variable must appear in the table. External offsets from the Universe frame to Joint 0 (<code>l<sub>1</sub>,l<sub>2</sub>,l<sub>3</sub></code> in <code>Pr. 2.18</code>; base height <code>d<sub>1</sub></code> in <code>Pr. 2.19</code>) belong to <strong><code><sup>U</sup>T<sub>0</sub></code></strong>, outside <code><sup>0</sup>T<sub>H</sub></code>. And remember: <em>«السهم هو اللي بيتكلم»</em> (straight arrow = prismatic; curved arrow = rotary).",
              "ar": "في اختبار التأكد من الجدول: كل متغيرات وأطوال الروبوت الداخلية تظهر في الجدول، أما الإزاحات الخارجية بين الـ Universe والقاعدة (مثل <code>l<sub>1</sub>,l<sub>2</sub>,l<sub>3</sub></code> في <code>Pr. 2.18</code> و<code>d<sub>1</sub></code> في <code>Pr. 2.19</code>) فتنتمي لمصفوفة <strong><code><sup>U</sup>T<sub>0</sub></code></strong> وليست داخل <code><sup>0</sup>T<sub>H</sub></code>."
            }
          ],
          "callout": {
            "type": "exam",
            "title": "🎓 FINAL EXAM DIRECT Q&A & END OF CURRICULUM [43:50–44:08]",
            "en": "• At <code>43:50</code> Dr. Tarek announced: <strong>«بكده انتهى المنهج بتاعنا»</strong> (Course curriculum officially concludes after D-H!).<br>• When asked directly at <code>43:58</code>: <em>“In the Final Exam, will a D-H question ask for the A matrices, or the drawing and table?”</em> — Dr. Tarek answered immediately: <strong>«الرسمة والجدول» (The Frame Drawing &amp; D-H Table!)</strong>.<br>• <em>Note on Sections 3–5 below:</em> Trajectory Planning &amp; Closed-Loop Feedback were <strong>NOT</strong> taught in Lecture 8's recordings — they are preserved below as <strong>Past-Exam Archive Bonus Topics</strong> from older exams (Final 2022 / MEC 403 Final 2025) for extra safety.",
            "ar": "• في الدقيقة <code>43:50</code> أعلن د. طارق: <strong>«بكده انتهى المنهج بتاعنا!»</strong><br>• وسأله طالب مباشرة في <code>43:58</code>: «في الامتحان لو جه D-H هيطلب الماتريسيز ولا الرسمة والجدول؟» — أجاب الدكتور فوراً: <strong>«الرسمة والجدول!»</strong><br>• <em>ملاحظة على الأقسام 3–5 بالأسفل:</em> تخطيط المسار (Trajectory) ودائرة التحكم المغلقة <strong>لم يُشرحا في ريكورد المحاضرة 8</strong>، لكننا أبقينا عليهما بالأسفل كـ<strong>موضوعات إضافية من أرشيف امتحانات سابقة (فاينال 2022 / 2025)</strong> للاحتياط."
          }
        },
        {
          "title": "3. [Past-Exam Bonus] Trajectory Planning: Cubic Polynomial (Rest-to-Rest — Final 2025 Q4)",
          "titleAr": "3. [إضافي من امتحانات سابقة — خارج ريكورد م8] تخطيط المسار: المعادلة التكعيبية",
          "en": "A <strong>Path</strong> is only geometric positions in space; a <strong>Trajectory</strong> adds <strong>time</strong> (position, velocity, and acceleration as functions of <code>t</code>). When moving a joint smoothly from <code>θ<sub>i</sub></code> (at <code>t = 0</code>) to <code>θ<sub>f</sub></code> (at <code>t = t<sub>f</sub></code>) with <strong>4 boundary conditions</strong> (<code>θ(0), θ̇(0), θ(t<sub>f</sub>), θ̇(t<sub>f</sub>)</code>), we need a <strong>Cubic Polynomial</strong> (4 coefficients: <code>c<sub>0</sub>, c<sub>1</sub>, c<sub>2</sub>, c<sub>3</sub></code>):",
          "ar": "الفرق بين الـ <strong>Path</strong> والـ <strong>Trajectory</strong> إن المسار (Path) هو نقط مكانية فقط، أما الـ Trajectory فبيضيف عامل <strong>الزمن</strong> (الموقع والسرعة والتسارع عند كل لحظة). لما يكون عندك <strong>4 شروط حدية</strong> (زاوية البداية والنهاية + سرعة البداية والنهاية) بنختار <strong>معادلة من الدرجة الثالثة (Cubic Polynomial)</strong> لأن فيها 4 مجاهيل:",
          "formulas": [
            {
              "label": "Cubic Trajectory Equations & Rest-to-Rest Shortcut (θ̇_i = θ̇_f = 0)",
              "html": "θ(t) = c<sub>0</sub> + c<sub>1</sub>t + c<sub>2</sub>t² + c<sub>3</sub>t³<br>θ̇(t) = c<sub>1</sub> + 2c<sub>2</sub>t + 3c<sub>3</sub>t² &nbsp;&nbsp;(Velocity)<br>θ̈(t) = 2c<sub>2</sub> + 6c<sub>3</sub>t &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(Acceleration)<br><br><b>When starting &amp; stopping at rest (θ̇(0) = 0, θ̇(t<sub>f</sub>) = 0):</b><br>c<sub>0</sub> = θ<sub>i</sub> ,&nbsp; c<sub>1</sub> = 0 ,&nbsp; c<sub>2</sub> = <span class=\"frac\"><span class=\"num\">3(θ<sub>f</sub> − θ<sub>i</sub>)</span><span class=\"den\">t<sub>f</sub>²</span></span> ,&nbsp; c<sub>3</sub> = −<span class=\"frac\"><span class=\"num\">2(θ<sub>f</sub> − θ<sub>i</sub>)</span><span class=\"den\">t<sub>f</sub>³</span></span><br><b>Peak Velocity (at midpoint t = t<sub>f</sub>/2):</b> &nbsp; θ̇<sub>max</sub> = <span class=\"frac\"><span class=\"num\">3(θ<sub>f</sub> − θ<sub>i</sub>)</span><span class=\"den\">2 t<sub>f</sub></span></span> &nbsp;&nbsp;|&nbsp;&nbsp; <b>Max Accel (at t = 0, t<sub>f</sub>):</b> &nbsp; ±<span class=\"frac\"><span class=\"num\">6(θ<sub>f</sub> − θ<sub>i</sub>)</span><span class=\"den\">t<sub>f</sub>²</span></span>",
              "ar": "<strong>مثال فاينل 2025 (Q4):</strong> من <code>30°</code> إلى <code>50°</code> في <code>t<sub>f</sub> = 4 s</code> (من السكون للسكون):<br>• <code>c<sub>0</sub> = 30</code>, <code>c<sub>1</sub> = 0</code>, <code>c<sub>2</sub> = 3(20)/16 = 3.75</code>, <code>c<sub>3</sub> = −2(20)/64 = −0.625</code>.<br>• <code>θ(t) = 30 + 3.75t² − 0.625t³</code> | <code>θ̇(t) = 7.5t − 1.875t²</code> | <code>θ̈(t) = 7.5 − 3.75t</code>.<br>• <strong>تنبيه مهم جداً:</strong> في الحل اليدوي المتداول، الطالب غلط وكتب قمة السرعة <code>5.875</code> ورسم الزاوية متعرجة! الصح: الزاوية منحنى S ناعم، وقمة السرعة عند <code>t = 2 s</code> تساوي <strong><code>7.5°/s</code></strong>!"
            }
          ],
          "diagram": {
            "svg": "<svg viewBox=\"0 0 760 195\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cubic Polynomial Position, Velocity and Acceleration Curves\">\n  <style>\n    .ax{stroke:#64748b;stroke-width:1.6}\n    .g{stroke:#cbd5e1;stroke-width:1;stroke-dasharray:3 3}\n    .t{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s{font:600 10px Inter,sans-serif;fill:#64748b}\n  </style>\n  <!-- Position -->\n  <g transform=\"translate(24,20)\">\n    <text x=\"105\" y=\"0\" text-anchor=\"middle\" class=\"t\">Position θ(t) — S-Curve</text>\n    <line x1=\"25\" y1=\"15\" x2=\"25\" y2=\"145\" class=\"ax\"/>\n    <line x1=\"25\" y1=\"145\" x2=\"205\" y2=\"145\" class=\"ax\"/>\n    <line x1=\"115\" y1=\"15\" x2=\"115\" y2=\"145\" class=\"g\"/>\n    <path d=\"M 25 125 C 85 125, 135 28, 195 28\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"/>\n    <circle cx=\"25\" cy=\"125\" r=\"3.5\" fill=\"#2563eb\"/>\n    <circle cx=\"110\" cy=\"76.5\" r=\"3.5\" fill=\"#2563eb\"/>\n    <circle cx=\"195\" cy=\"28\" r=\"3.5\" fill=\"#2563eb\"/>\n    <text x=\"18\" y=\"128\" text-anchor=\"end\" class=\"s\">30°</text>\n    <text x=\"18\" y=\"32\" text-anchor=\"end\" class=\"s\">50°</text>\n    <text x=\"25\" y=\"160\" text-anchor=\"middle\" class=\"s\">0s</text>\n    <text x=\"110\" y=\"160\" text-anchor=\"middle\" class=\"s\">2s (40°)</text>\n    <text x=\"195\" y=\"160\" text-anchor=\"middle\" class=\"s\">4s</text>\n  </g>\n  <!-- Velocity -->\n  <g transform=\"translate(274,20)\">\n    <text x=\"105\" y=\"0\" text-anchor=\"middle\" class=\"t\">Velocity θ̇(t) — Parabola</text>\n    <line x1=\"25\" y1=\"15\" x2=\"25\" y2=\"145\" class=\"ax\"/>\n    <line x1=\"25\" y1=\"145\" x2=\"205\" y2=\"145\" class=\"ax\"/>\n    <line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"145\" class=\"g\"/>\n    <path d=\"M 25 145 Q 110 -80 195 145\" fill=\"#0d9488\" fill-opacity=\".14\" stroke=\"#0d9488\" stroke-width=\"3\"/>\n    <circle cx=\"110\" cy=\"32.5\" r=\"4\" fill=\"#0d9488\"/>\n    <text x=\"110\" y=\"22\" text-anchor=\"middle\" class=\"s\" style=\"fill:#0d9488;font-weight:700\">Peak = 7.5°/s</text>\n    <text x=\"25\" y=\"160\" text-anchor=\"middle\" class=\"s\">0s</text>\n    <text x=\"110\" y=\"160\" text-anchor=\"middle\" class=\"s\">2s</text>\n    <text x=\"195\" y=\"160\" text-anchor=\"middle\" class=\"s\">4s</text>\n  </g>\n  <!-- Acceleration -->\n  <g transform=\"translate(524,20)\">\n    <text x=\"105\" y=\"0\" text-anchor=\"middle\" class=\"t\">Acceleration θ̈(t) — Linear</text>\n    <line x1=\"25\" y1=\"15\" x2=\"25\" y2=\"145\" class=\"ax\"/>\n    <line x1=\"25\" y1=\"80\" x2=\"205\" y2=\"80\" class=\"ax\"/>\n    <line x1=\"25\" y1=\"25\" x2=\"195\" y2=\"135\" stroke=\"#d97706\" stroke-width=\"3\"/>\n    <circle cx=\"25\" cy=\"25\" r=\"3.5\" fill=\"#d97706\"/>\n    <circle cx=\"110\" cy=\"80\" r=\"3.5\" fill=\"#d97706\"/>\n    <circle cx=\"195\" cy=\"135\" r=\"3.5\" fill=\"#d97706\"/>\n    <text x=\"20\" y=\"29\" text-anchor=\"end\" class=\"s\">+7.5</text>\n    <text x=\"20\" y=\"84\" text-anchor=\"end\" class=\"s\">0</text>\n    <text x=\"20\" y=\"139\" text-anchor=\"end\" class=\"s\">−7.5</text>\n    <text x=\"25\" y=\"160\" text-anchor=\"middle\" class=\"s\">0s</text>\n    <text x=\"110\" y=\"160\" text-anchor=\"middle\" class=\"s\">2s</text>\n    <text x=\"195\" y=\"160\" text-anchor=\"middle\" class=\"s\">4s</text>\n  </g>\n</svg>",
            "caption": "Verified curves for Final 2025 Q4 (30° → 50° in 4 s): smooth monotonic S-curve θ(t), symmetric parabola θ̇(t) peaking at 7.5°/s, and linear acceleration θ̈(t) from +7.5 to −7.5°/s²."
          }
        },
        {
          "title": "4. [Past-Exam Bonus] Multi-Segment Trajectory with Via-Points (Final 2022 Q4)",
          "titleAr": "4. [إضافي من امتحانات سابقة — خارج ريكورد م8] تخطيط المسار متعدد المراحل (Via-Points)",
          "en": "When a joint passes through intermediate <strong>via-points</strong>, how do we choose the velocity at each via-point so the motion stays smooth without overshoot? Apply the <strong>Adjacent-Slope Heuristic Rule</strong>:",
          "ar": "لما الروبوت يمر بنقاط وسطية (Via-Points) زي مسألة <strong>فاينل 2022 (Q4)</strong>، بنحسب ميل (متوسط سرعة) كل فترة <code>m = Δθ / Δt</code> ونطبق قاعدتين في منتهى البساطة:",
          "points": [
            {
              "head": "Via-Point Velocity Rule (Craig / Niku Heuristic)",
              "en": "1. <strong>Slopes CHANGE sign</strong> (direction reverses — local peak or valley): set via-point velocity <strong><code>v = 0</code></strong> so the joint comes to a smooth momentary stop before reversing.<br>2. <strong>Slopes have the SAME sign</strong> (continuing same direction): set via-point velocity to the <strong>average of the two neighboring slopes</strong> <code>v = (m<sub>prev</sub> + m<sub>next</sub>) / 2</code> so the joint glides smoothly without stopping.<br><strong>Final 2022 Q4 check:</strong> Waypoints <code>(0s,10°) → (2s,20°) → (4s,15°) → (6s,35°) → (8s,45°)</code> ⇒ slopes: <code>+5, −2.5, +10, +5</code> ⇒ <code>v(2s) = 0</code> (sign flip), <code>v(4s) = 0</code> (sign flip), <code>v(6s) = (10+5)/2 = +7.5°/s</code> (same sign)!",
              "ar": "1. لو إشارة الميل <strong>اتعكست</strong> (كان طالع وبعدين نزل أو العكس) ← خلّي السرعة عند النقطة دي <strong>صفر</strong> عشان يقف بنعومة ويعكس اتجاهه بدون اهتزاز.<br>2. لو إشارة الميل <strong>نفس الإشارة</strong> (مكمّل في نفس الاتجاه) ← خد <strong>متوسط الميلين</strong> عشان يكمّل بسلاسة من غير ما يقف!"
            }
          ]
        },
        {
          "title": "5. [Past-Exam Bonus] Closed-Loop Robot Controller Feedback Block Diagram (Final 2022 Q3-b)",
          "titleAr": "5. [إضافي من امتحانات سابقة — خارج ريكورد م8] مخطط دائرة التحكم المغلقة",
          "en": "Every joint of a servo-controlled robot uses a negative-feedback closed loop to compare desired position <code>θ<sub>d</sub></code> against actual measured position <code>θ</code>:",
          "ar": "السؤال ده جه في <strong>فاينل 2022 (Q3-b)</strong>: ارسم مخطط الـ Feedback Loop لمتحكم الروبوت. احفظ ترتيب البلوكات الـ 5 الأساسية (Comparator → Controller → Amplifier → Actuator → Robot Joint + Feedback Sensor راجع بإشارة سالب):",
          "diagram": {
            "svg": "<svg viewBox=\"0 0 780 215\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Robot Controller Closed-Loop Feedback Block Diagram\">\n  <defs>\n    <marker id=\"arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/>\n    </marker>\n  </defs>\n  <style>\n    .box{fill:var(--surface,#fff);stroke:#2563eb;stroke-width:2;rx:8}\n    .sbox{fill:var(--surface,#fff);stroke:#0d9488;stroke-width:2;rx:8}\n    .lbl{font:700 12px Inter,sans-serif;fill:currentColor}\n    .sub{font:500 10.5px Inter,sans-serif;fill:#64748b}\n    .ln{stroke:#2563eb;stroke-width:2;fill:none;marker-end:url(#arr)}\n  </style>\n  <!-- Input -->\n  <text x=\"14\" y=\"54\" class=\"lbl\">Desired θd</text>\n  <text x=\"14\" y=\"69\" class=\"sub\">(Reference)</text>\n  <line x1=\"88\" y1=\"62\" x2=\"124\" y2=\"62\" class=\"ln\"/>\n  <!-- Comparator -->\n  <circle cx=\"142\" cy=\"62\" r=\"16\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"142\" y=\"67\" text-anchor=\"middle\" class=\"lbl\">Σ</text>\n  <text x=\"116\" y=\"52\" class=\"lbl\">+</text>\n  <text x=\"150\" y=\"92\" class=\"lbl\">−</text>\n  <!-- Error arrow -->\n  <line x1=\"158\" y1=\"62\" x2=\"218\" y2=\"62\" class=\"ln\"/>\n  <text x=\"188\" y=\"52\" text-anchor=\"middle\" class=\"sub\">Error e</text>\n  <!-- Controller -->\n  <rect x=\"220\" y=\"38\" width=\"115\" height=\"48\" class=\"box\"/>\n  <text x=\"277\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Controller</text>\n  <text x=\"277\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Processor / PID)</text>\n  <line x1=\"335\" y1=\"62\" x2=\"373\" y2=\"62\" class=\"ln\"/>\n  <!-- Amplifier -->\n  <rect x=\"375\" y=\"38\" width=\"98\" height=\"48\" class=\"box\"/>\n  <text x=\"424\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Amplifier</text>\n  <text x=\"424\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Power Drive)</text>\n  <line x1=\"473\" y1=\"62\" x2=\"510\" y2=\"62\" class=\"ln\"/>\n  <!-- Actuator -->\n  <rect x=\"512\" y=\"38\" width=\"96\" height=\"48\" class=\"box\"/>\n  <text x=\"560\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Actuator</text>\n  <text x=\"560\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Motor)</text>\n  <line x1=\"608\" y1=\"62\" x2=\"642\" y2=\"62\" class=\"ln\"/>\n  <!-- Plant -->\n  <rect x=\"644\" y=\"38\" width=\"112\" height=\"48\" class=\"box\"/>\n  <text x=\"700\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Robot Joint</text>\n  <text x=\"700\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Link + Load)</text>\n  <!-- Output & Feedback Branch -->\n  <line x1=\"756\" y1=\"62\" x2=\"775\" y2=\"62\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"712\" y=\"25\" class=\"lbl\">Actual Output θ</text>\n  <path d=\"M 766 62 L 766 164 L 495 164\" class=\"ln\"/>\n  <!-- Sensor -->\n  <rect x=\"330\" y=\"140\" width=\"162\" height=\"48\" class=\"sbox\"/>\n  <text x=\"411\" y=\"161\" text-anchor=\"middle\" class=\"lbl\">Feedback Sensor</text>\n  <text x=\"411\" y=\"176\" text-anchor=\"middle\" class=\"sub\">Encoder / Tachometer / Pot</text>\n  <!-- Return to comparator -->\n  <path d=\"M 330 164 L 142 164 L 142 80\" class=\"ln\"/>\n  <text x=\"235\" y=\"154\" text-anchor=\"middle\" class=\"sub\">Measured θ (Negative Feedback)</text>\n</svg>",
            "caption": "Closed-Loop Feedback Controller Block Diagram (Final 2022 Q3-b): Error e = θ_d − θ_measured drives the controller, power amplifier, actuator, and robot joint, with an encoder/tachometer closing the negative feedback loop."
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "44:41",
          "title": "⭐ Chapter 2 Robotics (44:41) — Unimate Community · جامعة المنوفية",
          "url": "https://www.youtube.com/watch?v=ERnWEfiwSeM&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
          "note": "شرح عربي مطابق 100% لكتاب ومنهج د. طارق — يلم الفصل الثاني بالكامل (المحاور، التحويلات 4×4، الـ IK، وD-H) في 45 دقيقة!"
        },
        {
          "lang": "EN",
          "title": "D-H Frame Assignments of SCARA Robot — Mikko De Torres",
          "url": "https://www.youtube.com/watch?v=qtfmXrpXAOw",
          "note": "Direct SCARA D-H frame & parameter walkthrough matching Lec 8 Video 2."
        },
        {
          "lang": "EN",
          "title": "Denavit-Hartenberg Worked Examples — Angela Sodemann",
          "url": "https://www.youtube.com/watch?v=BuWMu59mfQI",
          "note": "Rapid hands-on practice filling D-H tables for exam readiness."
        },
        {
          "lang": "EN",
          "title": "6-Axis Articulated Robot D-H Parameters Tutorial — Chris Annin",
          "url": "https://www.youtube.com/watch?v=FNuiNmoqaZM",
          "note": "Clear 3D walkthrough of multi-DOF articulated arm D-H frames."
        },
        {
          "lang": "EN",
          "title": "[Past-Exam Bonus] Trajectory Planning: Cubic Polynomials — ThatsEngineering",
          "url": "https://www.youtube.com/watch?v=TXHM9xsRUkA",
          "note": "Covers cubic polynomial rest-to-rest trajectories (Final 2022 Q4 & Final 2025 Q4)."
        }
      ],
      "quiz": [
        {
          "q": "Why is a Cubic Polynomial (degree 3) chosen for a joint motion with given initial/final positions and initial/final velocities?",
          "qAr": "لماذا نختار معادلة تكعيبية (من الدرجة الثالثة) لحركة مفصل بمعلومية موقع وسرعة البداية والنهاية؟",
          "options": [
            "Because it has 2 coefficients",
            "Because 4 boundary conditions uniquely determine the 4 coefficients (c0, c1, c2, c3)",
            "Because acceleration becomes infinite",
            "Because it only works for prismatic joints"
          ],
          "correct": 1,
          "expEn": "Four boundary conditions (θ_i, θ̇_i, θ_f, θ̇_f) require 4 unknowns → a cubic polynomial θ(t) = c0 + c1·t + c2·t² + c3·t³.",
          "expAr": "لأن عندنا 4 شروط حدية (موقعين وسرعتين)، فنحتاج معادلة فيها 4 ثوابت مجهولة وهي المعادلة التكعيبية."
        },
        {
          "q": "For a rest-to-rest cubic trajectory from 30° to 50° in 4 seconds, what is the MAXIMUM velocity θ̇_max and when does it occur?",
          "qAr": "لحركة تكعيبية من السكون للسكون من 30° إلى 50° في 4 ثوانٍ، ما هي أقصى سرعة ومتى تحدث؟",
          "options": [
            "5.875°/s at t = 2 s",
            "7.5°/s at t = 2 s",
            "5.0°/s at t = 4 s",
            "15°/s at t = 1 s"
          ],
          "correct": 1,
          "expEn": "θ̇_max = 3(θ_f − θ_i)/(2 t_f) = 3(20)/(8) = 7.5°/s at midpoint t = t_f/2 = 2 s! (Remember: the handwritten 2025 solution mistakenly wrote 5.875.)",
          "expAr": "أقصى سرعة تحدث في منتصف الزمن (t = 2 s) وتساوي 3(20)/(2×4) = 7.5 درجة/ثانية."
        },
        {
          "q": "In a via-point trajectory, if the segment before a via-point has slope +10°/s and the segment after has slope +5°/s, what velocity should be assigned at that via-point?",
          "qAr": "في مسار ذي نقاط بينية، إذا كان ميل الفترة قبل النقطة +10°/s وبعدها +5°/s، ما السرعة المناسبة عند هذه النقطة؟",
          "options": [
            "0°/s",
            "+7.5°/s (average of both slopes)",
            "+15°/s",
            "−2.5°/s"
          ],
          "correct": 1,
          "expEn": "Both adjacent slopes have the SAME sign (+), so we average them: (10 + 5)/2 = +7.5°/s to maintain smooth continuous motion.",
          "expAr": "بما إن الميلين بنفس الإشارة (موجب)، نأخذ المتوسط (10+5)/2 = +7.5 درجة/ثانية للحفاظ على نعومة الحركة."
        },
        {
          "q": "In a via-point trajectory, if the slope changes from +5°/s to −2.5°/s at t = 2 s, what velocity should be assigned at t = 2 s?",
          "qAr": "إذا تغير الميل من +5°/s إلى −2.5°/s عند t = 2 s، ما السرعة المقترحة عند تلك اللحظة؟",
          "options": [
            "+1.25°/s",
            "0°/s",
            "+2.5°/s",
            "−5°/s"
          ],
          "correct": 1,
          "expEn": "Because the slope changes sign (direction reversal / local peak), setting v = 0°/s lets the joint come smoothly to rest before reversing.",
          "expAr": "لأن الميل غيّر إشارته (الذراع هيعكس اتجاهه)، بنخلي السرعة عند النقطة دي صفر عشان يقف بنعومة قبل ما يرجع."
        },
        {
          "q": "In the D-H table for a 3-DOF SCARA (RRP) robot with z0, z1 pointing UP and z2 pointing DOWN along the vertical quill d5, what is α_2 (row 1→2)?",
          "qAr": "في جدول D-H لروبوت SCARA حيث z0 و z1 لأعلى و z2 لأسفل، ما قيمة زاوية الالتواء α_2؟",
          "options": [
            "0°",
            "90°",
            "180°",
            "−90°"
          ],
          "correct": 2,
          "expEn": "To rotate z1 (pointing UP) so it aligns with z2 (pointing DOWN) about x2, we rotate by 180° → α_2 = 180°.",
          "expAr": "لأن z1 لأعلى و z2 لأسفل (عكس بعض تماماً)، نحتاج دوران 180° حول x2 إذن α_2 = 180°."
        },
        {
          "q": "In a robot closed-loop controller block diagram, what does the summing junction (comparator Σ) compute?",
          "qAr": "في مخطط دائرة التحكم المغلقة للروبوت، ماذا تحسب دائرة المقارنة (Comparator Σ)؟",
          "options": [
            "Sum of motor voltage and payload",
            "Error signal e = θ_desired − θ_measured",
            "Acceleration from position",
            "Ratio of gear teeth"
          ],
          "correct": 1,
          "expEn": "The comparator subtracts the negative-feedback sensor reading θ_measured from desired reference θ_d to generate the error signal e fed into the controller.",
          "expAr": "تحسب إشارة الخطأ (Error) وهي الفرق بين الموضع المطلوب والموضع الفعلي المقاس من الحساس: e = θ_d − θ_measured."
        }
      ]
    }
  ],
  "sections": [
    {
      "id": "sec1",
      "kind": "section",
      "badge": "Section / Lab 1",
      "shortTitle": "Sec 1: Raspberry Pi 4 Hardware",
      "shortTitleAr": "س1: مقدمة وهاردوير الراسبيري باي 4",
      "title": "Section & Lab 1: Robotics System Components & Raspberry Pi 4 Hardware Architecture",
      "titleAr": "السكشن والمعمل الأول: مكونات نظام الروبوت وهاردوير Raspberry Pi 4 وترقيم أطراف GPIO",
      "summary": "5 robotics lab components, Raspberry Pi SBC vs Arduino microcontroller, all 12 Raspberry Pi 4 board components, BCM vs BOARD GPIO numbering, Model B vs 400 specs, and the Hanback HBE-IoT Lab Kit.",
      "summaryAr": "مكونات نظام الروبوت الخمسة، الفرق بين Raspberry Pi كـ SBC و Arduino، مكونات بوردة Raspberry Pi 4 الـ 12، الفرق بين نظام الترقيم BCM و BOARD، ومكونات حقيبة المعمل Hanback.",
      "sources": [
        "Eng Heba Sec 1.pptx",
        "Sections(Eng Ahmed)/LAB_1.pdf",
        "lab_1.pdf",
        "new/sec 1.pdf (= ITR - Section 1.pdf)"
      ],
      "tags": [
        "Raspberry Pi 4",
        "SBC",
        "SoC",
        "PMIC",
        "CSI",
        "DSI",
        "GPIO",
        "BCM",
        "BOARD",
        "Hanback"
      ],
      "blocks": [
        {
          "title": "1. Robotics Lab Components & Why Raspberry Pi?",
          "titleAr": "1. مكونات نظام الروبوت ولماذا نستخدم Raspberry Pi؟",
          "en": "In the practical labs, a robotics system consists of <strong>5 key components</strong>: <em>Controllers, Sensors, Actuators, Power Conversion Unit, and User Interface</em>. Our course controller is the <strong>Raspberry Pi 4</strong> — a <strong>Single-Board Computer (SBC)</strong> running a full Linux OS (Raspberry Pi OS), programmed in Python, powered via <strong>5V USB-C</strong>.",
          "ar": "في المعمل بنستخدم <strong>Raspberry Pi 4</strong> كمتحكم رئيسي، وهو عبارة عن <strong>كمبيوتر كامل على بوردة واحدة (SBC)</strong> بيشتغل بنظام لينكس (Raspberry Pi OS) وبيتبرمج ببايثون (عكس الأردوينو اللي هو Microcontroller بس). بيتغذى بجهد <strong>5 فولت عبر USB-C</strong>."
        },
        {
          "title": "2. The 12 Hardware Components of Raspberry Pi 4 & GPIO Modes",
          "titleAr": "2. المكونات الـ 12 لبوردة Raspberry Pi 4 وأنظمة ترقيم GPIO",
          "en": "Know every port on the Raspberry Pi 4 board and the critical difference between <code>BCM</code> and <code>BOARD</code> GPIO numbering:",
          "ar": "احفظ وظيفة كل منفذ على بوردة الراسبيري باي والفرق بين <code>BCM</code> و <code>BOARD</code> لأنك هتستخدمهم في كل كود بايثون:",
          "table": {
            "headers": [
              "Component",
              "Function (EN)",
              "الوظيفة (AR)"
            ],
            "rows": [
              [
                "<strong>SoC</strong>",
                "System on Chip — largest silicon IC combining CPU + GPU.",
                "المعالج الرئيسي (يدمج CPU و GPU معاً)."
              ],
              [
                "<strong>RAM</strong>",
                "Volatile high-speed working memory (1, 2, 4, or 8 GB on Model B; 4 GB on Pi 400).",
                "ذاكرة عشوائية مؤقتة تفقد بياناتها عند فصل الكهرباء."
              ],
              [
                "<strong>PMIC</strong>",
                "Power Management IC converting 5V USB input into internal voltage rails.",
                "دائرة إدارة وتنظيم الطاقة الداخلية للبوردة."
              ],
              [
                "<strong>USB Ports</strong>",
                "<strong>Black</strong> = USB 2.0 · <strong>Blue</strong> = faster USB 3.0.",
                "المنافذ السوداء USB 2.0 والزرقاء USB 3.0 الأسرع."
              ],
              [
                "<strong>Ethernet / Wireless</strong>",
                "Wired LAN RJ-45 + built-in Wi-Fi &amp; Bluetooth.",
                "منفذ شبكة سلكي + واي فاي وبلوتوث مدمج."
              ],
              [
                "<strong>CSI / DSI</strong>",
                "<strong>CSI</strong> = Camera Serial Interface · <strong>DSI</strong> = Display Serial Interface.",
                "CSI لتوصيل الكاميرا، و DSI لتوصيل شاشة اللمس."
              ],
              [
                "<strong>Micro-HDMI &amp; 3.5mm AV</strong>",
                "Micro-HDMI = digital video+audio; 3.5mm = headphones/composite video.",
                "مخارج الشاشة والصوت."
              ],
              [
                "<strong>USB-C &amp; Micro-SD</strong>",
                "USB-C = 5V power input; Micro-SD = OS &amp; file storage.",
                "USB-C للباور وكارت الميموري لتخزين نظام التشغيل."
              ],
              [
                "<strong>40-Pin GPIO Header</strong>",
                "<strong>BOARD mode:</strong> physical pin position 1–40 (Pin 1=3.3V, Pin 2=5V, Pin 12=GPIO18).<br><strong>BCM mode:</strong> Broadcom SoC channel number (e.g., <code>GPIO17</code>, <code>GPIO18</code>).",
                "أطراف الدخل والخرج (40 بن): نظام <strong>BOARD</strong> بيرقّم حسب المكان الفيزيائي 1–40، ونظام <strong>BCM</strong> بيرقّم حسب رقم القناة داخل المعالج."
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Hanback Lab Kit (HBE-IoT Smart Pioneer Light — Eng Ahmed LAB 1)",
            "en": "The faculty lab uses the Hanback kit combining Raspberry Pi 4, Arduino ADK2560, 14\" TFT monitor, DC &amp; Stepper motors, Ultrasonic, Light, PIR, DHT11, Sound, Flame, Gas, Color sensors, RGB LED, ADC I/O, and 8-bit 24V PLC interface.",
            "ar": "في المعمل بتشتغل على حقيبة <strong>Hanback (HBE-IoT)</strong> اللي فيها راسبيري باي 4 وشاشة ومجموعة كاملة من الحساسات والمواتير جاهزة للتوصيل."
          }
        },
        {
          "id": "sec1-new-extras",
          "title": "3. 🆕 Missing Details from `sec 1.pdf`: Controller Definition, USB 2.0 vs. 3.0 & Full RPi 4 Specs",
          "titleAr": "3. 🆕 تفاصيل إضافية من ملف `sec 1.pdf`: تعريف المتحكم، مقارنة USB 2.0/3.0 ومواصفات RPi 4 الكاملة",
          "en": "Additional exam-relevant facts extracted from <code>sec 1.pdf</code> (27 slides, identical to <code>ITR - Section 1.pdf</code>).",
          "ar": "تفاصيل إضافية هامة مستخرجة من ملف <code>sec 1.pdf</code> (مطابق تماماً لـ <code>ITR - Section 1.pdf</code>).",
          "points": [
            {
              "head": "🎛️ Exact Closed-Loop Controller Definition (Slide 4)",
              "en": "<em>\"The device or algorithm that processes the sensor input and generates the control output. It compares the measured process variable to the desired set point and calculates the <strong>error signal</strong>. Based on this error signal, the controller generates the control.\"</em>",
              "ar": "<strong>المتحكم (Controller):</strong> جهاز أو خوارزمية تعالج قراءة الحساس وتقارن المتغير المقاس (Process Variable) بالقيمة المطلوبة (Set Point) لحساب <strong>إشارة الخطأ (Error Signal)</strong> وتوليد أمر التحكم."
            },
            {
              "head": "🖥️ RPi 4 Hardware Extras, Alternate GPIO Functions & Hanback Kit (Slides 7–11, 20, 23–26)",
              "en": "• <strong>14 Labeled RPi 4 Items:</strong> Includes <strong>PoE header</strong> (Power over Ethernet), dual <strong>Micro-HDMI 0 &amp; 1</strong> (supporting <code>2 × 4K</code> displays), <strong>Gigabit Ethernet</strong> (<code>1000 Mbps</code>), Broadcom <strong><code>BCM2711</code></strong> SoC, and PMIC <strong><code>MxL MXL7704-P4</code></strong> <em>(Slide 11 text mistakenly says \"micro USB\" leftover from Pi 3; Slide 18 correctly says USB Type-C)</em>.<br>• <strong>40-Pin Alternate Functions (Slide 20):</strong> <code>3.3V</code> (Pins 1, 17), <code>5V</code> (Pins 2, 4), <code>GND</code> (6, 9, 14, 20, 25, 30, 34, 39), <strong>I2C</strong> (<code>GPIO 2 SDA, GPIO 3 SCL</code>), <strong>UART</strong> (<code>GPIO 14 TXD, GPIO 15 RXD</code>), <strong>SPI0</strong> (<code>GPIO 10 MOSI, 9 MISO, 11 SCLK, 8 CE0, 7 CE1</code>), <strong>PWM/PCM</strong> (<code>GPIO 12, 13, 18, 19</code>).<br>• <strong>Hanback HBE-IoT Kit Extras:</strong> USB CAM, Level Buffer (between RPi 4 &amp; GPIO), Bluetooth link to Arduino ADK2560, <strong>PSD</strong> (IR distance sensor), <strong>BLE Module (LM35)</strong>, Variable Resistor, Button Switch, Buzzer, USB Hub, and Cloud ↔ Smartphone/PC link.",
              "ar": "• <strong>مواصفات RPi 4 الإضافية:</strong> منفذ <strong>PoE</strong>، منفذا <strong>Micro-HDMI</strong> (يدعمان شاشتين <code>4K</code>)، إيثيرنت <code>1000 Mbps</code>، معالج <code>BCM2711</code> وشريحة طاقة <code>MXL7704-P4</code>.<br>• <strong>الوظائف البديلة لدبابيس GPIO:</strong> بروتوكول I2C (<code>GPIO 2/3</code>)، وUART (<code>GPIO 14/15</code>)، وSPI0 (<code>GPIO 7–11</code>)، وPWM (<code>GPIO 12/13/18/19</code>).<br>• <strong>إضافات كيت Hanback:</strong> كاميرا USB، Level Buffer، بلوتوث، حساس PSD، وحدة BLE مع LM35، بازر، وربط سحابي."
            }
          ],
          "table": {
            "headers": [
              "Feature · الخاصية",
              "USB 2.0 (Black · أسود)",
              "USB 3.0 (Blue · أزرق)"
            ],
            "rows": [
              [
                "Transfer Rate · سرعة النقل",
                "<strong>480 Mbps</strong>",
                "<strong>4,800 Mbps</strong> (10× faster)"
              ],
              [
                "Data Transfer · اتجاه البيانات",
                "<strong>1-way</strong> (Half-duplex)",
                "<strong>Bi-directional</strong> (Full-duplex)"
              ],
              [
                "Release Year · سنة الإصدار",
                "<strong>2000</strong>",
                "<strong>2008</strong>"
              ],
              [
                "Connector Lines · عدد الخطوط",
                "<strong>4 lines</strong>",
                "<strong>8 lines</strong> <em>(slide value; 9 physical pins in spec)</em>"
              ]
            ]
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "title": "دليل المبتدئين لتركيب وتشغيل الراسبيري باي خطوة بخطوة — Electronics 4 All",
          "url": "https://www.youtube.com/watch?v=H0KXjoXJsWg",
          "note": "مقدمة عربية سريعة لمكونات Raspberry Pi 4 وتجهيز النظام."
        },
        {
          "lang": "AR",
          "title": "شرح Raspberry Pi للمبتدئين وأول مشروع عملي عبر GPIO — HasoubLinux",
          "url": "https://www.youtube.com/watch?v=rBBwQDGHUjY",
          "note": "فهم سريع لترقيم الـ 40-pin header وتشغيل أول كود بايثون."
        }
      ],
      "quiz": [
        {
          "q": "On a Raspberry Pi 4 board, what is the difference between the BLACK and BLUE USB ports?",
          "qAr": "في بوردة Raspberry Pi 4، ما الفرق بين منافذ USB السوداء والزرقاء؟",
          "options": [
            "Black = power only, Blue = audio",
            "Black = USB 2.0, Blue = faster USB 3.0",
            "Black = USB 3.0, Blue = USB 2.0",
            "No difference"
          ],
          "correct": 1,
          "expEn": "Black interior indicates USB 2.0 ports, while blue interior indicates higher-speed USB 3.0 ports.",
          "expAr": "المنافذ السوداء هي USB 2.0، والمنافذ الزرقاء هي USB 3.0 الأسرع."
        },
        {
          "q": "What do the CSI and DSI ribbon connectors on a Raspberry Pi 4 connect to?",
          "qAr": "ما وظيفة منفذي CSI و DSI على بوردة Raspberry Pi 4؟",
          "options": [
            "CSI = Camera, DSI = Display",
            "CSI = Current Sensor, DSI = DC Motor",
            "CSI = Audio, DSI = Ethernet",
            "CSI = SD Card, DSI = Power"
          ],
          "correct": 0,
          "expEn": "CSI = Camera Serial Interface (for Pi Camera); DSI = Display Serial Interface (for Pi Touch Display).",
          "expAr": "CSI هو منفذ الكاميرا، و DSI هو منفذ شاشة العرض باللمس."
        },
        {
          "q": "Which GPIO numbering mode refers to the physical pin position (1 through 40) on the header?",
          "qAr": "أي نظام ترقيم لـ GPIO يشير إلى رقم المكان الفيزيائي للطرف على البوردة (من 1 إلى 40)؟",
          "options": [
            "GPIO.BCM",
            "GPIO.BOARD",
            "GPIO.SOC",
            "GPIO.PWM"
          ],
          "correct": 1,
          "expEn": "GPIO.BOARD uses physical header pin numbers 1..40, whereas GPIO.BCM uses the Broadcom processor GPIO channel numbers.",
          "expAr": "نظام GPIO.BOARD يعتمد على الترتيب الفيزيائي للبنات (1 إلى 40)، بينما BCM يعتمد على أرقام قنوات المعالج."
        },
        {
          "q": "What is the role of the PMIC on the Raspberry Pi 4?",
          "qAr": "ما وظيفة شريحة PMIC على بوردة Raspberry Pi 4؟",
          "options": [
            "Stores the Linux OS",
            "Power Management IC converting 5V USB input into internal voltage rails",
            "Drives stepper motors directly",
            "Measures temperature"
          ],
          "correct": 1,
          "expEn": "PMIC (Power Management IC) regulates the incoming 5V USB-C supply into the multiple voltages required by the SoC, RAM, and peripherals.",
          "expAr": "هي دائرة إدارة الطاقة المسؤولة عن تحويل جهد الدخل 5 فولت للجهود الداخلية اللازمة لتشغيل البوردة."
        },
        {
          "q": "Where is the Raspberry Pi OS stored, and what power input port does Raspberry Pi 4 use?",
          "qAr": "أين يُخزن نظام تشغيل الراسبيري باي، وما منفذ الطاقة المستخدم في Raspberry Pi 4؟",
          "options": [
            "In RAM; Ethernet port",
            "On a Micro-SD card; 5V USB Type-C port",
            "On USB 2.0; 3.5mm jack",
            "Inside PMIC; Micro-HDMI"
          ],
          "correct": 1,
          "expEn": "Raspberry Pi OS lives on the Micro-SD card, and Pi 4 is powered by 5V via its USB Type-C port.",
          "expAr": "النظام يُخزن على كارت Micro-SD، وتتغذى البوردة بجهد 5 فولت عبر منفذ USB Type-C."
        }
      ]
    },
    {
      "id": "sec2",
      "kind": "section",
      "badge": "Section / Lab 2",
      "shortTitle": "Sec 2: Linux, LED & Push Button",
      "shortTitleAr": "س2: إعداد اللينكس والليد والمفتاح",
      "title": "Section & Lab 2: Headless Raspberry Pi Setup, Terminal Commands, LED Output & Push-Button Input",
      "titleAr": "السكشن والمعمل الثاني: تثبيت النظام والـ SSH/VNC، أوامر اللينكس، تشغيل LED وقراءة Push Button",
      "summary": "Headless RPi setup (Imager, static IP in cmdline.txt, ssh file, PuTTY, RealVNC), essential terminal commands, LED resistor calculation (100 Ω), pull-up vs pull-down switches, and RPi.GPIO Python code.",
      "summaryAr": "تجهيز الراسبيري باي بدون شاشة (Imager، IP ثابت في cmdline.txt، ملف ssh، PuTTY و VNC)، أوامر التيرمينال، حساب مقاومة الليد (100 أوم)، مقاومات السحب Pull-Up و Pull-Down، وأكواد RPi.GPIO.",
      "sources": [
        "Eng Heba Sec 2.pptx",
        "Sections(Eng Ahmed)/LAB_2.pdf",
        "sec 2 (1).pdf",
        "sec_codes.pdf (Codes 2A, 2B)",
        "new/sec 2.pdf (= ITR - Section 2.pdf)"
      ],
      "tags": [
        "SSH",
        "PuTTY",
        "RealVNC",
        "cmdline.txt",
        "pinout",
        "nano",
        "LED resistor",
        "pull-up",
        "pull-down",
        "RPi.GPIO"
      ],
      "blocks": [
        {
          "title": "1. Headless Setup Workflow & Essential Linux Commands",
          "titleAr": "1. خطوات تشغيل الراسبيري باي (Headless) وأوامر اللينكس الأساسية",
          "en": "1. Flash OS via <strong>Raspberry Pi Imager</strong>.<br>2. Edit <code>cmdline.txt</code> in the boot partition (using Notepad++) to set a <strong>static IP</strong>.<br>3. Create an empty extensionless file named <code>ssh</code> in boot partition.<br>4. Connect via <strong>PuTTY</strong> (SSH) → run <code>sudo raspi-config</code> to enable VNC.<br>5. Open desktop remotely with <strong>RealVNC Viewer</strong>.",
          "ar": "خطوات التشغيل عن بُعد من اللابتوب: 1) حرق النظام بـ Raspberry Pi Imager. 2) إضافة Static IP في ملف <code>cmdline.txt</code>. 3) إنشاء ملف فاضي اسمه <code>ssh</code> بدون امتداد. 4) الدخول بـ PuTTY وتفعيل VNC من <code>sudo raspi-config</code>. 5) الفتح ببرنامج RealVNC Viewer.",
          "table": {
            "headers": [
              "Command",
              "Action (EN)",
              "الوظيفة (AR)"
            ],
            "rows": [
              [
                "<code>pinout</code>",
                "Displays visual 40-pin GPIO diagram in terminal.",
                "يعرض خريطة أطراف الـ GPIO الـ 40 مباشرة في التيرمينال."
              ],
              [
                "<code>pwd</code> / <code>ls</code>",
                "Print working directory / list files in current folder.",
                "يعرض المسار الحالي / يعرض قائمة الملفات."
              ],
              [
                "<code>cd</code> / <code>cd Desktop</code>",
                "Go to home directory / enter Desktop folder.",
                "الانتقال للمجلد الرئيسي أو مجلد سطح المكتب."
              ],
              [
                "<code>nano file.py</code>",
                "Create/edit Python script (save: <code>Ctrl+X</code> → <code>Y</code> → <code>Enter</code>).",
                "إنشاء وتعديل ملف بايثون."
              ],
              [
                "<code>sudo python file.py</code>",
                "Run Python GPIO script with root privileges.",
                "تشغيل كود البايثون بصلاحيات التحكم في الهاردوير."
              ]
            ]
          }
        },
        {
          "title": "2. LED Resistor Formula & Push-Button Pull-Up / Pull-Down Logic",
          "titleAr": "2. حساب مقاومة الليد + منطق Pull-Up و Pull-Down للمفتاح",
          "en": "LEDs drop <code>V<sub>LED</sub> ≈ 1.2–3.6 V</code> at rated current <code>I = 20 mA</code>. For a 4-leg tactile push button, legs <code>A–D</code> are internally shorted and <code>B–C</code> are internally shorted; pressing bridges them.",
          "ar": "لازم نوصل مقاومة حماية على التوالي مع الليد عشان ما يتحرقش. وفي المفتاح ذو الـ 4 أرجل، كل رجلين متقابلتين متصلتين داخلياً والضغط بيوصل الطرفين ببعض.",
          "formulas": [
            {
              "label": "LED Current-Limiting Resistor Calculation",
              "html": "R = <span class=\"frac\"><span class=\"num\">V<sub>supply</sub> − V<sub>LED</sub></span><span class=\"den\">I</span></span> = <span class=\"frac\"><span class=\"num\">5 − 3</span><span class=\"den\">20 × 10<sup>−3</sup></span></span> = <b>100 Ω</b>",
              "ar": "<strong>Pull-Up (<code>GPIO.PUD_UP</code>):</strong> الوضع العادي (غير مضغوط) = <strong>HIGH</strong>، وعند الضغط (يتوصل بـ GND) = <strong>LOW</strong>.<br><strong>Pull-Down (مقاومة 10kΩ للـ GND):</strong> غير مضغوط = <strong>LOW</strong>، وعند الضغط = <strong>HIGH</strong>."
            }
          ],
          "code": {
            "title": "Code 2B — Button-Controlled LED (BCM: LED=21, SW=15, Pull-Up)",
            "text": "import RPi.GPIO as GPIO\n\nled_pin = 21\nsw_pin = 15\nGPIO.setmode(GPIO.BCM)\nGPIO.setwarnings(False)\nGPIO.setup(sw_pin, GPIO.IN, pull_up_down=GPIO.PUD_UP)\nGPIO.setup(led_pin, GPIO.OUT, initial=GPIO.LOW)\n\ntry:\n    while True:\n        if GPIO.input(sw_pin) == GPIO.LOW:   # Pressed (active LOW)\n            GPIO.output(led_pin, GPIO.HIGH)\n        else:\n            GPIO.output(led_pin, GPIO.LOW)\nexcept KeyboardInterrupt:  # Fixed! Slides had lowercase 'keyboardInterrupt'\n    GPIO.cleanup()"
          },
          "callout": {
            "type": "warn",
            "title": "Slide Typo Alert · تنبيه خطأ في السلايدز",
            "en": "Original slides (<code>Sec 2</code> Slide 15 &amp; <code>LAB_2.pdf</code> p.25) wrote <code>except keyboardInterrupt:</code> with a lowercase <code>k</code> — Python is case-sensitive and requires <code>KeyboardInterrupt</code>! (Also Code 2A toggles GPIO18 HIGH for 5 s then LOW.)",
            "ar": "في السلايدز الأصلية مكتوبة <code>keyboardInterrupt</code> بحرف صغير، وده يعمل NameError في بايثون! الصح <code>KeyboardInterrupt</code> بحرف K كبير."
          }
        },
        {
          "id": "sec2-new-extras",
          "title": "3. 🆕 Missing Details from `sec 2.pdf`: Exact Headless IPs, Full Code 2A & Exact Slide Bugs",
          "titleAr": "3. 🆕 تفاصيل إضافية من `sec 2.pdf`: عناوين الـ IP الكاملة، كود LED 2A، وتصحيح أخطاء السلايدات",
          "en": "Exact headless networking parameters, complete LED script (Code 2A), pull-down circuit details, and confirmed slide syntax bugs from <code>sec 2.pdf</code>.",
          "ar": "عناوين الشبكة الدقيقة لتشغيل الراسبيري بدون شاشة، وكود إضاءة الـ LED الكامل، والأخطاء الفعلية في السلايدات.",
          "points": [
            {
              "head": "🌐 Exact Headless IP, PuTTY & VNC Values (Slides 6–14)",
              "en": "• <strong>RPi Imager Customisation:</strong> Username <code>raspberrypi</code>, Locale <code>Africa/Cairo</code>, Services → <strong>Enable SSH</strong>.<br>• <strong><code>cmdline.txt</code> appended IP:</strong> <code>ip=192.168.137.2</code>.<br>• <strong>PC Ethernet IPv4:</strong> IP = <code>192.168.137.1</code>, Subnet Mask = <code>255.255.255.0</code>.<br>• <strong>PuTTY SSH:</strong> Host <code>192.168.137.2</code>, <strong>Port <code>22</code></strong>, user <code>pi</code>.<br>• <strong><code>raspi-config</code>:</strong> Choose <strong><code>3 Interface Options</code></strong> to enable VNC/SPI → connect via <strong>RealVNC Viewer</strong> to <code>192.168.137.2</code>.",
              "ar": "• <strong>ملف <code>cmdline.txt</code>:</strong> نضيف <code>ip=192.168.137.2</code>.<br>• <strong>إعدادات كارت شبكة اللابتوب:</strong> IP = <code>192.168.137.1</code> وSubnet Mask = <code>255.255.255.0</code>.<br>• <strong>PuTTY:</strong> العنوان <code>192.168.137.2</code> على <strong>Port 22</strong>، ثم من <code>raspi-config</code> نختار <strong><code>3 Interface Options</code></strong> لتفعيل VNC."
            },
            {
              "head": "🔌 Pull-Down Schematic & Homework Task (Slides 24, 26)",
              "en": "• Slide 24 shows a <strong>two-resistor pull-down circuit</strong> (<code>+5V → Switch → 10kΩ pull-down to GND</code> PLUS a <code>10kΩ</code> series resistor to the digital input pin).<br>• <strong>Slide 26 Homework Task:</strong> <em>\"LED ON-OFF with one button using one click in push button\"</em> (solved in Section 3).",
              "ar": "• رسمة Pull-Down في سلايد 24 تستخدم مقاومتين <code>10kΩ</code> (واحدة للأرضي وأخرى على التوالي لمدخل الدبوس).<br>• <strong>تاسك سلايد 26:</strong> تشغيل وإطفاء LED بزر واحد بضغطة واحدة (محلول في سكشن 3)."
            }
          ],
          "code": {
            "title": "Code 2A — Basic LED ON (5s) then OFF (sec 2.pdf Slides 20–21)",
            "text": "import RPi.GPIO as GPIO\nimport time\n\nGPIO.setmode(GPIO.BCM)\nGPIO.setwarnings(False)\nGPIO.setup(18, GPIO.OUT)\n\nprint(\"LED ON\")\nGPIO.output(18, GPIO.HIGH)\ntime.sleep(5)\nprint(\"LED off\")\nGPIO.output(18, GPIO.LOW)\nGPIO.cleanup()"
          },
          "callout": {
            "type": "warn",
            "title": "⚠️ Exact Confirmed Typos in `sec 2.pdf` (Exam & Lab Traps!)",
            "en": "• <strong>Code 2B (Slide 25):</strong> Literally wrote <code>except keyboard.Interrupt:</code> — BOTH lowercase <code>k</code> <strong>AND an erroneous dot <code>.</code></strong>! Must be <code>except KeyboardInterrupt:</code>.<br>• <strong>Linux Case-Sensitivity Typos:</strong> Slides 12 &amp; 16 wrote <code>Sudo</code>, <code>Pwd</code>, <code>Cd Desktop</code> (Linux requires lowercase <code>sudo</code>, <code>pwd</code>, <code>cd</code>) and Slide 22 wrote <code>Ctrl + y</code> instead of just <code>Y</code> in nano.<br>• <strong>Pin/Resistor Mismatch:</strong> Slide 18 schematic shows <code>330 Ω</code> on <code>GPIO 21</code>, Slide 19 calculates <code>(5−3)/20mA = 100 Ω</code>, while Slide 21 code uses <code>GPIO 18</code>.",
            "ar": "• <strong>خطأ Code 2B (سلايد 25):</strong> مكتوب حرفياً <code>except keyboard.Interrupt:</code> (حرف <code>k</code> صغير + <strong>نقطة زائدة!</strong>) والصحيح <code>except KeyboardInterrupt:</code>.<br>• <strong>أخطاء لينكس:</strong> السلايدات كتبت <code>Sudo / Pwd / Cd</code> بحروف كبيرة رغم أن لينكس حساس لحالة الأحرف (يجب كتابتها lowercase)."
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "title": "التحكم في دبابيس الراسبيري باي GPIO من البداية للاحتراف — Arabic Developer",
          "url": "https://www.youtube.com/watch?v=QE7UJF9Ulk4",
          "note": "شرح عربي لـ GPIO.BCM و GPIO.BOARD وتشغيل الليدات والأزرار ببايثون."
        },
        {
          "lang": "EN",
          "title": "Raspberry Pi Lesson 6: GPIO Inputs, Pull-Up & Pull-Down Resistors — Paul McWhorter",
          "url": "https://www.youtube.com/watch?v=0OYtR8UdZQk",
          "note": "Exact explanation of floating pins, PUD_UP, PUD_DOWN & Active-Low buttons."
        },
        {
          "lang": "EN",
          "title": "Raspberry Pi Lesson 30: Control LEDs with Buttons on GPIO Pins — Paul McWhorter",
          "url": "https://www.youtube.com/watch?v=9X5z2lxe8Vs",
          "note": "Hands-on Python wiring for LED + Push Button matching Lab 2."
        }
      ],
      "quiz": [
        {
          "q": "What empty file (with no extension) must be placed in the Raspberry Pi boot partition to enable headless SSH?",
          "qAr": "ما اسم الملف الفارغ (بدون امتداد) الذي يوضع في قسم boot لتفعيل SSH؟",
          "options": [
            "vnc.txt",
            "ssh",
            "cmdline.py",
            "putty.conf"
          ],
          "correct": 1,
          "expEn": "Creating an empty file named `ssh` (with no file extension) in the boot partition tells Raspberry Pi OS to enable the SSH server on boot.",
          "expAr": "إنشاء ملف فارغ باسم ssh بدون أي امتداد داخل الـ boot يفعّل خدمة SSH تلقائياً."
        },
        {
          "q": "Which Linux terminal command displays a visual map of the Raspberry Pi's 40-pin GPIO header?",
          "qAr": "أي أمر في تيرمينال لينكس يعرض خريطة أطراف الـ GPIO الـ 40؟",
          "options": [
            "ls -gpio",
            "pinout",
            "pwd",
            "nano gpio"
          ],
          "correct": 1,
          "expEn": "Running `pinout` prints the full 40-pin header diagram with both physical BOARD and BCM GPIO numbers.",
          "expAr": "الأمر pinout يعرض رسمة كاملة للـ 40 بن بأرقام BOARD و BCM."
        },
        {
          "q": "Using V_supply = 5V, V_LED = 3V, and I = 20 mA, what current-limiting resistor value is calculated in Lab 2?",
          "qAr": "عندما يكون جهد المصدر 5 فولت وجهد الليد 3 فولت والتيار 20 مللي أمبير، ما قيمة المقاومة المحسوبة في المعمل؟",
          "options": [
            "10 Ω",
            "100 Ω",
            "1000 Ω",
            "250 Ω"
          ],
          "correct": 1,
          "expEn": "R = (5 − 3) / (20 × 10⁻³) = 2 / 0.02 = 100 Ω.",
          "expAr": "R = (5 - 3) / 0.02 = 100 أوم."
        },
        {
          "q": "When a push button is configured with `GPIO.PUD_UP` and connected to GND, what does `GPIO.input(sw_pin)` return when the button is PRESSED?",
          "qAr": "عند ضبط المفتاح على GPIO.PUD_UP وتوصيله بالأرضي، ماذا ترجع GPIO.input عند الضغط على المفتاح؟",
          "options": [
            "GPIO.HIGH (1)",
            "GPIO.LOW (0)",
            "3.3",
            "None"
          ],
          "correct": 1,
          "expEn": "With an internal pull-up resistor, the pin idles HIGH and drops to GPIO.LOW (0) when pressed to GND.",
          "expAr": "في وضع Pull-Up يكون الطرف HIGH في الوضع العادي، وعند الضغط يتصل بالأرضي فيقرأ GPIO.LOW."
        },
        {
          "q": "What Python bug existed in the original Lab 2 & Sec 2 slide code for exiting the while loop?",
          "qAr": "ما هو الخطأ البرمجي الموجود في كود السلايدز الأصلية للسكشن الثاني عند الخروج من الحلقة؟",
          "options": [
            "Missing import time",
            "Writing `except keyboardInterrupt:` with lowercase `k` instead of `KeyboardInterrupt`",
            "Using GPIO.BCM instead of BOARD",
            "Using == instead of ="
          ],
          "correct": 1,
          "expEn": "Python exception names are case-sensitive: it must be `except KeyboardInterrupt:` with a capital K.",
          "expAr": "تمت كتابة keyboardInterrupt بحرف k صغير بدلاً من KeyboardInterrupt بحرف كبير."
        }
      ]
    },
    {
      "id": "sec3",
      "kind": "section",
      "badge": "Section / Lab 3",
      "shortTitle": "Sec 3: Toggle, Traffic & LDR",
      "shortTitleAr": "س3: زر التبديل وإشارة المرور والضوء",
      "title": "Section & Lab 3: One-Button Toggle (RPi.GPIO & MicroPython/Wokwi), Traffic Lights & Light Sensor (LDR)",
      "titleAr": "السكشن والمعمل الثالث: مفتاح الـ Toggle (بايثون و MicroPython/Wokwi)، إشارة المرور، وحساس الضوء (LDR)",
      "summary": "Debounced vs non-debounced single-button LED toggle (RPi.GPIO & Pi Pico MicroPython on Wokwi), 3-LED traffic lights sequence, LDR inverse resistance characteristic, BC547 dark-detector circuit, and digital light sensor code.",
      "summaryAr": "تبديل حالة الليد بضغطة واحدة مع حل مشكلة الضغط المستمر (Wokwi MicroPython)، مشروع إشارة المرور، خاصية المقاومة الضوئية LDR، دائرة ترانزستور BC547، وكود حساس الضوء الرقمي.",
      "sources": [
        "Eng Heba Sec 3.pptx",
        "Sections(Eng Ahmed)/LAB_3.pdf",
        "lab_3.pdf",
        "sec_codes.pdf (Codes 3A–3C)",
        "new/sec 3.pdf (= ITR - Section 3.pdf)"
      ],
      "tags": [
        "toggle",
        "debounce",
        "MicroPython",
        "Wokwi",
        "Pi Pico",
        "traffic light",
        "LDR",
        "BC547",
        "LM393"
      ],
      "blocks": [
        {
          "title": "1. One-Button Toggle (RPi.GPIO vs. Debounced MicroPython on Wokwi)",
          "titleAr": "1. تبديل حالة الليد بضغطة زر واحدة (وحل مشكلة استمرار الضغط)",
          "en": "Pressing a single button once turns the LED ON; pressing again turns it OFF (<code>led_state = not led_state</code>). A naive <code>time.sleep(0.5)</code> loop re-toggles continuously if you hold the button! The <strong>MicroPython (Pi Pico / Wokwi)</strong> solution uses a <code>button_pressed</code> edge-detection flag so each press triggers only ONCE until released.",
          "ar": "فكرة الـ Toggle إن كل ضغطة تعكس حالة الليد. لو استخدمت <code>delay(0.5)</code> بس، فلو فضلت ضاغط على الزر الليد هيفضل ينور ويطفي! عشان كده كود <strong>MicroPython على Wokwi</strong> استخدم متغير <code>button_pressed</code> يضمن إن التبديل يحصل مرة واحدة بس مع كل ضغطة.",
          "code": {
            "title": "Code 3B — Debounced Edge-Triggered Toggle (MicroPython / Pi Pico on Wokwi)",
            "text": "from machine import Pin\nimport time\n\nled = Pin(22, Pin.OUT)\nbutton = Pin(6, Pin.IN, Pin.PULL_UP)\nled_state = False\nbutton_pressed = False\n\nwhile True:\n    input_state = button.value()          # 0 when pressed, 1 when released\n    if input_state == 0 and not button_pressed:\n        led_state = not led_state\n        led.value(led_state)\n        button_pressed = True             # Lock until released!\n    elif input_state == 1 and button_pressed:\n        button_pressed = False            # Ready for next click\n    time.sleep(0.1)"
          },
          "callout": {
            "type": "warn",
            "title": "3 Slide Bugs in RPi.GPIO Toggle (Code 3A) · 3 أخطاء في كود السلايد 3A",
            "en": "The original slide wrote <code>if led_state == ture:</code> (typo for <code>True</code>), <code>Pin_led</code> (capital P mismatch with <code>pin_led</code>), and <code>keyboardInterrupt</code> (lowercase k).",
            "ar": "في سلايد كود 3A كان فيه 3 أخطاء إملائية: <code>ture</code> بدل <code>True</code>، و <code>Pin_led</code> بدل <code>pin_led</code>، و <code>keyboardInterrupt</code> بحرف صغير."
          }
        },
        {
          "title": "2. Traffic Lights Sequence (Code 3C) & Light Sensor (LDR Module)",
          "titleAr": "2. إشارة المرور (Code 3C) + حساس الضوء (LDR)",
          "en": "• <strong>Traffic Lights (BCM pins Red=9, Yellow=10, Green=11):</strong> Cycles infinitely: <strong>Red only (3 s)</strong> → <strong>Red + Yellow (2 s)</strong> → <strong>Green only (5 s)</strong>.<br>• <strong>LDR (Light Dependent Resistor):</strong> Photoelectric device converting photons to electrical change: <strong>Light ↑ ⇒ Resistance ↓</strong>; <strong>Light ↓ (Dark) ⇒ Resistance ↑</strong>.<br>• <strong>Standalone Circuit:</strong> Uses NPN transistor <code>BC547</code>, <code>47kΩ</code> bias resistor (or <code>10kΩ</code> pot), <code>470Ω</code> LED resistor.<br>• <strong>Breakout Module:</strong> 4-pin (<code>VCC, GND, DO, AO</code>) or 3-pin (<code>VCC, GND, DO</code>) with onboard <code>LM393</code> comparator + blue threshold potentiometer.",
          "ar": "• <strong>إشارة المرور:</strong> بتستخدم أطراف BCM (أحمر 9، أصفر 10، أخضر 11) بالترتيب: أحمر فقط (3 ثوانٍ) ← أحمر+أصفر (ثانيتان) ← أخضر فقط (5 ثوانٍ).<br>• <strong>حساس الضوء LDR:</strong> مقاومته <strong>عكسية مع الضوء</strong> (ضوء زيادة ← مقاومة أقل؛ ظلام ← مقاومة أكبر). الموديول الجاهز فيه مقارن <code>LM393</code> ومقاومة زرقاء لضبط حساسية المخرج الرقمي <code>DO</code>.",
          "code": {
            "title": "Light Sensor Code (Present in LAB_3.pdf p.14 & Sec 3 Slide 13 — Omitted from sec_codes.pdf!)",
            "text": "import RPi.GPIO as GPIO\nfrom time import sleep\n\nlightsensor_PIN = 7   # Note: Wiring table on slide 11 used GPIO18!\nled_pin = 8\nGPIO.setmode(GPIO.BCM)\nGPIO.setup(lightsensor_PIN, GPIO.IN)\nGPIO.setup(led_pin, GPIO.OUT)\n\nwhile True:\n    light_state = GPIO.input(lightsensor_PIN)\n    if light_state == GPIO.LOW:\n        GPIO.output(led_pin, GPIO.HIGH)\n        print(\"led off\")   # Slide uses active-low / inverted print note\n    else:\n        GPIO.output(led_pin, GPIO.LOW)\n        print(\"led on\")"
          }
        },
        {
          "id": "sec3-new-extras",
          "title": "3. 🆕 Missing Content from `sec 3.pdf`: Toggle Flowchart, Full Codes 3A & 3C, Light-Activated BC547 & Alarm Task",
          "titleAr": "3. 🆕 محتوى ناقص من `sec 3.pdf`: فلو شارت الـ Toggle، الكود 3A و3C، دائرة BC547 المضيئة وتاسك الإنذار",
          "en": "Complete missing code blocks, exact Wokwi link, hardware circuit difference, and the missing Light Sensor Alarm task from <code>sec 3.pdf</code>.",
          "ar": "الأكواد الكاملة الناقصة، رابط Wokwi المباشر، الفارق المهم في دائرة الترانزستور BC547، وتاسك دائرة الإنذار بحساس الضوء.",
          "points": [
            {
              "head": "🔀 Toggle Flowchart & Exact Wokwi Pico URL (Slides 3, 5–6)",
              "en": "• <strong>Flowchart:</strong> <code>Start → led_state=False → Read sw_state → If HIGH (loop) / If LOW → led_state = NOT led_state → If True (LED ON) else (LED OFF) → Delay 0.5s → loop</code>.<br>• <strong>Official Wokwi MicroPython Starter Link:</strong> <code>https://wokwi.com/projects/new/micropython-pi-pico</code> (Pico wiring: <code>GP22 → LED+R → GND</code>; <code>GP6 → Button → GND</code>).",
              "ar": "• <strong>مخطط الـ Toggle:</strong> يبدأ بـ <code>False</code>، يقرأ الزر؛ عند <code>LOW</code> يعكس الحالة ويحدث الـ LED ثم ينتظر <code>0.5s</code> لمنع الارتداد.<br>• <strong>رابط Wokwi الرسمي:</strong> <code>https://wokwi.com/projects/new/micropython-pi-pico</code> (توصيل <code>GP22</code> للـ LED و<code>GP6</code> للزر)."
            },
            {
              "head": "💡 Hardware Variant Alert: `sec 3.pdf` Slide 12 Light-Activated BC547 Circuit",
              "en": "Whereas the dark-detector puts the LDR on the bottom leg, <strong><code>sec 3.pdf</code> Slide 12</strong> shows a <strong>LIGHT-activated circuit</strong> with:<br>• <strong>Supply:</strong> <code>9V</code> battery · <strong><code>LDR</code> on TOP</strong> (<code>+9V</code> to Base of <code>Q1 = BC547</code>)<br>• <strong><code>R2 = 100kΩ</code> potentiometer</strong> on bottom (Base to GND for threshold)<br>• <strong><code>R1 = 390Ω</code></strong> + <code>2V</code> LED in Collector leg → More light ⇒ <code>R_LDR ↓</code> ⇒ <code>V_B ↑</code> ⇒ <code>Q1</code> ON ⇒ LED lights up!",
              "ar": "<strong>انتبه للفرق في دائرة سلايد 12:</strong> الـ <strong>LDR متصل بالأعلى</strong> (مع <code>+9V</code>) ومقاومة متغيرة <code>100kΩ</code> بالأسفل (مع الأرضي) ومقاومة <code>390Ω</code> مع LED 2V على المجمع لـ <code>BC547</code> — فتعمل الدائرة <strong>كمكشف ضوء (تضيء مع الضوء)</strong> عكس دائرة كشف الظلام!"
            },
            {
              "head": "🚨 Missing Homework Task (Slide 14): Light Sensor Alarm Circuit",
              "en": "<strong>Task:</strong> <em>\"Alarm circuit by using light sensor\"</em>.<br><strong>Block Diagram:</strong> <code>Light Sensor (3-pin digital module, INPUT)</code> → <code>Raspberry Pi</code> → TWO outputs: <strong><code>YL-44 Active Buzzer</code></strong> + <strong><code>LED</code></strong> (both trigger HIGH when light threshold trips).",
              "ar": "<strong>تاسك سلايد 14 (كان ناقصاً تماماً):</strong> دائرة إنذار بحساس الضوء — <code>حساس الضوء (مدخل)</code> → <code>الراسبيري باي</code> → مخرجان معاً: <strong>بازر <code>YL-44</code> + <code>LED</code></strong>."
            }
          ],
          "code": {
            "title": "Fixed Code 3A (Toggle) & Code 3C (Traffic Lights 3s/2s/5s) — sec 3.pdf Slides 4, 8–9",
            "text": "# --- Code 3A: One-Button Toggle (Fixed from Slide 4 typos: ture, Pin_led, keyboardInterrupt) ---\nimport RPi.GPIO as GPIO, time\npin_led, pin_sw = 21, 15\nGPIO.setmode(GPIO.BCM); GPIO.setwarnings(False)\nGPIO.setup(pin_sw, GPIO.IN, pull_up_down=GPIO.PUD_UP)\nGPIO.setup(pin_led, GPIO.OUT, initial=GPIO.LOW)\nled_state = False\ntry:\n    while True:\n        if GPIO.input(pin_sw) == GPIO.LOW:\n            led_state = not led_state\n            GPIO.output(pin_led, GPIO.HIGH if led_state else GPIO.LOW)\n            print(\"led ON\" if led_state else \"led OFF\")\n            time.sleep(0.5)\nexcept KeyboardInterrupt:\n    GPIO.cleanup()\n\n# --- Code 3C: Traffic Lights Sequence (Red 3s -> Red+Yellow 2s -> Green 5s) ---\n# Pins: red_led=9, yellow_led=10, green_led=11 (all GPIO.OUT, initial=GPIO.LOW)\n# Loop: (H,L,L) sleep(3) -> (H,H,L) sleep(2) -> (L,L,H) sleep(5)"
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "title": "Raspberry Pi Robotics | Python GPIO #2 — شرح بالعربي (Prof Noureddine Bahi)",
          "url": "https://www.youtube.com/watch?v=-YdxUAdvy94",
          "note": "شرح عربي لبرمجة المداخل والمخارج ومنطق التحكم بالـ GPIO في بايثون."
        },
        {
          "lang": "EN",
          "title": "LDR Light Sensor Using Raspberry Pi in Wokwi Simulator — SR TECH LEARN",
          "url": "https://www.youtube.com/watch?v=lnDfK9Nx9fI",
          "note": "Direct Wokwi simulator walkthrough matching Lab 3 LDR + MicroPython exercises."
        },
        {
          "lang": "EN",
          "title": "Connecting an LDR Light Sensor to Raspberry Pi Pico — IoTDevBoards",
          "url": "https://www.youtube.com/watch?v=XKULa-zw9Ks",
          "note": "Quick voltage-divider + LDR reading tutorial."
        }
      ],
      "quiz": [
        {
          "q": "How does the electrical resistance of an LDR (Light Dependent Resistor) change as light intensity INCREASES?",
          "qAr": "كيف تتغير مقاومة حساس الضوء (LDR) عند زيادة شدة الإضاءة؟",
          "options": [
            "Resistance increases",
            "Resistance decreases",
            "Resistance stays constant",
            "Resistance becomes negative"
          ],
          "correct": 1,
          "expEn": "LDR resistance is inversely proportional to light intensity: Light ↑ ⇒ R_LDR ↓; Dark ⇒ R_LDR ↑.",
          "expAr": "العلاقة عكسية: كلما زادت الإضاءة تقل مقاومة الـ LDR، وفي الظلام تزداد مقاومتها جداً."
        },
        {
          "q": "In Code 3C (Traffic Lights), what is the exact timing sequence of Red, Yellow, and Green LEDs?",
          "qAr": "في كود إشارة المرور (Code 3C)، ما هو الترتيب الزمني الصحيح لإضاءة الليدات؟",
          "options": [
            "Green 3s → Yellow 2s → Red 5s",
            "Red (3s) → Red + Yellow (2s) → Green (5s)",
            "Red (5s) → Yellow (5s) → Green (5s)",
            "All ON together"
          ],
          "correct": 1,
          "expEn": "Code 3C uses Red (GPIO9) for 3 s → Red + Yellow (GPIO9+10) for 2 s → Green (GPIO11) for 5 s.",
          "expAr": "الأحمر فقط لمدة 3 ثوانٍ، ثم الأحمر والأصفر معاً لمدة ثانيتين، ثم الأخضر فقط لمدة 5 ثوانٍ."
        },
        {
          "q": "Why does the MicroPython toggle code (Code 3B) use a `button_pressed` boolean flag?",
          "qAr": "لماذا يستخدم كود الـ MicroPython (Code 3B) متغير العلم button_pressed؟",
          "options": [
            "To blink faster",
            "To ensure holding the button down toggles the LED only ONCE until released",
            "To save power",
            "To control brightness"
          ],
          "correct": 1,
          "expEn": "Without release detection, holding the button causes the loop to repeatedly flip the LED every sleep interval.",
          "expAr": "لمنع تكرار التبديل طالما أن المستخدم مستمر في الضغط؛ فيتم التبديل مرة واحدة فقط ثم ينتظر إفلات الزر."
        },
        {
          "q": "What IC on a standard 3/4-pin LDR sensor module compares the LDR voltage to the blue potentiometer threshold to produce Digital Output (DO)?",
          "qAr": "ما هي الشريحة الموجودة على موديول حساس الضوء التي تقارن الإشارة لإخراج مخرج رقمي DO؟",
          "options": [
            "L298N",
            "LM393 comparator",
            "MCP3208",
            "78M05"
          ],
          "correct": 1,
          "expEn": "The LM393 voltage comparator outputs HIGH/LOW on DO based on the threshold set by the blue trimmer potentiometer.",
          "expAr": "شريحة المقارن LM393 تقارن جهد الـ LDR بالجهد المضبوط من المقاومة المتغيرة الزرقاء."
        },
        {
          "q": "Which transistor is used in the Lab 3 standalone LDR dark/light indicator circuit?",
          "qAr": "ما رقم الترانزستور المستخدم في دائرة حساس الضوء المنفصلة في المعمل الثالث؟",
          "options": [
            "L293D",
            "BC547 (NPN)",
            "PIC16F84",
            "SG90"
          ],
          "correct": 1,
          "expEn": "Lab 3 uses a BC547 NPN transistor with a 47kΩ bias resistor and 470Ω LED resistor.",
          "expAr": "ترانزستور BC547 من النوع NPN."
        }
      ]
    },
    {
      "id": "sec4",
      "kind": "section",
      "badge": "Section / Lab 4",
      "shortTitle": "Sec 4: Ultrasonic & DHT11",
      "shortTitleAr": "س4: الألتراسونيك وحساس الحرارة DHT11",
      "title": "Section & Lab 4: HC-SR04 Ultrasonic Sensor, DHT11 Protocol & Temperature-Compensated Speed of Sound",
      "titleAr": "السكشن والمعمل الرابع: حساس المسافة HC-SR04، بروتوكول DHT11، وتعويض سرعة الصوت بالحرارة",
      "summary": "HC-SR04 40 kHz timing & distance equation, DHT11 40-bit single-wire handshake & bit durations, combining both with v = 331 + 0.6T, and catching the classic missing '*100' slide bug!",
      "summaryAr": "حساس المسافة HC-SR04 (تردد 40 كيلوهرتز ونبضة 10 ميكروثانية)، بروتوكول السلك الواحد لحساس DHT11 (40 بت)، دمج الحساسين بقانون سرعة الصوت v = 331 + 0.6T، وكشف خطأ نسيان ×100 في السلايدز.",
      "sources": [
        "Eng Heba Sec 4.pptx",
        "Sections(Eng Ahmed)/LAB_4.pdf",
        "lab_4.pdf",
        "sec_codes.pdf (Codes 4A, 4B, 5A)",
        "new/sec 4.pdf",
        "new/ITR - Section 4.pdf",
        "new/sec 5.pdf (= ITR - Section 5.pdf)"
      ],
      "tags": [
        "HC-SR04",
        "ultrasonic",
        "40kHz",
        "DHT11",
        "40-bit",
        "checksum",
        "speed of sound",
        "331 + 0.6T"
      ],
      "blocks": [
        {
          "title": "1. HC-SR04 Ultrasonic Distance Sensor",
          "titleAr": "1. حساس المسافة بالموجات فوق الصوتية (HC-SR04)",
          "en": "• <strong>Pins:</strong> <code>VCC (+5V)</code>, <code>Trig</code> (input), <code>Echo</code> (output), <code>GND</code> (standby current &lt; 2.5 mA, 4 MHz crystal).<br>• <strong>Triggering:</strong> Send a <code>≥10 µs</code> (<code>0.00001 s</code>) HIGH pulse on <code>Trig</code> → module fires an 8-cycle <strong>40 kHz</strong> ultrasonic burst.<br>• <strong>Echo &amp; Beam Angle:</strong> <code>Echo</code> stays HIGH for round-trip time <code>T</code>. Beam spreads at <strong>30°</strong> (±15° cone → target surface angle should stay within 15°).<br>• <strong>Lab 4A Alert Logic:</strong> <code>distance &lt; 10 cm</code> → Buzzer ON (GPIO15); <code>10 ≤ distance ≤ 40 cm</code> → LED ON (GPIO18).",
          "ar": "المبدأ ببساطة: بتبعت نبضة <code>HIGH</code> مدتها <strong>10 ميكروثانية</strong> على طرف <code>Trig</code>، فالحساس يطلق 8 نبضات فوق صوتية بتردد <strong>40 kHz</strong>. طرف <code>Echo</code> بيفضل <code>HIGH</code> طوال زمن الذهاب والعودة <code>T</code>، وبما إنها مسافة رايح جاي بنقسم على 2!",
          "formulas": [
            {
              "label": "Ultrasonic Distance & Temperature-Compensated Speed of Sound",
              "html": "Distance (m) = <span class=\"frac\"><span class=\"num\">T × v<sub>sound</sub></span><span class=\"den\">2</span></span> &nbsp;&nbsp;(at 20°C: v = 343 m/s) &nbsp;⇒&nbsp; Distance (cm) = <span class=\"frac\"><span class=\"num\">T × v<sub>sound</sub></span><span class=\"den\">2</span></span> × 100<br><br><b>Temperature Compensation (Lab 4/5 Task):</b> &nbsp; <b>v = 331 + 0.6 × T<sub>°C</sub></b> &nbsp;(m/s)",
              "ar": "سرعة الصوت في الهواء عند 0°C هي <code>331 m/s</code> وتزيد بمقدار <code>0.6 m/s</code> لكل درجة مئوية؛ عشان كده دمجنا حساس الحرارة DHT11 مع الألتراسونيك عشان نقيس المسافة بدقة أعلى!"
            }
          ]
        },
        {
          "title": "2. DHT11 Temperature & Humidity Sensor (40-Bit Single-Bus Protocol)",
          "titleAr": "2. حساس الحرارة والرطوبة DHT11 وبروتوكول السلك الواحد (40-Bit)",
          "en": "• <strong>Specs:</strong> Temperature <code>0–50°C (±2°C)</code>, Humidity <code>20–90% RH (±5%)</code>, Resolution <code>1</code>. Needs a pull-up resistor on <code>DATA</code> (5kΩ external for bare 4-pin, 10kΩ onboard for 3-pin breakout).<br>• <strong>40-Bit Frame (MSB first, ~4 ms total):</strong> <code>[8-bit int RH] + [8-bit dec RH] + [8-bit int T] + [8-bit dec T] + [8-bit Checksum]</code> (checksum = lower 8 bits of sum of first 4 bytes).<br>• <strong>Timing Handshake:</strong> MCU pulls LOW <code>≥18 ms</code> → HIGH <code>20–40 µs</code> → DHT11 responds LOW <code>80 µs</code> + HIGH <code>80 µs</code> → Each bit starts with <code>50 µs LOW</code>, then: <strong><code>26–28 µs HIGH</code> = bit <code>0</code></strong> vs. <strong><code>70 µs HIGH</code> = bit <code>1</code></strong>!",
          "ar": "حساس DHT11 بيبعت البيانات على <strong>سلك واحد (Single-Bus)</strong> في صورة <strong>40 بت</strong> (5 بايت: رطوبة صحيحة + عشرية + حرارة صحيحة + عشرية + بايت التحقق Checksum). الفرق بين الصفر والواحد هو زمن نبضة الـ HIGH: <strong>26–28 µs = بت 0</strong>، بينما <strong>70 µs = بت 1</strong>!",
          "code": {
            "title": "Code 5A (Fixed!) — Temperature-Compensated Ultrasonic + DHT11",
            "text": "import RPi.GPIO as GPIO\nimport time\nimport dht11\n\nECHO_PIN, TRIG_PIN, DHT_PIN = 13, 11, 17\nGPIO.setwarnings(False)\nGPIO.setmode(GPIO.BCM)\nGPIO.setup(ECHO_PIN, GPIO.IN)\nGPIO.setup(TRIG_PIN, GPIO.OUT)\n\ndht = dht11.DHT11(pin=DHT_PIN)\n\ndef get_distance(temp):\n    GPIO.output(TRIG_PIN, GPIO.HIGH)\n    time.sleep(0.00001)   # 10 microseconds\n    GPIO.output(TRIG_PIN, GPIO.LOW)\n    while GPIO.input(ECHO_PIN) == 0:\n        start_time = time.time()\n    while GPIO.input(ECHO_PIN) == 1:\n        end_time = time.time()\n    T = end_time - start_time\n    v = 331 + 0.6 * temp\n    return round((T / 2) * v * 100, 2)   # *100 converts meters -> cm!\n\ntry:\n    while True:\n        res = dht.read()\n        if res.is_valid():\n            d = get_distance(res.temperature)\n            print(f\"Temp: {res.temperature} C | Hum: {res.humidity}% | Dist: {d} cm\")\n            time.sleep(2)\nexcept KeyboardInterrupt:\n    GPIO.cleanup()"
          },
          "callout": {
            "type": "warn",
            "title": "Famous Lab 4/5 Slide Bugs Caught! · أخطاء شهيرة في أكواد السلايدز 4 و 5",
            "en": "1. <code>LAB_4.pdf</code> p.28 wrote <code>((T/2)*((temp*.6)+331)*100</code> (missing closing <code>)</code>).<br>2. <code>LAB_5.pdf</code> p.8, <code>Sec 5.pptx</code> Slide 3 &amp; <code>sec_codes.pdf</code> dropped <code>*100</code> completely — returning <strong>meters</strong> while printing <code>\"cm\"</code>!<br>3. Code 4A had <code>GPIO.stewarnings</code>, <code>While True</code>, and <code>Ture</code> typos.",
            "ar": "في <code>LAB_5</code> و<code>Sec 5</code> و<code>sec_codes</code> نسوا الضرب في <code>*100</code> فالكود بيحسب بالمتر وبيطبع جمبها <code>cm</code>! الكود فوق متصحح بالكامل."
          }
        },
        {
          "id": "sec4-new-extras",
          "title": "3. 🆕 Missing Details from `sec 4.pdf`, `ITR - Section 4.pdf` & `sec 5.pdf`: Full Code 4A, Standalone DHT11 & Pinouts",
          "titleAr": "3. 🆕 تفاصيل ناقصة من سكشن 4 و5 الجديدين: كود الألتراسونيك 4A، كود DHT11 المستقل، وتوصيل الأطراف",
          "en": "Exact file diff between <code>sec 4.pdf</code> and <code>ITR - Section 4.pdf</code>, complete Ultrasonic+Buzzer+LED script (Code 4A), standalone DHT11 script, and DHT11 pinout/timing details from <code>sec 5.pdf</code>.",
          "ar": "الفرق الدقيق بين نسختي سكشن 4، الكود الكامل لنظام إنذار الألتراسونيك، وكود DHT11 المستقل وتفاصيل أطرافه وبروتوكوله.",
          "points": [
            {
              "head": "🔍 `sec 4.pdf` vs. `ITR - Section 4.pdf` Diff & Slide 4 Exact Exam Wording",
              "en": "• <strong>Exact Diff (Slides 10–11):</strong> <code>sec 4.pdf</code> used undefined variables <code>GPIO_TRIG</code> / <code>GPIO_ECHO</code> → <code>ITR - Section 4.pdf</code> fixed them to <code>TRIG_PIN</code> / <code>ECHO_PIN</code>. However, <strong>Slide 13 is STILL buggy in BOTH files</strong> (<code>While True :</code> capital W, <code>GPIO .output (BUZER_PIN,Ture )</code>).<br>• <strong>Slide 4 Exact Wording:</strong> Speed of sound at <code>20°C (68°F) = 343 m/s</code>; wave cone = <code>30°</code>, angle should be at least <code>15°</code> for maximum accuracy.",
              "ar": "• <strong>الفرق بين النسختين:</strong> نسخة <code>ITR - Section 4.pdf</code> أصلحت خطأ أسماء المتغيرات إلى <code>TRIG_PIN/ECHO_PIN</code>، لكن سلايد 13 ما زال فيه خطأ <code>While</code> و<code>Ture</code> في النسختين!<br>• <strong>نص سلايد 4 للامتحان:</strong> سرعة الصوت عند <code>20°C (68°F)</code> = <code>343 m/s</code>، زاوية الموجة <code>30°</code> ويفضل ألا تقل عن <code>15°</code> لأعلى دقة."
            },
            {
              "head": "🌡️ DHT11 Bare 4-Pin vs. 3-Pin Module & 50 µs End-of-Frame (`sec 5.pdf`)",
              "en": "• <strong>Bare 4-Pin DHT11:</strong> Pin 1 = <code>Vcc (+)</code>, Pin 2 = <code>DATA</code> (needs external <code>5kΩ</code> pull-up), <strong>Pin 3 = <code>NC (Not Used)</code></strong>, Pin 4 = <code>GND (−)</code>.<br>• <strong>3-Pin Breakout Module (Keyes/HUYA):</strong> <code>S (Signal)</code>, <code>Vcc (+)</code>, <code>GND (−)</code> with built-in <strong><code>10kΩ</code> pull-up resistor</strong>.<br>• <strong>End-of-Transmission (Slide 6):</strong> After bit 40, DHT11 pulls bus <strong>LOW for <code>50 µs</code></strong>, then releases so pull-up restores bus HIGH.<br>• <strong><code>sec 5.pdf</code> Combined Code Bugs (Slides 15–16):</strong> Keeps <code>*100</code> (unlike LAB_5), but has missing <code>)</code> on line <code>((T/2)*((temp*.6)+331)*100</code>, capital <code>While True</code>, and uses <code>time.sleep(8)</code>.",
              "ar": "• <strong>DHT11 العاري (4 أطراف):</strong> 1=Vcc، 2=DATA (مقاومة سحب خارجية <code>5kΩ</code>)، <strong>3=غير مستخدم (NC)</strong>، 4=GND.<br>• <strong>الموديول (3 أطراف):</strong> به مقاومة سحب داخلية <code>10kΩ</code>.<br>• <strong>نهاية الإرسال:</strong> بعد البت رقم 40 يسحب الحساس الخط لـ <strong>LOW لمدة <code>50 µs</code></strong> ثم يتركه يعود لـ HIGH."
            }
          ],
          "code": {
            "title": "Fixed Code 4A (Ultrasonic Buzzer <10cm / LED 10–40cm) & Standalone DHT11 (sec 4 & 5)",
            "text": "# --- Code 4A: HC-SR04 Ultrasonic + Buzzer + LED (Fixed from sec 4.pdf) ---\nimport RPi.GPIO as GPIO, time\nGPIO.setmode(GPIO.BCM); GPIO.setwarnings(False)\nECHO_PIN, TRIG_PIN, LED_PIN, BUZZER_PIN = 13, 11, 18, 15\nGPIO.setup(ECHO_PIN, GPIO.IN)\nfor p in (TRIG_PIN, LED_PIN, BUZZER_PIN): GPIO.setup(p, GPIO.OUT)\n\ndef get_distance():\n    GPIO.output(TRIG_PIN, GPIO.HIGH); time.sleep(0.00001); GPIO.output(TRIG_PIN, GPIO.LOW)\n    while GPIO.input(ECHO_PIN) == 0: start_t = time.time()\n    while GPIO.input(ECHO_PIN) == 1: end_t = time.time()\n    return round(((end_t - start_t) * 343 / 2) * 100, 2)\n\n# Inside while True: BUZZER ON if d < 10 cm; LED ON if 10 <= d <= 40 cm; time.sleep(1)\n\n# --- Standalone DHT11 Code (sec 5.pdf Slides 8–9) ---\nimport dht11\nrequest = dht11.DHT11(pin=17)\n# Loop: result = request.read() -> if result.is_valid(): print Temp & Humidity -> time.sleep(6)"
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "title": "شرح حساس المسافة Ultrasonic HC-SR04 وحساب المسافة — Tech FURY",
          "url": "https://www.youtube.com/watch?v=iJSv9AX1Zyg",
          "note": "شرح عربي واضح لنبضة 10µs و Trig/Echo وقانون المسافة."
        },
        {
          "lang": "AR",
          "title": "شرح حساس الحرارة والرطوبة DHT11 وكيفية برمجته — Tesla Tik",
          "url": "https://www.youtube.com/watch?v=cfgrgjbsA84",
          "note": "شرح عربي مختصر لبروتوكول السلك الواحد وقراءة الحرارة والرطوبة."
        },
        {
          "lang": "EN",
          "title": "HC-SR04 Ultrasonic Sensor with Raspberry Pi & Python — M Heidenreich",
          "url": "https://www.youtube.com/watch?v=JvQKZXCYMUM",
          "note": "Exact Raspberry Pi Python wiring, voltage divider & distance script."
        },
        {
          "lang": "EN",
          "title": "DHT11 Interfacing with Raspberry Pi in 2 Minutes — Robu",
          "url": "https://www.youtube.com/watch?v=fwBSEIKKaMg",
          "note": "Ultra-fast 2-minute Raspberry Pi DHT11 setup & Python readout."
        }
      ],
      "quiz": [
        {
          "q": "What trigger pulse duration and ultrasonic frequency does the HC-SR04 use?",
          "qAr": "ما مدة نبضة التشغيل (Trig) وتردد الموجات فوق الصوتية في حساس HC-SR04؟",
          "options": [
            "1 ms pulse, 4 kHz",
            "≥10 µs pulse, 40 kHz",
            "18 ms pulse, 400 Hz",
            "70 µs pulse, 1 MHz"
          ],
          "correct": 1,
          "expEn": "HC-SR04 requires a ≥10 µs HIGH trigger pulse and emits an 8-cycle 40 kHz ultrasonic burst.",
          "expAr": "يحتاج نبضة HIGH مدتها 10 ميكروثانية على الأقل، ثم يطلق موجات بتردد 40 كيلوهرتز."
        },
        {
          "q": "How does the DHT11 single-bus protocol distinguish a logic '0' bit from a logic '1' bit?",
          "qAr": "كيف يفرق بروتوكول DHT11 بين البت 0 والبت 1؟",
          "options": [
            "By voltage level (3.3V vs 5V)",
            "After 50 µs LOW: 26–28 µs HIGH = '0', whereas 70 µs HIGH = '1'",
            "By frequency modulation",
            "Using 2 separate wires"
          ],
          "correct": 1,
          "expEn": "Every DHT11 data bit begins with 50 µs LOW; a short 26–28 µs HIGH represents '0' and a long 70 µs HIGH represents '1'.",
          "expAr": "كل بت يبدأ بـ 50 µs LOW، ثم إذا استمر الـ HIGH لمدة 26–28 µs يكون 0، وإذا استمر 70 µs يكون 1."
        },
        {
          "q": "How many bits are in one complete DHT11 data frame, and what is the last byte?",
          "qAr": "كم عدد البتات في رسالة DHT11 الكاملة، وما وظيفة البايت الأخير؟",
          "options": [
            "16 bits; temperature",
            "32 bits; stop bits",
            "40 bits; 8-bit checksum (sum of first 4 bytes)",
            "8 bits; humidity only"
          ],
          "correct": 2,
          "expEn": "DHT11 transmits 40 bits (5 bytes): 8-bit int RH + 8-bit dec RH + 8-bit int T + 8-bit dec T + 8-bit checksum.",
          "expAr": "يرسل 40 بت (5 بايت)، والبايت الخامس هو Checksum للتحقق من صحة البيانات وهو مجموع أول 4 بايتات."
        },
        {
          "q": "At T = 20°C, what speed of sound is calculated by the Lab 4/5 formula v = 331 + 0.6 × T?",
          "qAr": "عند درجة حرارة 20°C، ما سرعة الصوت المحسوبة بالقانون v = 331 + 0.6 × T؟",
          "options": [
            "331 m/s",
            "343 m/s",
            "351 m/s",
            "300 m/s"
          ],
          "correct": 1,
          "expEn": "v = 331 + 0.6 × 20 = 331 + 12 = 343 m/s!",
          "expAr": "331 + (0.6 × 20) = 331 + 12 = 343 متر/ثانية."
        },
        {
          "q": "What major unit bug exists in the `LAB_5.pdf` / `Sec 5` / `sec_codes.pdf` version of Code 5A?",
          "qAr": "ما هو خطأ الوحدات الشهير الموجود في كود 5A داخل ملفات LAB_5 و Sec 5 و sec_codes؟",
          "options": [
            "It divides by 4 instead of 2",
            "It omits `* 100`, so it computes meters while printing 'cm'",
            "It uses 300 instead of 331",
            "It multiplies temperature by 6 instead of 0.6"
          ],
          "correct": 1,
          "expEn": "Because v is in m/s and T is in seconds, (T/2)*v gives meters; omitting `* 100` prints meter values labeled as 'cm'.",
          "expAr": "حذفوا الضرب في 100 فالكود يحسب المسافة بالمتر ويطبع بجانبها cm!"
        }
      ]
    },
    {
      "id": "sec5",
      "kind": "section",
      "badge": "Section / Lab 5 + SPI",
      "shortTitle": "Sec 5: SPI & MCP3208 ADC",
      "shortTitleAr": "س5: بروتوكول SPI ومحول MCP3208",
      "title": "Section & Lab 5: Analog Signals, SPI Protocol & MCP3208 12-Bit ADC (Full Bit-Level Walkthrough)",
      "titleAr": "السكشن والمعمل الخامس: الإشارات التناظرية، بروتوكول SPI، وشرح MCP3208 (12-Bit ADC) بالتفصيل البِتّي",
      "summary": "Why Raspberry Pi needs an external ADC, MCP3208 8-channel 12-bit specs & pinout, RPi SPI0 wiring (MOSI/MISO/SCLK/CE0), full bit-by-bit walkthrough of the 3-byte SPI frame from SPI explanation.pdf (0xABC = 2748), and voltage conversion.",
      "summaryAr": "لماذا يحتاج الراسبيري باي لمحول ADC خارجي، مواصفات وأطراف MCP3208 (8 قنوات 12-بت)، توصيلات SPI0 على الراسبيري باي، الشرح البِتّي الكامل لملف SPI explanation.pdf بمثال 0xABC = 2748، وقانون التحويل لفولت.",
      "sources": [
        "Eng Heba Sec 5.pptx",
        "Sections(Eng Ahmed)/LAB_5.pdf",
        "Lecture 5/Section_/SPI explanation.pdf",
        "sec_codes.pdf (Code 5B)",
        "new/sec 6.pdf (Analog, SPI & MCP3208)"
      ],
      "tags": [
        "ADC",
        "MCP3208",
        "12-bit",
        "SPI",
        "MOSI",
        "MISO",
        "SCLK",
        "CE0",
        "spidev",
        "xfer2",
        "bitmask"
      ],
      "blocks": [
        {
          "title": "1. SPI Protocol & Raspberry Pi ↔ MCP3208 Wiring",
          "titleAr": "1. بروتوكول SPI وتوصيل الراسبيري باي بشريحة MCP3208",
          "en": "Raspberry Pi has <strong>NO built-in ADC</strong>, so reading analog sensors (potentiometer, analog LDR, etc.) requires an external ADC IC: <strong>Microchip MCP3208</strong> — <strong>8 channels (CH0–CH7)</strong>, <strong>12-bit resolution (0–4095)</strong>, supply <strong>2.7V–5.5V</strong>, communicating over synchronous full-duplex <strong>SPI</strong>.",
          "ar": "الراسبيري باي <strong>ما فيهوش ADC داخلي</strong> (كل أطرافه ديجيتال بس)، فعشان نقرأ إشارات تناظرية بنوصل شريحة <strong>MCP3208</strong> (8 قنوات، دقة 12-بت يعني أرقام من 0 إلى 4095) عبر بروتوكول <strong>SPI</strong> المتزامن ثنائي الاتجاه (Full-Duplex).",
          "table": {
            "headers": [
              "SPI Signal",
              "RPi BCM GPIO",
              "MCP3208 Pin (16-Pin DIP)",
              "Role (EN / AR)"
            ],
            "rows": [
              [
                "<strong>MOSI</strong> (PICO)",
                "<code>GPIO 10</code>",
                "Pin 11 (<code>D_IN</code>)",
                "Master Out Slave In — sends channel command to ADC."
              ],
              [
                "<strong>MISO</strong> (POCI)",
                "<code>GPIO 9</code>",
                "Pin 12 (<code>D_OUT</code>)",
                "Master In Slave Out — receives 12-bit ADC result."
              ],
              [
                "<strong>SCLK</strong>",
                "<code>GPIO 11</code>",
                "Pin 13 (<code>CLK</code>)",
                "Clock generated by Master (1 MHz in code)."
              ],
              [
                "<strong>CE0</strong> (CS)",
                "<code>GPIO 8</code>",
                "Pin 10 (<code>CS/SHDN</code>)",
                "Active-LOW Chip Select (CE1 is GPIO 7 for a 2nd device)."
              ],
              [
                "Power / Ref",
                "<code>3.3V / GND</code>",
                "Pin 16 (V_DD), 15 (V_REF) → 3.3V · Pin 9,14 → GND",
                "Analog &amp; Digital supply/reference (CH0–CH7 = Pins 1–8)."
              ]
            ]
          }
        },
        {
          "title": "2. Full Bit-Level Walkthrough (`SPI explanation.pdf` — Worked Example 0xABC = 2748)",
          "titleAr": "2. الشرح الكامل لرسالة الـ 3 بايت في ملف `SPI explanation.pdf` (بالمثال المحلول 2748)",
          "en": "Why does <code>ReadChannel3208(channel)</code> write <code>spi.xfer2([6 | (channel &gt;&gt; 2), channel &lt;&lt; 6, 0])</code> and <code>((adc[1] &amp; 15) &lt;&lt; 8) + adc[2]</code>? Here is the exact bit-packing breakdown from <code>SPI explanation.pdf</code>:",
          "ar": "السطرين دول هما أهم سطرين في السكشن الخامس، ودول شرحهم البِتّي بالظبط زي ملف <code>SPI explanation.pdf</code>:",
          "points": [
            {
              "head": "Step 1: Packing the 3 Outgoing Command Bytes (Example: channel = 0)",
              "en": "• <strong>Byte 0:</strong> <code>0 0 0 0 0 [Start=1] [S/D=1 (Single-Ended)] [D2]</code> → <code>6 | (channel &gt;&gt; 2)</code> (since <code>6 = 0b00000110</code>). For CH0: <code>0x06</code>.<br>• <strong>Byte 1:</strong> <code>[D1] [D0] x x x x x x</code> → <code>channel &lt;&lt; 6</code>. For CH0: <code>0x00</code>.<br>• <strong>Byte 2:</strong> Dummy <code>0x00</code> just to generate 8 clock pulses so ADC clocks out its bottom 8 bits.",
              "ar": "بنبعت 3 بايتات: البايت الأول فيه بت البداية <code>1</code> وبت Single-Ended <code>1</code> (دول مع بعض = 6) + أعلى بت في رقم القناة <code>D2</code>. البايت التاني فيه باقي رقم القناة <code>D1 D0</code> مزاحين لليسار 6 خانات. البايت التالت <code>0</code> عشان يولّد نبضات ساعة يستقبل بيها باقي الرقم."
            },
            {
              "head": "Step 2 & 3: Unpacking the 12-Bit Reply (Example: ADC = 0xABC = 2748)",
              "en": "Suppose the ADC reads <code>0xABC</code> (<code>1010 1011 1100</code> = <code>2748</code>). It replies with 3 bytes: <code>adc = [0x00 (garbage), 0x0A (top 4 bits), 0xBC (low 8 bits)]</code>:<br>1. <code>adc[1] &amp; 0x0F</code> (or <code>&amp; 15</code>) = <code>0x0A &amp; 0x0F = 10</code> — masks out upper 4 garbage/null bits!<br>2. <code>10 &lt;&lt; 8</code> = <code>10 × 256 = 2560</code> — shifts top 4 bits into positions B11..B8.<br>3. <code>2560 + adc[2]</code> = <code>2560 + 188 (0xBC) = <strong>2748 (0xABC)</strong></code>!",
              "ar": "المستقبل بيرجع 3 بايت: <code>adc[0]</code> غير مستخدم، و<code>adc[1]</code> آخر 4 بتات فيه هم أعلى 4 بتات في القراءة (فنعمل <code>&amp; 15</code> أو <code>&amp; 0x0F</code> عشان نصفر أول 4 بتات)، وبعدين نعملها Shift لليسار 8 خانات (<code>× 256</code>) ونجمع عليها <code>adc[2]</code> (أقل 8 بتات) فتطلع القراءة الكاملة <strong>2748</strong>!"
            }
          ],
          "formulas": [
            {
              "label": "Unipolar 12-Bit ADC to Voltage Formula",
              "html": "V<sub>out</sub> = V<sub>ref</sub> × <span class=\"frac\"><span class=\"num\">value</span><span class=\"den\">2<sup>12</sup> − 1</span></span> = 3.3 × <span class=\"frac\"><span class=\"num\">value</span><span class=\"den\">4095</span></span> &nbsp;&nbsp;(for value = 2748 ⇒ V<sub>out</sub> = 2.215 V)",
              "ar": "للتحويل من قيمة ديجيتال (0 إلى 4095) إلى فولت: نضرب في <code>V<sub>ref</sub> = 3.3V</code> ونقسم على <code>4095</code>."
            }
          ],
          "code": {
            "title": "Code 5B — Reading MCP3208 Over SPI (spidev)",
            "text": "import spidev, time\nimport RPi.GPIO as GPIO\n\nCS_ADC = 8\nGPIO.setmode(GPIO.BCM)\nGPIO.setup(CS_ADC, GPIO.OUT)\n\nspi = spidev.SpiDev()\nspi.open(0, 0)                  # Bus 0, Device CE0\nspi.max_speed_hz = 1000000      # 1 MHz (default is 125 MHz)\n\ndef ReadChannel3208(channel):\n    adc = spi.xfer2([6 | (channel >> 2), channel << 6, 0])\n    return ((adc[1] & 15) << 8) + adc[2]\n\ndef ConvertToVoltage(value, bitdepth=12, vref=3.3):\n    return vref * (value / (2**bitdepth - 1))\n\nwhile True:\n    GPIO.output(CS_ADC, GPIO.LOW)\n    val = ReadChannel3208(4)    # Read Channel 4\n    GPIO.output(CS_ADC, GPIO.HIGH)\n    print(f\"ADC={val}, Voltage={ConvertToVoltage(val):.3f} V\")\n    time.sleep(1)"
          }
        },
        {
          "id": "sec5-new-extras",
          "title": "3. 🆕 Missing Details from `sec 6.pdf`: Analog Characteristics, MCP3208 Differential Mode, `0xBF0 = 3056` & Swapped Pin Trap",
          "titleAr": "3. 🆕 إضافات هامة من `sec 6.pdf`: خصائص الإشارة التناظرية، الوضع التفاضلي للـ MCP3208، مثال 3056 وفخ عكس الأطراف",
          "en": "Major additions discovered in <code>sec 6.pdf</code> (21 slides): analog signal definitions, MCP3208 differential pairs, SPI PICO/POCI &amp; edges, a second worked 12-bit example, and 3 critical schematic/code traps.",
          "ar": "إضافات مهمة جداً من ملف <code>sec 6.pdf</code> تشمل الوضع التفاضلي (Differential Mode) ومثال فك تشفير ثانٍ وأخطاء رسم وكود خطيرة في السلايدات.",
          "points": [
            {
              "head": "〰️ Signal & Analog Signal Definitions + 5 Characteristics (Slides 2–3)",
              "en": "• <strong>Signal:</strong> Electromagnetic or electrical current transferring data between systems.<br>• <strong>Analog Signal:</strong> Voltage/current/quantity varying continuously &amp; infinitely with time.<br>• <strong>5 Characteristics:</strong> (1) Time-varying electronic signals; (2) Have lowest &amp; highest values (positive or negative); (3) Can be periodic or non-periodic; (4) Work on continuous data; (5) Lower accuracy compared to digital signals.",
              "ar": "• <strong>خصائص الإشارة التناظرية الـ 5:</strong> (1) متغيرة مع الزمن، (2) لها حد أدنى وأعلى (موجب أو سالب)، (3) قد تكون دورية أو غير دورية، (4) تعمل على بيانات مستمرة، (5) دقتها أقل مقارنة بالإشارات الرقمية."
            },
            {
              "head": "🔄 SPI Edges, PICO/POCI, Custom CS & MCP3208 Null Bit Timing (Slides 5, 7–8, 15)",
              "en": "• <strong>Pin Grounds:</strong> Pin 9 = <code>DGND</code> (Digital GND), Pin 14 = <code>AGND</code> (Analog GND), Pin 16 = <code>V_DD (2.7–5.5V)</code>.<br>• <strong>Timing Diagram (Slide 7):</strong> After <code>Start, SGL/DIFF, D2, D1, D0</code> &amp; sample window <code>t_SAMPLE</code>, <code>D_OUT</code> outputs a <strong><code>Null Bit</code></strong>, then shifts out <code>B11..B0</code> MSB-first (and if clocked further, repeats LSB-first <code>B1..B11</code>).<br>• <strong>SPI Modern Labels &amp; Edges (Slide 8):</strong> <strong><code>PICO</code></strong> (Peripheral-In Controller-Out = MOSI) &amp; <strong><code>POCI</code></strong> (Peripheral-Out Controller-In = MISO); defines <strong>Rising Edge</strong> (low→high) &amp; <strong>Falling Edge</strong> (high→low).<br>• <strong>Manual CS Rationale (Slide 15):</strong> Driving CS via regular GPIO lets you attach <em>dozens</em> of SPI devices on 1 bus beyond hardware <code>CE0/CE1</code>.",
              "ar": "• <strong>تأريض الشريحة:</strong> Pin 9 = <code>DGND</code> (أرضي رقمي) وPin 14 = <code>AGND</code> (أرضي تناظري).<br>• <strong>التوقيت:</strong> بعد البتات المرسلة، يخرج <code>Null Bit</code> ثم 12 بت من <code>B11</code> إلى <code>B0</code>.<br>• <strong>المسميات الحديثة:</strong> <code>PICO</code> بدل MOSI و<code>POCI</code> بدل MISO، مع تعريف الجبهة الصاعدة (Rising) والهابطة (Falling)."
            }
          ],
          "table": {
            "headers": [
              "SGL/DIFF",
              "D2 D1 D0",
              "MCP3208 Input Selection · اختيار القناة"
            ],
            "rows": [
              [
                "<code>1</code>",
                "<code>000</code> .. <code>111</code>",
                "<strong>Single-Ended:</strong> <code>CH0</code> .. <code>CH7</code> (referenced to AGND)"
              ],
              [
                "<code>0</code>",
                "<code>000</code> / <code>001</code>",
                "<strong>Differential Pair 0–1:</strong> <code>000</code> → CH0(+), CH1(−) | <code>001</code> → CH0(−), CH1(+)"
              ],
              [
                "<code>0</code>",
                "<code>010</code> / <code>011</code>",
                "<strong>Differential Pair 2–3:</strong> <code>010</code> → CH2(+), CH3(−) | <code>011</code> → CH2(−), CH3(+)"
              ],
              [
                "<code>0</code>",
                "<code>100</code> / <code>101</code>",
                "<strong>Differential Pair 4–5:</strong> <code>100</code> → CH4(+), CH5(−) | <code>101</code> → CH4(−), CH5(+)"
              ],
              [
                "<code>0</code>",
                "<code>110</code> / <code>111</code>",
                "<strong>Differential Pair 6–7:</strong> <code>110</code> → CH6(+), CH7(−) | <code>111</code> → CH6(−), CH7(+)"
              ]
            ]
          },
          "formulas": [
            {
              "label": "2nd Worked 12-Bit Decoding Example (sec 6.pdf Slide 17)",
              "html": "Byte1 = <code>xxxx1011</code> (0x0B = 11), Byte2 = <code>11110000</code> (0xF0 = 240)<br>ADC = ((0x0B &amp; 15) &lt;&lt; 8) + 0xF0 = 11×256 + 240 = <strong>3056 (0xBF0)</strong><br>V<sub>in</sub> = 3.3 × (3056 / 4095) = <strong>2.463 V</strong>",
              "ar": "مثال فك التشفير الثاني من سلايد 17: الناتج العشري <strong>3056</strong> (يعادل <code>0xBF0</code>) وبجهد مرجعي 3.3V يعطي <strong>2.463 فولت</strong>."
            }
          ],
          "callout": {
            "type": "warn",
            "title": "⚠️ 3 Critical Schematic & Code Traps in `sec 6.pdf`!",
            "en": "1) <strong>Slide 12 Swapped IC Pin Labels:</strong> The graphic mislabels Pin 12 as <code>SDI</code> and Pin 11 as <code>SDO</code> — reversed from Microchip's datasheet (Slide 5: <strong>Pin 11 = D_IN [MOSI/GPIO 10]</strong>, <strong>Pin 12 = D_OUT [MISO/GPIO 9]</strong>)! Also note \"Pin 8/9/10/11\" are <em>BCM GPIO numbers</em>, not physical pins.<br>2) <strong>Channel Mismatch:</strong> Slide 12 wires the <code>10kΩ</code> potentiometer wiper to <strong><code>CH0</code></strong>, while Slide 20 calls <code>ReadChannel3208(4)</code> (<strong><code>CH4</code></strong>)!<br>3) <strong>2 Python Syntax/Runtime Bugs:</strong> Slide 13 uses C-style <code>//</code> comments (must be <code>#</code>) and Slide 20 uses <code>time.sleep(delay)</code> without defining <code>delay</code> (<code>NameError</code>).",
            "ar": "1) <strong>خطأ عكس أسماء الأطراف في سلايد 12:</strong> الرسم عكس <code>SDI/SDO</code>، والصحيح حسب الداتا شيت: <strong>Pin 11 = D_IN (MOSI/GPIO 10)</strong> و<strong>Pin 12 = D_OUT (MISO/GPIO 9)</strong>!<br>2) <strong>اختلاف القناة:</strong> المقاومة <code>10kΩ</code> متصلة بـ <code>CH0</code> لكن الكود يقرأ <code>CH4</code>!<br>3) <strong>أخطاء كود:</strong> سلايد 13 استخدم <code>//</code> بدل <code>#</code>، وسلايد 20 استدعى <code>delay</code> بدون تعريفه."
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "title": "شرح بروتوكول SPI بالكامل (MOSI, MISO, SCLK, CS) — م. خالد مجدي",
          "url": "https://www.youtube.com/watch?v=tzfU06Mxqbg",
          "note": "أقوى شرح عربي مركز لبروتوكول SPI وخطوط التوصيل الـ 4 وتوقيت الإرسال."
        },
        {
          "lang": "EN",
          "title": "Interfacing Raspberry Pi to MCP3208 12-Bit ADC — Way2Know (Part 14)",
          "url": "https://www.youtube.com/watch?v=lGWOI42mfZs",
          "note": "Covers the EXACT 12-bit MCP3208 chip used in Lab 5 (0–4095 & SPI0 pins)."
        },
        {
          "lang": "EN",
          "title": "Raspberry Pi SPI ADC MCP3008/MCP3208 Tutorial — Pi My Life Up",
          "url": "https://www.youtube.com/watch?v=QHlWV904jNw",
          "note": "Step-by-step SPI enablement and Python spidev wiring on Raspberry Pi."
        }
      ],
      "quiz": [
        {
          "q": "What is the resolution (range of digital output values) of the 8-channel MCP3208 ADC?",
          "qAr": "ما هي دقة التمييز ومدى القيم الرقمية الناتجة من شريحة MCP3208؟",
          "options": [
            "8-bit (0 to 255)",
            "10-bit (0 to 1023)",
            "12-bit (0 to 4095)",
            "16-bit (0 to 65535)"
          ],
          "correct": 2,
          "expEn": "MCP3208 is a 12-bit ADC, producing integers from 0 to 2¹² − 1 = 4095.",
          "expAr": "شريحة MCP3208 دقتها 12-بت، فتُخرج أرقاماً صحيحة من 0 إلى 4095."
        },
        {
          "q": "On Raspberry Pi SPI0 (BCM numbering), which GPIO pins correspond to MOSI, MISO, SCLK, and CE0?",
          "qAr": "في ترقيم BCM على الراسبيري باي، ما هي أرقام أطراف MOSI و MISO و SCLK و CE0؟",
          "options": [
            "MOSI=10, MISO=9, SCLK=11, CE0=8",
            "MOSI=18, MISO=19, SCLK=12, CE0=13",
            "MOSI=2, MISO=3, SCLK=4, CE0=5",
            "MOSI=14, MISO=15, SCLK=16, CE0=17"
          ],
          "correct": 0,
          "expEn": "SPI0 BCM pins: MOSI = GPIO10, MISO = GPIO9, SCLK = GPIO11, CE0 = GPIO8 (and CE1 = GPIO7).",
          "expAr": "أطراف SPI0 هي: MOSI=10، MISO=9، SCLK=11، CE0=8 (و CE1=7)."
        },
        {
          "q": "In `data = ((adc[1] & 15) << 8) + adc[2]`, why do we mask `adc[1]` with `15` (`0x0F`)?",
          "qAr": "في السطر data = ((adc[1] & 15) << 8) + adc[2]، لماذا نعمل AND مع الرقم 15 (0x0F)؟",
          "options": [
            "To multiply by 15",
            "To keep only the lower 4 valid data bits (B11..B8) and clear upper null/garbage bits",
            "To invert all bits",
            "To select channel 15"
          ],
          "correct": 1,
          "expEn": "15 = 0x0F = 0b00001111 masks out the top 4 unused/null bits of adc[1], preserving only B11..B8 before shifting left by 8.",
          "expAr": "الرقم 15 بالثنائي هو 00001111، فيصفر أول 4 بتات غير مستخدمة ويحتفظ بأعلى 4 بتات صحيحة من القراءة فقط قبل إزاحتها 8 خانات."
        },
        {
          "q": "If `adc = [0x00, 0x0A, 0xBC]` is received from MCP3208 (as in SPI explanation.pdf), what is the decoded 12-bit decimal integer?",
          "qAr": "إذا استقبلت المصفوفة [0x00, 0x0A, 0xBC] من MCP3208 (مثال ملف SPI explanation.pdf)، فما القيمة العشرية الناتجة؟",
          "options": [
            "198",
            "2560",
            "2748 (0xABC)",
            "4095"
          ],
          "correct": 2,
          "expEn": "(0x0A & 0x0F) << 8 = 10 × 256 = 2560; 2560 + 0xBC (188) = 2748 (= 0xABC).",
          "expAr": "10 × 256 + 188 = 2560 + 188 = 2748."
        },
        {
          "q": "With V_ref = 3.3 V on a 12-bit unipolar MCP3208, what voltage corresponds to ADC reading 2047.5 (mid-scale)?",
          "qAr": "مع جهد مرجعي 3.3 فولت لمحول 12-بت، كم فولت تقابل منتصف المدى (2047.5)؟",
          "options": [
            "0 V",
            "1.65 V",
            "3.3 V",
            "5.0 V"
          ],
          "correct": 1,
          "expEn": "V = 3.3 × (2047.5 / 4095) = 3.3 × 0.5 = 1.65 V.",
          "expAr": "نصف المدى يعادل نصف الجهد المرجعي: 3.3 × 0.5 = 1.65 فولت."
        }
      ]
    },
    {
      "id": "sec6",
      "kind": "section",
      "badge": "Section / Lab 6",
      "shortTitle": "Sec 6: PWM & Bipolar ADC",
      "shortTitleAr": "س6: تعديل عرض النبضة PWM",
      "title": "Section & Lab 6: Pulse-Width Modulation (PWM), Hardware PWM Pins, Pot-to-LED Control & Bipolar ADC",
      "titleAr": "السكشن والمعمل السادس: تعديل عرض النبضة (PWM)، أطراف PWM، التحكم في إضاءة الليد بالمقاومة المتغيرة، والـ Bipolar ADC",
      "summary": "PWM as a Digital-to-Analog Converter (Duty Cycle & V_out formulas), RPi 4 hardware PWM pins (GPIO 12, 13, 18, 19), LED brightness fade, potentiometer-controlled PWM (with all 3 slide bugs fixed!), and bipolar −5V..+5V ADC conversion.",
      "summaryAr": "استخدام الـ PWM كمحول DAC، قانون Duty Cycle والجهد المتوسط، أطراف Hardware PWM في الراسبيري باي (12, 13, 18, 19)، تدرج إضاءة الليد، التحكم في الليد عبر MCP3208 (مع تصحيح الأخطاء الثلاثة في السلايدز)، ومعادلة Bipolar ADC.",
      "sources": [
        "Eng Heba Sec 6.pptx",
        "Sections(Eng Ahmed)/LAB_6.pdf",
        "new/PWM_Task.pdf",
        "new/Screenshot_(99-104).png (Proteus RPI3 PWM)"
      ],
      "tags": [
        "PWM",
        "duty cycle",
        "DAC",
        "GPIO18",
        "GPIO12",
        "GPIO13",
        "GPIO19",
        "ChangeDutyCycle",
        "bipolar ADC"
      ],
      "blocks": [
        {
          "title": "1. PWM Fundamentals, Hardware Pins & Bipolar ADC Formula",
          "titleAr": "1. أساسيات PWM وأطراف الهاردوير ومعادلة Bipolar ADC",
          "en": "Because Raspberry Pi GPIOs output only <code>0V</code> or <code>3.3V</code>, we use <strong>PWM (Pulse-Width Modulation)</strong> as a <strong>DAC</strong> by rapidly switching the pin ON and OFF to control the average voltage.",
          "ar": "بما أن أطراف الراسبيري باي بتخرج 0 فولت أو 3.3 فولت فقط، بنستخدم تقنية <strong>PWM</strong> لتشغيل وإطفاء الطرف بسرعة عالية فتتحكم في <strong>متوسط الجهد</strong> (زي التحكم في شدة إضاءة LED أو سرعة موتور).",
          "formulas": [
            {
              "label": "PWM Duty Cycle, Average Voltage & Bipolar ADC Conversion (Lab 6 Exercise)",
              "html": "Duty Cycle = <span class=\"frac\"><span class=\"num\">t<sub>H</sub></span><span class=\"den\">t<sub>H</sub> + t<sub>L</sub></span></span> &nbsp;&nbsp;|&nbsp;&nbsp; V<sub>out</sub> = Duty Cycle × V<sub>in</sub><br><br><b>Bipolar ADC Conversion (e.g. V<sub>ref</sub> ∈ [−5V, +5V]):</b><br>V<sub>out</sub> = <span class=\"frac\"><span class=\"num\">V<sub>ref,max</sub> − V<sub>ref,min</sub></span><span class=\"den\">2<sup>12</sup> − 1</span></span> × value + V<sub>ref,min</sub> &nbsp;&nbsp;⇒&nbsp;&nbsp; val=4095 → +5V ; val=2047.5 → 0V ; val=0 → −5V",
              "ar": "في معادلة <strong>Bipolar ADC</strong> لمدى من <code>−5V</code> إلى <code>+5V</code>: القيمة 0 تساوي <code>−5V</code>، ومنتصف المدى (2047.5) يساوي <code>0V</code>، وأقصى قيمة (4095) تساوي <code>+5V</code>."
            }
          ],
          "table": {
            "headers": [
              "Physical Pin (BOARD)",
              "BCM GPIO",
              "Hardware PWM Channel"
            ],
            "rows": [
              [
                "Pin 12",
                "<code>GPIO 18</code>",
                "<code>PWM0</code>"
              ],
              [
                "Pin 32",
                "<code>GPIO 12</code>",
                "<code>PWM0</code>"
              ],
              [
                "Pin 33",
                "<code>GPIO 13</code>",
                "<code>PWM1</code>"
              ],
              [
                "Pin 35",
                "<code>GPIO 19</code>",
                "<code>PWM1</code>"
              ]
            ]
          }
        },
        {
          "title": "2. Lab 6 Python Code (Fixed Potentiometer-Controlled LED Brightness)",
          "titleAr": "2. كود المعمل السادس (مصحّح من أخطاء السلايدز الثلاثة!)",
          "en": "Below is the clean, working Python script combining MCP3208 (SPI) + PWM LED brightness control:",
          "ar": "الكود ده بيقرأ المقاومة المتغيرة من MCP3208 ويغيّر شدة إضاءة الليد بالـ PWM بشكل فوري وسلس:",
          "code": {
            "title": "Lab 6 Ex 2 (Fixed!) — Potentiometer (MCP3208) → PWM LED Brightness",
            "text": "import RPi.GPIO as GPIO\nimport spidev, time\n\nPWM_PIN, CS_ADC, ADC_CHANNEL = 18, 8, 0\nGPIO.setwarnings(False)\nGPIO.setmode(GPIO.BCM)\nGPIO.setup(PWM_PIN, GPIO.OUT)      # Fixed: was missing in slides!\nGPIO.setup(CS_ADC, GPIO.OUT)\n\npi_pwm = GPIO.PWM(PWM_PIN, 1000)   # 1000 Hz (slides used undefined 'ledpin'!)\npi_pwm.start(0)\n\nspi = spidev.SpiDev()\nspi.open(0, 0)\nspi.max_speed_hz = 1000000\n\ndef ReadChannel3208(ch):\n    adc = spi.xfer2([6 | (ch >> 2), ch << 6, 0])\n    return ((adc[1] & 15) << 8) + adc[2]\n\ntry:\n    while True:\n        GPIO.output(CS_ADC, GPIO.LOW)\n        val = ReadChannel3208(ADC_CHANNEL)\n        GPIO.output(CS_ADC, GPIO.HIGH)\n        duty = (val / 4095.0) * 100.0   # Fixed: 0..100% (slides forgot *100!)\n        pi_pwm.ChangeDutyCycle(duty)\n        time.sleep(0.05)                # Smooth update (slides had 100s!)\nexcept KeyboardInterrupt:\n    pi_pwm.stop()\n    GPIO.cleanup()"
          },
          "callout": {
            "type": "warn",
            "title": "3 Bugs Found in Original Sec 6 / LAB 6 Slides · 3 أخطاء في السلايدز الأصلية",
            "en": "Both Eng Heba &amp; Eng Ahmed's Ex 2 slides had: (1) C-style <code>//</code> comments instead of <code>#</code>; (2) defined <code>PWM_PIN = 18</code> without calling <code>GPIO.setup</code> then passed undefined <code>ledpin</code> to <code>GPIO.PWM</code>; (3) wrote <code>duty = voltage / 3.3</code> (giving 0..1 instead of 0..100%) and <code>time.sleep(100)</code>!",
            "ar": "السلايدز الأصلية فيها 3 أخطاء لازم تاخد بالك منها لو اتسألت فيهم: تعليقات <code>//</code> بتاعة C، استخدام متغير غير معرف <code>ledpin</code> بدل <code>PWM_PIN</code>، وحساب <code>duty</code> بدون الضرب في 100!"
          }
        },
        {
          "id": "sec6-pwm-task",
          "title": "3. 🆕 `PWM_Task.pdf` & Proteus RPI3 Simulation: 10 Functions of PWM & LED Fade Circuit",
          "titleAr": "3. 🆕 ملف `PWM_Task.pdf` ومحاكاة Proteus: الوظائف الـ 10 للـ PWM ودائرة تدرج إضاءة LED",
          "en": "Complete theory and Proteus 8 simulation (<code>Screenshot_(99)–(104).png</code>: <code>RPI3 GPIO18 → LED-RED → 220 Ω → GND</code>) from <code>PWM_Task.pdf</code>.",
          "ar": "الوظائف العشر لتعديل عرض النبضة PWM وتجربة المحاكاة على Proteus 8 (<code>GPIO18 → LED أحمر → مقاومة 220 أوم → GND</code>) مع تصحيح أخطاء كود الملف.",
          "points": [
            {
              "head": "📋 10 Common Functions / Applications of PWM (`PWM_Task.pdf` p. 3)",
              "en": "1) LED dimming / brightness control (5-level waveform: <code>0%, 20%, 50%, 80%, 100%</code>) · 2) DC motor speed control · 3) Servo motor angle positioning · 4) Power delivery &amp; voltage regulation (SMPS) · 5) Audio / tone synthesis · 6) Heating element / thermal power control · 7) Fan speed control · 8) Telecommunications / signal encoding · 9) Solar charge controllers · 10) Analog voltage synthesis (via low-pass RC filter / DAC).",
              "ar": "<strong>الاستخدامات العشر للـ PWM:</strong> (1) التحكم في سطوع الـ LED، (2) سرعة محرك DC، (3) زاوية محرك السيرفو، (4) تنظيم الجهد والقدرة، (5) توليد الصوت، (6) التحكم في السخانات، (7) سرعة المراوح، (8) الاتصالات، (9) شواحن الطاقة الشمسية، (10) توليد جهد تناظري عبر فلتر RC."
            }
          ],
          "code": {
            "title": "Fixed Proteus RPI3 LED Fade Script (GPIO 18 → LED-RED → 220 Ω → GND)",
            "text": "import RPi.GPIO as GPIO\nfrom time import sleep\n\nledpin = 18                       # Hardware PWM0 on GPIO 18 (NOT GPIO19!)\nGPIO.setwarnings(False)\nGPIO.setmode(GPIO.BCM)\nGPIO.setup(ledpin, GPIO.OUT)\n\npi_pwm = GPIO.PWM(ledpin, 1000)   # 1 kHz PWM frequency\npi_pwm.start(0)                   # Start at 0% duty cycle\n\ntry:\n    while True:\n        for duty in range(0, 101, 1):      # Fade UP 0% -> 100%\n            pi_pwm.ChangeDutyCycle(duty)\n            sleep(0.01)\n        sleep(0.2)\n        for duty in range(100, -1, -1):    # Fade DOWN 100% -> 0%\n            pi_pwm.ChangeDutyCycle(duty)\n            sleep(0.01)\n        sleep(0.2)\nexcept KeyboardInterrupt:\n    pi_pwm.stop()\n    GPIO.cleanup()"
          },
          "callout": {
            "type": "warn",
            "title": "⚠️ 3 Code Bugs Spotted in `PWM_Task.pdf`!",
            "en": "1) Imports <code>from time import sleep</code>, then calls <code>time.sleep(0.2)</code> → crashes with <strong><code>NameError: name 'time' is not defined</code></strong>! Use <code>sleep(0.2)</code> or <code>import time</code>.<br>2) Inline comment wrongly says <code>#GPIO19</code> while code sets <code>ledpin = 18</code> (confirmed by Proteus screenshots on <code>GPIO18</code>).<br>3) Original loop caps brightness at 50% (<code>range(0, 51)</code>) instead of full 0–100%.",
            "ar": "1) الملف استورد <code>from time import sleep</code> ثم استدعى <code>time.sleep(0.2)</code> مما يسبب خطأ <code>NameError</code>!<br>2) التعليق كتب <code>#GPIO19</code> بالخطأ رغم أن الدبوس الفعلي <code>GPIO18</code>.<br>3) الحلقة الأصلية تتوقف عند 50% فقط."
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "title": "شرح PWM و Duty Cycle والتردد ببساطة — م. سمير عباس",
          "url": "https://www.youtube.com/watch?v=N3X2CS-CO6Y",
          "note": "شرح عربي واضح لعرض النبضة، Duty Cycle، وحساب الجهد المتوسط."
        },
        {
          "lang": "EN",
          "title": "PWM Fundamentals with Raspberry Pi and Python — Circuits2Robotics",
          "url": "https://www.youtube.com/watch?v=dFAZZaPatgk",
          "note": "Direct Raspberry Pi GPIO.PWM() & duty-cycle control tutorial."
        }
      ],
      "quiz": [
        {
          "q": "If a 3.3V PWM signal is HIGH for 3 ms and LOW for 7 ms, what are the Duty Cycle and average V_out?",
          "qAr": "إذا كانت إشارة PWM بجهد 3.3 فولت في حالة HIGH لمدة 3ms و LOW لمدة 7ms، فما قيمة Duty Cycle و V_out؟",
          "options": [
            "70%, 2.31 V",
            "30%, 0.99 V",
            "43%, 1.42 V",
            "50%, 1.65 V"
          ],
          "correct": 1,
          "expEn": "Duty = t_H / (t_H + t_L) = 3 / (3 + 7) = 0.30 = 30%; V_out = 0.30 × 3.3 = 0.99 V.",
          "expAr": "Duty Cycle = 3 / (3 + 7) = 30%، ومتوسط الجهد V_out = 0.3 × 3.3 = 0.99 فولت."
        },
        {
          "q": "Which 4 BCM GPIO pins support Hardware PWM on Raspberry Pi 4?",
          "qAr": "ما هي أطراف BCM الأربعة التي تدعم Hardware PWM على Raspberry Pi 4؟",
          "options": [
            "GPIO 12, 13, 18, 19",
            "GPIO 8, 9, 10, 11",
            "GPIO 2, 3, 4, 5",
            "GPIO 14, 15, 16, 17"
          ],
          "correct": 0,
          "expEn": "PWM0 = GPIO 12 (Pin 32) & GPIO 18 (Pin 12); PWM1 = GPIO 13 (Pin 33) & GPIO 19 (Pin 35).",
          "expAr": "أطراف PWM0 هي GPIO 12 و 18، وأطراف PWM1 هي GPIO 13 و 19."
        },
        {
          "q": "What valid range does `pi_pwm.ChangeDutyCycle(duty)` accept in `RPi.GPIO`?",
          "qAr": "ما هو المدى الصحيح الذي تقبله الدالة ChangeDutyCycle في مكتبة RPi.GPIO؟",
          "options": [
            "0.0 to 1.0",
            "0 to 100 (percentage)",
            "0 to 255",
            "0 to 4095"
          ],
          "correct": 1,
          "expEn": "`ChangeDutyCycle` takes a percentage from 0.0 to 100.0 (which is why `voltage / 3.3` in the slide needed `* 100`).",
          "expAr": "تقبل نسبة مئوية من 0 إلى 100."
        },
        {
          "q": "For a 12-bit bipolar ADC spanning −5V to +5V, what voltage corresponds to digital value `0` and digital value `2047.5`?",
          "qAr": "لمحول Bipolar ADC بدقة 12-بت ومدى من −5V إلى +5V، كم فولت تقابل القيمة 0 والقيمة 2047.5؟",
          "options": [
            "0 V and +2.5 V",
            "−5 V and 0 V",
            "+5 V and 0 V",
            "−2.5 V and +2.5 V"
          ],
          "correct": 1,
          "expEn": "V = [(5 − (−5))/4095] × value + (−5): value = 0 gives −5 V, value = 2047.5 gives 0 V, value = 4095 gives +5 V.",
          "expAr": "القيمة 0 تعطي أقل جهد (−5V)، ومنتصف المدى 2047.5 يعطي 0V."
        },
        {
          "q": "In `pi_pwm = GPIO.PWM(18, 1000)`, what do the arguments `18` and `1000` represent?",
          "qAr": "في السطر GPIO.PWM(18, 1000)، ماذا يمثل الرقم 18 والرقم 1000؟",
          "options": [
            "18 Hz frequency, 1000% duty",
            "Pin number (GPIO 18), Frequency = 1000 Hz",
            "18 ms period, 1000 ms delay",
            "18V supply, 1000 Ω resistor"
          ],
          "correct": 1,
          "expEn": "The first argument is the GPIO channel (18) and the second is the PWM frequency in Hertz (1000 Hz).",
          "expAr": "الأول رقم الطرف (GPIO 18) والثاني تردد موجة الـ PWM بالهرتز (1000 Hz)."
        }
      ]
    },
    {
      "id": "sec7",
      "kind": "section",
      "badge": "Section / Lab 7",
      "shortTitle": "Sec 7: DC Motors & H-Bridge",
      "shortTitleAr": "س7: محرك DC وقنطرة H و BA6208F",
      "title": "Section & Lab 7: DC Motors, Transistor Drivers, Back EMF Protection, H-Bridge & BA6208F",
      "titleAr": "السكشن والمعمل السابع: تركيب محرك الـ DC، الترانزستور، حماية الـ Back EMF، قنطرة H وشريحة BA6208F",
      "summary": "4 parts of a DC motor (Stator, Armature, Brush, Commutator), NPN 2N3904 transistor switch, Back EMF & reverse-biased flyback diode, discrete 4-transistor H-bridge, BA6208F IC pinout, and Python direction control.",
      "summaryAr": "مكونات محرك DC الأربعة، تشغيل الموتور بترانزستور NPN 2N3904، ظاهرة القوة الدافعة العكسية (Back EMF) وحمايتها بدايود التوصيل العكسي (Flyback Diode)، قنطرة H، شريحة BA6208F، وكود التحكم في الاتجاه.",
      "sources": [
        "Eng Heba Sec 7.pptx",
        "Sections(Eng Ahmed)/LAB_7.pdf",
        "new/Motor_Connections.pdf",
        "new/lect 8 DC and Servo Motors.pdf (H-Bridge states)"
      ],
      "tags": [
        "DC motor",
        "stator",
        "armature",
        "brush",
        "commutator",
        "Back EMF",
        "flyback diode",
        "H-bridge",
        "BA6208F",
        "2N3904"
      ],
      "blocks": [
        {
          "title": "1. DC Motor Construction, Back EMF Protection & H-Bridge",
          "titleAr": "1. تركيب محرك DC، الحماية من Back EMF، وفكرة الـ H-Bridge",
          "en": "A DC motor converts DC electrical energy into mechanical rotation via magnetic field interaction. Never drive a DC motor directly from a Raspberry Pi GPIO pin (too little current + inductive spikes will fry the Pi!).",
          "ar": "ممنوع تماماً توصل موتور DC مباشرة على طرف GPIO في الراسبيري باي لأن تياره عالي وبيولّد شرارة جهد عكسي (Back EMF) تحرق البوردة! لازم نستخدم درايفر وحماية:",
          "points": [
            {
              "head": "4 Main Parts of a DC Motor",
              "en": "1. <strong>Field System (Stator):</strong> Stationary coils/magnets creating the magnetic field.<br>2. <strong>Armature (Rotor):</strong> Rotating windings generating mechanical torque.<br>3. <strong>Brush:</strong> Conductive contacts supplying current to the spinning armature.<br>4. <strong>Commutator:</strong> Mechanical rotary switch reversing current in armature coils each half-turn.",
              "ar": "1) <strong>Stator</strong>: الجزء الثابت المولّد للمجال المغناطيسي. 2) <strong>Armature</strong>: العضو الدوّار. 3) <strong>Brush</strong>: الفحمات التي توصل التيار. 4) <strong>Commutator</strong>: عضو التوحيد اللي بيعكس اتجاه التيار في ملفات الدوار."
            },
            {
              "head": "Back EMF & Flyback Diode + Discrete H-Bridge + BA6208F IC",
              "en": "• <strong>Back EMF:</strong> Opposing voltage spike generated by motor inductance when switched OFF → suppressed by a <strong>reverse-biased flyback (freewheeling) diode</strong> wired in parallel across the motor.<br>• <strong>Discrete H-Bridge:</strong> 4 transistors (2 PNP high-side + 2 NPN low-side) + 4 clamping diodes; turning ON diagonal pairs reverses current direction (CW ↔ CCW).<br>• <strong>BA6208F IC (on Hanback Kit):</strong> 8-pin driver IC (<code>Pin 1: VCC +5V, Pin 2: BOUT, Pin 4: AOUT, Pin 5: BIN, Pin 8: AIN, Pins 3&amp;7: GND</code>) with 4 external <code>LL4148</code> flyback diodes.",
              "ar": "• <strong>Back EMF:</strong> جهد عكسي مفاجئ يظهر عند فصل الموتور؛ نحمي الدائرة بوضع <strong>دايود (Flyback Diode)</strong> على التوازي مع الموتور بانحياز عكسي.<br>• <strong>قنطرة H-Bridge:</strong> عبارة عن 4 ترانزستورات (كل زوج قطري بيشتغل مع بعض عشان يعكس اتجاه التيار وبالتالي يعكس اتجاه الدوران). في المعمل موجودة جاهزة في شريحة <strong>BA6208F</strong>."
            }
          ],
          "code": {
            "title": "dc_motor.py — DC Motor Direction Control (IN1=GPIO17, IN2=GPIO18)",
            "text": "import RPi.GPIO as GPIO\nimport time\n\nIN1_PIN, IN2_PIN = 17, 18\nGPIO.setmode(GPIO.BCM)\nGPIO.setup(IN1_PIN, GPIO.OUT)\nGPIO.setup(IN2_PIN, GPIO.OUT)\n\ndef clockwise():\n    GPIO.output(IN1_PIN, True)\n    GPIO.output(IN2_PIN, False)\n\ndef counterclockwise():\n    GPIO.output(IN1_PIN, False)\n    GPIO.output(IN2_PIN, True)\n\ndef stop():\n    GPIO.output(IN1_PIN, False)\n    GPIO.output(IN2_PIN, False)\n\ntry:\n    while True:\n        clockwise(); time.sleep(5)\n        stop(); time.sleep(1)\n        counterclockwise(); time.sleep(5)\n        stop(); time.sleep(1)\nexcept KeyboardInterrupt:\n    GPIO.cleanup()"
          }
        },
        {
          "id": "sec7-new-flyback",
          "title": "2. 🆕 Lab-Relevant Gems from `Motor_Connections.pdf` & `lect 8`: Inductive Kickback Math & 4 H-Bridge States",
          "titleAr": "2. 🆕 إضافات عملية مهمة للسكشن من `Motor_Connections.pdf`: معادلة دايود الحماية وحالات H-Bridge الأربع",
          "en": "Directly complements Lab 7's DC motor transistor driver &amp; H-Bridge circuits — high-yield practical questions for the Final Exam.",
          "ar": "مكمل مباشر لمعمل 7 (قيادة موتور DC بالترانزستور وقنطرة H-Bridge) — تفاصيل عملية مهمة جداً للفاينال.",
          "formulas": [
            {
              "label": "Inductive Turn-Off Voltage With vs. Without Freewheeling Diode (`Motor_Connections.pdf`)",
              "html": "WITHOUT Diode: V<sub>C</sub> = V<sub>DD</sub> + V<sub>RM</sub> &nbsp;⇒&nbsp; <strong>NPN Breakdown!</strong><br>WITH Freewheeling Diode (1N4004 on D880): V<sub>C</sub> = V<sub>DD</sub> + 0.7 V &nbsp;⇒&nbsp; <strong>Safely Clamped!</strong>",
              "ar": "بدون دايود حماية يقفز جهد المجمع إلى <code>V<sub>DD</sub> + V<sub>RM</sub></code> فيحترق الترانزستور؛ ومع دايود <code>1N4004</code> (عكسي على التوازي مع الموتور) يُقيد الجهد عند <code>V<sub>DD</sub> + 0.7V</code> فقط."
            }
          ],
          "table": {
            "headers": [
              "S1 (Top-L)",
              "S2 (Bot-L)",
              "S3 (Top-R)",
              "S4 (Bot-R)",
              "H-Bridge Motor State · الحالة"
            ],
            "rows": [
              [
                "OFF",
                "OFF",
                "OFF",
                "OFF",
                "<strong>Coast (Free-wheel)</strong> · دوران حر"
              ],
              [
                "<strong>ON</strong>",
                "OFF",
                "OFF",
                "<strong>ON</strong>",
                "<strong>Forward (CW)</strong> · أمامي"
              ],
              [
                "OFF",
                "<strong>ON</strong>",
                "<strong>ON</strong>",
                "OFF",
                "<strong>Reverse (CCW)</strong> · عكسي"
              ],
              [
                "OFF",
                "<strong>ON</strong>",
                "OFF",
                "<strong>ON</strong>",
                "<strong>Dynamic Brake</strong> · فرملة سريعة (قصر الأطراف)"
              ],
              [
                "<strong>ON</strong>",
                "<strong>ON</strong>",
                "—",
                "—",
                "<strong>⛔ Short Circuit (Shoot-Through!)</strong> · قفلة مدمرة!"
              ]
            ]
          },
          "points": [
            {
              "head": "🔧 Concrete Driver & 4-Diode H-Bridge Protection (`Motor_Connections.pdf`)",
              "en": "• Single-direction driver uses <code>D880</code> NPN + <code>1N4004</code> flyback diode + <code>R1 = 1 kΩ</code> base resistor to switch a <code>12V</code> load from <code>3.3V</code> RPi GPIO.<br>• A full 4-transistor H-Bridge needs <strong>4 freewheeling diodes (<code>D1–D4</code>)</strong>, one across each transistor.<br>• <em>Slide Erratum (p.1):</em> Title says \"Emitter Load\", but schematic actually shows a <strong>Collector Load</strong>.",
              "ar": "• الدائرة العملية للاتجاه الواحد: ترانزستور <code>D880</code> + دايود <code>1N4004</code> + مقاومة قاعدة <code>1kΩ</code>.<br>• قنطرة H-Bridge كاملة تحتاج <strong>4 دايودات حماية (<code>D1–D4</code>)</strong>."
            }
          ]
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "title": "شرح H-Bridge ودرايفر L298N للتحكم في موتور DC — Morsi Hamed",
          "url": "https://www.youtube.com/watch?v=5kt4FlGOb8s",
          "note": "شرح عربي مفصل لمبدأ عمل قنطرة H وعكس اتجاه موتور الـ DC."
        },
        {
          "lang": "EN",
          "title": "DC Motor Control: L298N, H-Bridge & PWM Explained — How To Mechatronics",
          "url": "https://www.youtube.com/watch?v=I7IFsQ4tQU8",
          "note": "Clean animations of H-bridge switching, Back-EMF protection & PWM speed control."
        }
      ],
      "quiz": [
        {
          "q": "What component is placed in parallel across a DC motor (reverse-biased) to protect transistors from Back EMF voltage spikes?",
          "qAr": "ما العنصر الذي يوضع على التوازي مع محرك DC بانحياز عكسي لحماية الترانزستور من شرارة الـ Back EMF؟",
          "options": [
            "Pull-up resistor",
            "Flyback (freewheeling) diode",
            "Potentiometer",
            "LDR sensor"
          ],
          "correct": 1,
          "expEn": "A reverse-biased flyback diode provides a safe recirculation path for inductive current when the motor switches off, suppressing voltage spikes.",
          "expAr": "دايود الحماية (Flyback Diode) يفرّغ الطاقة المغناطيسية المختزنة في ملفات الموتور بأمان عند الفصل."
        },
        {
          "q": "Why do we need an H-Bridge instead of a single NPN transistor to control a DC motor?",
          "qAr": "لماذا نحتاج قنطرة H-Bridge بدلاً من ترانزستور واحد للتحكم في محرك DC؟",
          "options": [
            "A single transistor cannot turn a motor ON",
            "An H-Bridge allows reversing current direction to spin the motor both CW and CCW",
            "H-Bridges convert AC to DC",
            "H-Bridges measure motor temperature"
          ],
          "correct": 1,
          "expEn": "A single transistor only controls ON/OFF (and speed via PWM) in ONE direction; an H-Bridge's 4 switches allow reversing polarity for bidirectional control.",
          "expAr": "الترانزستور الواحد يشغّل الموتور في اتجاه واحد فقط، أما الـ H-Bridge فتعكس قطبية التيار لتدويره في الاتجاهين (مع وعكس عقارب الساعة)."
        },
        {
          "q": "Which of the following is NOT one of the 4 basic parts of a brushed DC motor?",
          "qAr": "أي مما يلي ليس من الأجزاء الأربعة الأساسية لمحرك الـ DC؟",
          "options": [
            "Stator (Field system)",
            "Armature",
            "Commutator & Brushes",
            "Wheatstone Bridge"
          ],
          "correct": 3,
          "expEn": "The 4 parts of a DC motor are Field System (Stator), Armature, Brush, and Commutator.",
          "expAr": "الأجزاء الأربعة هي: Stator و Armature و Brush و Commutator (أما قنطرة ويتستون فهي لحساسات الإنفعال)."
        },
        {
          "q": "In `dc_motor.py`, what signals on `(IN1_PIN, IN2_PIN)` spin the motor clockwise vs. stop it?",
          "qAr": "في كود dc_motor.py، ما هي قيم (IN1, IN2) للدوران مع عقارب الساعة وللإيقاف؟",
          "options": [
            "(True, True) for CW; (False, True) for Stop",
            "(True, False) for CW; (False, False) for Stop",
            "(False, False) for CW; (True, True) for Stop",
            "Both inputs must always be HIGH"
          ],
          "correct": 1,
          "expEn": "(True, False) = clockwise, (False, True) = counterclockwise, (False, False) = stop.",
          "expAr": "(True, False) للدوران مع عقارب الساعة، (False, True) لعكسها، و (False, False) للإيقاف."
        },
        {
          "q": "On the Hanback Lab Kit, what 8-pin motor driver IC is used in Lab 7?",
          "qAr": "ما رقم شريحة درايفر الموتور ذات الـ 8 أطراف الموجودة في حقيبة Hanback في المعمل السابع؟",
          "options": [
            "MCP3208",
            "BA6208F",
            "LM393",
            "HCTL-2016"
          ],
          "correct": 1,
          "expEn": "The Hanback kit uses the 8-pin BA6208F reversible motor driver IC protected by four LL4148 diodes.",
          "expAr": "شريحة BA6208F ذات الـ 8 أطراف."
        }
      ]
    },
    {
      "id": "sec8",
      "kind": "section",
      "badge": "Section / Lab 8",
      "shortTitle": "Sec 8: L298N & Servo Motors",
      "shortTitleAr": "س8: درايفر L298N ومحركات السيرفو",
      "title": "Section & Lab 8: L298N Dual H-Bridge (Speed + Direction), Op-Amp Gain & Servo Motors (SG90 / MG996R)",
      "titleAr": "السكشن والمعمل الثامن: درايفر L298N (سرعة واتجاه)، مكبر العمليات غير العاكس، ومحركات السيرفو SG90",
      "summary": "L298N pinout, onboard 78M05 regulator, direction truth table, PWM speed control on ENA/ENB, non-inverting op-amp gain formula (LAB 8), SG90/MG996R servo specs, wire colors, and 50 Hz (1–2 ms / 5–10% duty) angle-to-PWM formula.",
      "summaryAr": "توصيل وجدول حقيقة درايفر L298N والتحكم في السرعة عبر ENA بالـ PWM، قانون كسب المكبر غير العاكس، محرك السيرفو SG90 وألوان أسلاكه، ومعادلة تحويل الزاوية إلى Duty Cycle على تردد 50 Hz.",
      "sources": [
        "Eng Heba Sec 8.pptx",
        "Sections(Eng Ahmed)/LAB_8.pdf",
        "Sections(Eng Ahmed)/LAB_7.pdf (pp.14–22)",
        "new/lect 8 DC and Servo Motors.pdf (Servo wires & closed-loop)"
      ],
      "tags": [
        "L298N",
        "ENA",
        "ENB",
        "78M05",
        "op-amp",
        "servo",
        "SG90",
        "MG996R",
        "50 Hz",
        "duty cycle"
      ],
      "blocks": [
        {
          "title": "1. L298N Dual H-Bridge Motor Driver & Non-Inverting Op-Amp",
          "titleAr": "1. درايفر L298N المزدوج (سرعة + اتجاه) + معادلة مكبر العمليات",
          "en": "<strong>L298N</strong> drives up to <strong>2 DC motors</strong> (Motor A: <code>IN1/IN2 → OUT1/OUT2</code>, <code>ENA</code>; Motor B: <code>IN3/IN4 → OUT3/OUT4</code>, <code>ENB</code>). Supply <code>VS = 5–12V</code> (motor power), <code>VSS = 5–7V</code> (logic via onboard <code>78M05</code>), and <strong>ALWAYS connect L298N GND to Raspberry Pi GND</strong>! Apply <strong>PWM to <code>ENA/ENB</code></strong> to control motor speed (e.g., <code>IN1=GPIO17, IN2=GPIO18, ENA=GPIO19</code>).",
          "ar": "شريحة <strong>L298N</strong> تقدر تشغل موتورين DC معاً وتتحكم في <strong>اتجاههم</strong> عن طريق <code>IN1/IN2</code> وفي <strong>سرعتهم</strong> بتوصيل إشارة <strong>PWM على طرف <code>ENA</code></strong>! ولازم دايماً تربط <strong>GND الدرايفر مع GND الراسبيري باي</strong> (أرضي مشترك).",
          "table": {
            "headers": [
              "IN1",
              "IN2",
              "Motor A Behavior (EN)",
              "حالة الموتور (AR)"
            ],
            "rows": [
              [
                "<code>0</code> (LOW)",
                "<code>0</code> (LOW)",
                "Motor OFF (Coast)",
                "متوقف (حُر)"
              ],
              [
                "<code>1</code> (HIGH)",
                "<code>0</code> (LOW)",
                "Forward (CW)",
                "دوران للأمام"
              ],
              [
                "<code>0</code> (LOW)",
                "<code>1</code> (HIGH)",
                "Backward (CCW)",
                "دوران للخلف"
              ],
              [
                "<code>1</code> (HIGH)",
                "<code>1</code> (HIGH)",
                "Motor OFF (Brake)",
                "متوقف (فرملة)"
              ]
            ]
          },
          "formulas": [
            {
              "label": "Non-Inverting Op-Amp Gain (Unique to Eng Ahmed LAB_8.pdf p.3)",
              "html": "Gain = <span class=\"frac\"><span class=\"num\">V<sub>out</sub></span><span class=\"den\">V<sub>in</sub></span></span> = 1 + <span class=\"frac\"><span class=\"num\">R<sub>f</sub></span><span class=\"den\">R<sub>in</sub></span></span> &nbsp;&nbsp;|&nbsp;&nbsp; V<sub>out</sub> = Gain × V<sub>in</sub>",
              "ar": "معادلة مكبر العمليات غير العاكس (Non-Inverting Op-Amp) الموجودة في بداية <code>LAB_8.pdf</code>."
            }
          ]
        },
        {
          "title": "2. Servo Motors (SG90 & MG996R) & 50 Hz PWM Angle Formula",
          "titleAr": "2. محركات السيرفو (SG90 / MG996R) ومعادلة الزاوية على 50 Hz",
          "en": "A <strong>Servo Motor</strong> = DC motor + <strong>position feedback control loop</strong> + <strong>gearbox</strong>. Unlike a DC motor (controls speed/direction), a Servo controls exact <strong>angle</strong>!<br>• <strong>SG90 Micro Servo:</strong> ~180° range (±90°), 4.8–6V, ~1.8–2.2 kg·cm torque, ~0.1 s/60°. Wires: <strong>Brown = GND, Red = VCC, Orange = Signal</strong>.<br>• <strong>MG996R:</strong> 120° range (±60°).<br>• <strong>50 Hz PWM Control (Period T = 20 ms = 0.02 s):</strong> <code>1.0 ms (5%) = 0° (−90°)</code> · <code>1.5 ms (7.5%) = 90° (0° neutral)</code> · <code>2.0 ms (10%) = 180° (+90°)</code>!",
          "ar": "محرك <strong>السيرفو</strong> عبارة عن موتور DC + تروس (Gearbox) + حساس موضع (Feedback) عشان يتحكم في <strong>الزاوية</strong> بدقة. ألوان أسلاك SG90: <strong>بني = GND، أحمر = VCC، برتقالي = Signal</strong>. بيشتغل بإشارة PWM ترددها <strong>50 Hz (الزمن الدوري 20 ms)</strong>: نبضة <code>1 ms (5%) = 0°</code>، و<code>1.5 ms (7.5%) = 90°</code>، و<code>2 ms (10%) = 180°</code>.",
          "formulas": [
            {
              "label": "Servo Pulse Width & Duty Cycle Formula (50 Hz, T = 0.02 s)",
              "html": "pulse(θ) = 0.001 + <span class=\"frac\"><span class=\"num\">θ</span><span class=\"den\">180</span></span> × (0.002 − 0.001) &nbsp;(sec) &nbsp;&nbsp;|&nbsp;&nbsp; <b>Duty (%) = <span class=\"frac\"><span class=\"num\">pulse(θ)</span><span class=\"den\">0.02</span></span> × 100 = 5 + <span class=\"frac\"><span class=\"num\">θ</span><span class=\"den\">36</span></span></b>",
              "ar": "اختصار سريع للتحقق في الامتحان: <strong><code>Duty (%) = 5 + θ / 36</code></strong> (جرّبها: عند θ=0 ← 5%؛ عند θ=90 ← 7.5%؛ عند θ=180 ← 10%!)."
            }
          ],
          "code": {
            "title": "Lab 8 Servo Sweep Code (Fixed Missing ')' Bug from Slides!)",
            "text": "import RPi.GPIO as GPIO\nimport time\n\nServo_pin = 18\nGPIO.setmode(GPIO.BCM)\nGPIO.setup(Servo_pin, GPIO.OUT)\nservo = GPIO.PWM(Servo_pin, 50)   # 50 Hz -> Period = 20 ms\nservo.start(0)\n\ndef setAngle(angle):\n    pulse = 0.001 + (angle / 180.0) * (0.002 - 0.001)  # Fixed missing ')'!\n    return (pulse / 0.02) * 100.0\n\ntry:\n    while True:\n        for angle in range(0, 181, 20):\n            servo.ChangeDutyCycle(setAngle(angle))\n            time.sleep(2)\n        for angle in range(180, -1, -20):\n            servo.ChangeDutyCycle(setAngle(angle))\n            time.sleep(2)\nexcept KeyboardInterrupt:\n    servo.stop()\n    GPIO.cleanup()"
          }
        },
        {
          "id": "sec8-new-servo",
          "title": "3. 🆕 Lab-Relevant Servo Details from `lect 8`: Internal Closed-Loop & 2nd Wire Color Standard",
          "titleAr": "3. 🆕 تفاصيل عملية إضافية للسيرفو: الحلقة المغلقة الداخلية ومعيار ألوان الأسلاك الثاني",
          "en": "Quick high-yield lab additions for SG90 / MG996R servo questions in the Final Exam.",
          "ar": "إضافات سريعة ومهمة لأسئلة السيرفو في الامتحان النهائي.",
          "points": [
            {
              "head": "🔄 Internal Closed-Loop & Both Wire Color Standards",
              "en": "• <strong>Internal Loop:</strong> <code>PWM Command → Pulse-to-Voltage → Error Amp (compares with internal Potentiometer) → H-Bridge → DC Motor → Gear Train → Shaft + Pot</code>.<br>• <strong>Both Wire Color Standards:</strong> Standard A: <code>Brown = GND, Red = +5V, Orange = Signal</code> | Standard B: <strong><code>Black = GND, Red = +5V, Yellow = Signal</code></strong>.<br>• <strong>RPi 100 Hz Formula Note (`lect 8`):</strong> At <code>100 Hz</code> (instead of standard <code>50 Hz</code>), duty cycle scales to <code>angle / 10 + 2.5</code> (and watch out for slide typo <code>import RPi</code> instead of <code>import RPi.GPIO as GPIO</code>).",
              "ar": "• <strong>الحلقة الداخلية:</strong> المقاومة المتغيرة الداخلية (Potentiometer) هي اللي بتبعت التغذية الراجعة للزاوية لمكبر الخطأ.<br>• <strong>ألوان الأسلاك:</strong> إما <code>بني/أحمر/برتقالي</code> أو <strong><code>أسود=GND / أحمر=+5V / أصفر=إشارة</code></strong>."
            }
          ]
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "title": "محرك السيرفو SG90: تركيبه الداخلي والتحكم بزواياه — Jawher Sebai",
          "url": "https://www.youtube.com/watch?v=N9GUpyEwt0o",
          "note": "شرح عربي لتركيب السيرفو الداخلي (المقاومة المتغيرة Closed-Loop) ونبضات التحكم."
        },
        {
          "lang": "EN",
          "title": "Master Servo SG90 in 5 Minutes — Hack The Wire",
          "url": "https://www.youtube.com/watch?v=tCYVFxigR3o",
          "note": "Fast 5-minute guide covering 50 Hz PWM (1ms/1.5ms/2ms → 0°/90°/180°)."
        },
        {
          "lang": "EN",
          "title": "L298N Dual H-Bridge: DC Motor Speed & Direction with PWM — Electro Nerds Academy",
          "url": "https://www.youtube.com/watch?v=NdwmwgUiK3g",
          "note": "Quick recap of IN1/IN2 truth table and ENA PWM speed control."
        }
      ],
      "quiz": [
        {
          "q": "On an L298N driver, which pin receives the PWM signal to control Motor A's SPEED?",
          "qAr": "في درايفر L298N، أي طرف يستقبل إشارة الـ PWM للتحكم في سرعة الموتور A؟",
          "options": [
            "IN1",
            "OUT1",
            "ENA",
            "VSS"
          ],
          "correct": 2,
          "expEn": "IN1/IN2 select direction, while ENA (Enable A) accepts a PWM signal to vary Motor A's speed (and ENB for Motor B).",
          "expAr": "طرف ENA للتحكم في سرعة الموتور A بالـ PWM، بينما IN1 و IN2 لتحديد الاتجاه."
        },
        {
          "q": "According to the L298N truth table, what happens when IN1 = HIGH and IN2 = HIGH?",
          "qAr": "طبقاً لجدول حقيقة L298N، ماذا يحدث عندما يكون IN1 = 1 و IN2 = 1؟",
          "options": [
            "Maximum speed forward",
            "Motor OFF (Brake)",
            "Reverse at half speed",
            "Driver explodes"
          ],
          "correct": 1,
          "expEn": "Both (0, 0) and (1, 1) stop the motor (0,0 = coast; 1,1 = active brake).",
          "expAr": "يتوقف الموتور (حالة فرملة Brake)، وكذلك عند (0, 0) يتوقف."
        },
        {
          "q": "For a standard SG90 servo driven at 50 Hz (T = 20 ms), what pulse width and duty cycle command the neutral 90° (0° center) position?",
          "qAr": "لمحرك سيرفو SG90 يعمل على تردد 50 Hz، ما عرض النبضة ونسبة الـ Duty Cycle لزاوية المنتصف 90°؟",
          "options": [
            "1.0 ms (5%)",
            "1.5 ms (7.5%)",
            "2.0 ms (10%)",
            "10 ms (50%)"
          ],
          "correct": 1,
          "expEn": "At 50 Hz (20 ms period): 1 ms (5%) = 0°, 1.5 ms (7.5%) = 90° neutral, 2 ms (10%) = 180°.",
          "expAr": "عند 90° يكون عرض النبضة 1.5 ms أي Duty Cycle = 1.5/20 × 100 = 7.5%."
        },
        {
          "q": "What are the wire colors of an SG90 servo motor for GND, VCC, and Signal?",
          "qAr": "ما هي ألوان أسلاك محرك السيرفو SG90 لكل من GND و VCC و Signal؟",
          "options": [
            "Black=Signal, White=GND, Blue=VCC",
            "Brown=GND, Red=VCC, Orange=Signal",
            "Red=GND, Brown=VCC, Green=Signal",
            "Yellow=GND, Red=Signal, Brown=VCC"
          ],
          "correct": 1,
          "expEn": "SG90 wire code: Brown = GND, Red = VCC (4.8–6V), Orange = PWM Signal.",
          "expAr": "البني للأرضي (GND)، الأحمر للباور (VCC)، والبرتقالي لإشارة التحكم (Signal)."
        },
        {
          "q": "For a Non-Inverting Op-Amp (Lab 8) with R_f = 20 kΩ and R_in = 10 kΩ, what is the voltage gain?",
          "qAr": "لمكبر عمليات غير عاكس (Non-Inverting Op-Amp) بمقاومات Rf = 20kΩ و Rin = 10kΩ، ما قيمة الكسب (Gain)؟",
          "options": [
            "2",
            "3",
            "−2",
            "0.5"
          ],
          "correct": 1,
          "expEn": "Gain = 1 + (R_f / R_in) = 1 + (20 / 10) = 3.",
          "expAr": "الكسب = 1 + (Rf / Rin) = 1 + 2 = 3."
        }
      ]
    },
    {
      "id": "sec9",
      "kind": "section",
      "badge": "Section / Lab 9",
      "shortTitle": "Sec 9: Stepper Motors",
      "shortTitleAr": "س9: محركات الخطوة (Stepper)",
      "title": "Section & Lab 9: Stepper Motors (Unipolar vs Bipolar), Stepper vs Servo Comparison & Full-Step Code",
      "titleAr": "السكشن والمعمل التاسع: محركات الخطوة (Unipolar و Bipolar)، المقارنة مع السيرفو، ودرايفر L293D / L298N",
      "summary": "Stepper motor working principle, Unipolar (5/6 wires) vs Bipolar (4 wires), complete Stepper vs Servo comparison table, L293D & L298N stepper wiring, Full-Step two-phase-on sequence, and flagging Eng Heba's sleep indentation bug.",
      "summaryAr": "فكرة عمل محرك الخطوة، الفرق بين Unipolar (5/6 أسلاك) و Bipolar (4 أسلاك)، جدول المقارنة الكامل بين Stepper و Servo، توصيلات L293D و L298N، تتابع الخطوة الكاملة (Full-Step)، وتنبيه خطأ الـ Indentation في كود السلايد.",
      "sources": [
        "Eng Heba Sec 9.pptx",
        "Sections(Eng Ahmed)/LAB_9.pdf",
        "new/lect 10 Motors_Intro Robotics_Stepper Motor.pdf (4 Drive Modes)"
      ],
      "tags": [
        "stepper motor",
        "unipolar",
        "bipolar",
        "servo vs stepper",
        "L293D",
        "L298N",
        "full-step",
        "step sequence"
      ],
      "blocks": [
        {
          "title": "1. Unipolar vs. Bipolar Stepper & Stepper vs. Servo Comparison",
          "titleAr": "1. الفرق بين Unipolar و Bipolar + المقارنة الشاملة بين Stepper و Servo",
          "en": "A <strong>Stepper Motor</strong> is a brushless DC motor that rotates in discrete equal angular steps (smaller step angle ⇒ higher precision).<br>• <strong>Unipolar (5 or 6 wires):</strong> Has center taps on coils; unidirectional current; simpler to drive, lower torque.<br>• <strong>Bipolar (4 wires):</strong> No center tap; bidirectional current via an <strong>H-bridge (L293D / L298N)</strong>; <strong>higher torque</strong>!",
          "ar": "محرك الخطوة بيدور في خطوات زاوية متساوية ودقيقة بدون الحاجة لحساس تغذية راجعة (Open-loop). النوع <strong>Unipolar</strong> (5 أو 6 أسلاك) أسهل في التشغيل، أما <strong>Bipolar</strong> (4 أسلاك) فبيحتاج H-Bridge لكنه بيدي <strong>عزم أعلى</strong>!",
          "table": {
            "headers": [
              "Feature",
              "Stepper Motor (محرك الخطوة)",
              "Servo Motor (محرك السيرفو)"
            ],
            "rows": [
              [
                "Control Loop",
                "<strong>Open-loop</strong> (no encoder feedback).",
                "<strong>Closed-loop</strong> (with position encoder)."
              ],
              [
                "Efficiency &amp; Power",
                "Lower — draws constant current → generates more heat.",
                "Higher — draws power only when correcting error → runs cooler."
              ],
              [
                "High-Speed Torque",
                "Drops significantly at high speed.",
                "Maintains high torque at high speed."
              ],
              [
                "Holding Torque",
                "<strong>Very strong</strong> when energized at rest.",
                "Good (depends on servo type)."
              ],
              [
                "Precision",
                "Good (fixed by step angle; can lose steps if overloaded).",
                "Very high (closed-loop error correction)."
              ],
              [
                "Cost &amp; Complexity",
                "Simpler &amp; cheaper.",
                "More complex &amp; more expensive."
              ],
              [
                "Best Use Cases",
                "3D printers, low-speed CNC, scanners.",
                "Industrial robots, high-speed CNC &amp; automation."
              ]
            ]
          }
        },
        {
          "title": "2. Drivers (L293D / L298N) & Full-Step Two-Phase-On Python Code",
          "titleAr": "2. توصيلات L293D / L298N وكود الخطوة الكاملة (Full-Step)",
          "en": "• <strong>L293D (16-pin DIP):</strong> <code>Pin 16 = VCC1 (3.3V logic)</code>, <code>Pin 8 = VCC2 (+9V motor)</code>, <code>Pins 4,5,12,13 = GND</code>, <code>Pins 1,9 = Enable A/B</code>.<br>• <strong>L298N Bipolar Stepper Wiring:</strong> RPi <code>GPIO 12, 13, 18, 19</code> → <code>IN1, IN2, IN3, IN4</code>; L298N <code>OUT1..OUT4</code> → Stepper <code>A+, A−, B+, B−</code>.<br>• <strong>Full-Step Sequence (2 coils energized per step):</strong> <code>[1,1,0,0] → [0,1,1,0] → [0,0,1,1] → [1,0,0,1]</code> (reverse list for CCW!).",
          "ar": "في وضع <strong>Full-Step (Two-Phase-On)</strong> بنشغّل ملفين معاً في كل خطوة عشان نأخذ أقصى عزم، ولعكس الدوران بنعكس ترتيب القائمة باستخدام <code>step_sequence[::-1]</code>.",
          "code": {
            "title": "Lab 9 — Bipolar Stepper Full-Step Control (Correct Indentation!)",
            "text": "import RPi.GPIO as GPIO\nimport time\n\npins = [12, 13, 18, 19]   # IN1, IN2, IN3, IN4\nGPIO.setmode(GPIO.BCM)\nfor p in pins:\n    GPIO.setup(p, GPIO.OUT)\n\nstep_sequence = [\n    [1, 1, 0, 0],\n    [0, 1, 1, 0],\n    [0, 0, 1, 1],\n    [1, 0, 0, 1]\n]\n\ndef move_stepper(steps, delay=0.1, forward=True):\n    seq = step_sequence if forward else step_sequence[::-1]\n    for _ in range(steps):\n        for step in seq:\n            for pin, val in zip(pins, step):\n                GPIO.output(pin, val)\n            time.sleep(delay)   # MUST be OUTSIDE the inner pin loop!\n\ntry:\n    while True:\n        move_stepper(20, delay=0.1, forward=True)\n        time.sleep(1)\n        move_stepper(20, delay=0.1, forward=False)\n        time.sleep(1)\nexcept KeyboardInterrupt:\n    GPIO.cleanup()"
          },
          "callout": {
            "type": "warn",
            "title": "Indentation Bug in Sec 9.pptx Slide 16 · خطأ المسافات البادئة في سلايد 16",
            "en": "In <code>Sec 9.pptx</code> Slide 16, <code>time.sleep(delay)</code> was accidentally indented <em>inside</em> the <code>for pin, val in zip(pins, step):</code> loop, causing a 4× delay and staggered coil switching! <code>LAB_9.pdf</code> p.13 has it properly indented outside the pin loop as shown above.",
            "ar": "في سلايد م. هبة (Slide 16) سطر <code>time.sleep(delay)</code> دخل جوا حلقة الـ <code>zip</code> بالغلط وده بيأخر تفعيل كل بن عن التاني ويضرب الزمن ×4! الكود فوق متصحح زي <code>LAB_9.pdf</code>."
          }
        },
        {
          "id": "sec9-new-stepper",
          "title": "3. 🆕 Lab-Relevant Stepper Details from `lect 10`: 3 Types, 4 Driving Modes & Non-Cumulative Error",
          "titleAr": "3. 🆕 إضافات عملية لمحرك الستيبر: الأنواع الـ 3، طرق القيادة الـ 4 وقاعدة الخطأ غير التراكمي",
          "en": "Quick conceptual summary complementing Lab 9's Stepper Python code.",
          "ar": "خلاصة نظرية سريعة تكمل كود معمل 9 لمحرك الستيبر.",
          "table": {
            "headers": [
              "Drive Mode · طريقة القيادة",
              "Coils ON",
              "Cycle",
              "Key Property · الميزة الأساسية"
            ],
            "rows": [
              [
                "<strong>Wave Drive (1-Phase)</strong>",
                "1 coil",
                "4 steps",
                "Lowest power, lower torque."
              ],
              [
                "<strong>Full-Step (2-Phase)</strong>",
                "2 coils",
                "4 steps",
                "Higher torque (~40% more), same step angle."
              ],
              [
                "<strong>Half-Step (1–2 Phase)</strong>",
                "Alternates 1 &amp; 2",
                "<strong>8 steps</strong>",
                "<strong>Doubles angular resolution</strong> (half step angle)."
              ],
              [
                "<strong>Micro-Stepping</strong>",
                "Sine currents",
                "Sub-steps",
                "Smoothest motion, eliminates resonance."
              ]
            ]
          },
          "points": [
            {
              "head": "🧲 3 Construction Types & Key Exam Fact",
              "en": "• <strong>3 Types:</strong> Permanent Magnet (PM), Variable Reluctance (VR — toothed soft-iron non-magnetized rotor), and <strong>Hybrid</strong> (PM + VR teeth, finest <code>1.8°</code> step &amp; highest torque).<br>• <strong>Exam Fact:</strong> Stepper <code>3–5%</code> positioning error is <strong>NON-CUMULATIVE</strong> from step to step; brushless (life limited only by bearings); drawbacks = <strong>resonance</strong> &amp; low high-speed torque.",
              "ar": "• <strong>الأنواع الـ 3:</strong> مغناطيس دائم (PM)، ممانعة متغيرة (VR حديد مسنن غير ممغنط)، وهجين (Hybrid أدق وأقوى).<br>• <strong>معلومة امتحان:</strong> خطأ الخطوة (3–5%) <strong>غير تراكمي</strong>!"
            }
          ]
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "title": "شرح المحرك الخطوي Stepper Motor وأنواعه واستخداماته — ميكروبيديا",
          "url": "https://www.youtube.com/watch?v=X_RPlX88BCg",
          "note": "شرح عربي مبسط لـ Unipolar vs. Bipolar وزاوية الخطوة ومبدأ التشغيل."
        },
        {
          "lang": "AR",
          "title": "في المختبر 59: المحرك الخطوي Stepper Motor — م. وليد عيسى",
          "url": "https://www.youtube.com/watch?v=kg08JAN3TMI",
          "note": "تفكيك وشرح عملي ممتع لملفات المحرك الخطوي وطريقة تسلسل النبضات."
        },
        {
          "lang": "EN",
          "title": "Bipolar Stepper Motor Control with L298 H-Bridge — Saravanan AL",
          "url": "https://www.youtube.com/watch?v=TBzv2wCfLOc",
          "note": "Direct 4-wire bipolar full-step sequence driving via L298N matching Lab 9."
        }
      ],
      "quiz": [
        {
          "q": "How many wires does a Bipolar stepper motor have, and why does it require an H-bridge driver?",
          "qAr": "كم عدد أسلاك محرك الخطوة Bipolar، ولماذا يحتاج لدرايفر H-Bridge؟",
          "options": [
            "6 wires; unidirectional current",
            "4 wires; no center tap so current must reverse direction in each coil",
            "2 wires; runs on AC",
            "3 wires; needs 50 Hz PWM"
          ],
          "correct": 1,
          "expEn": "Bipolar steppers have 4 wires (2 coils, no center taps) and require reversing current polarity in each coil via H-bridges (delivering higher torque).",
          "expAr": "له 4 أسلاك بدون طرف أوسط (Center Tap)، فيحتاج لعكس اتجاه التيار في كل ملف باستخدام H-Bridge مما يعطي عزماً أعلى."
        },
        {
          "q": "Which motor operates OPEN-LOOP with strong holding torque at low speed, but loses torque at high speed and runs hotter?",
          "qAr": "أي محرك يعمل بدائرة مفتوحة (Open-Loop) بعزم تثبيت قوي عند السرعات المنخفضة لكنه يسخن ويفقد عزمه في السرعات العالية؟",
          "options": [
            "Servo Motor",
            "Stepper Motor",
            "LVDT",
            "Potentiometer"
          ],
          "correct": 1,
          "expEn": "Stepper motors are open-loop and stay continuously energized (strong holding torque, more heat, torque drops at high speed).",
          "expAr": "محرك الخطوة (Stepper Motor) يعمل Open-Loop ويسحب تياراً مستمراً فيعطي عزم تثبيت قوي لكنه يسخن ويضعف عزمه مع السرعة العالية."
        },
        {
          "q": "In the Lab 9 Full-Step sequence `[[1,1,0,0], [0,1,1,0], [0,0,1,1], [1,0,0,1]]`, how do you reverse the stepper rotation direction in Python?",
          "qAr": "في كود الخطوة الكاملة بالمعمل التاسع، كيف نعكس اتجاه دوران محرك الخطوة؟",
          "options": [
            "Change delay to negative",
            "Iterate through the reversed sequence `step_sequence[::-1]`",
            "Disconnect GPIO 12",
            "Set all pins to 1"
          ],
          "correct": 1,
          "expEn": "Reversing the coil energization order (`step_sequence[::-1]`) reverses the rotating magnetic field and motor rotation direction.",
          "expAr": "بعكس ترتيب خطوات تنشيط الملفات باستخدام step_sequence[::-1]."
        },
        {
          "q": "What bug occurs if `time.sleep(delay)` is mistakenly indented INSIDE the `for pin, val in zip(pins, step):` loop?",
          "qAr": "ماذا يحدث إذا كُتب سطر time.sleep(delay) خطأً داخل حلقة for pin, val in zip(pins, step)؟",
          "options": [
            "The motor runs 4× faster",
            "Each coil pin updates with a delay between pins (4× slower & staggered switching)",
            "Syntax error",
            "The motor reverses"
          ],
          "correct": 1,
          "expEn": "All 4 pins of a step must be updated simultaneously before waiting `delay`; sleeping inside the pin loop pauses after every single pin!",
          "expAr": "تتأخر كل بن عن التانية بمدة delay بدل ما يتحدثوا الأربعة مع بعض، ويبقى الزمن أبطأ 4 مرات!"
        },
        {
          "q": "On the 16-pin L293D driver used in Lab 9, what are Pins 8 (VCC2) and 16 (VCC1) connected to?",
          "qAr": "في شريحة L293D ذات الـ 16 طرفاً في المعمل التاسع، بماذا يتصل الطرف 8 (VCC2) والطرف 16 (VCC1)؟",
          "options": [
            "Pin 8 = Motor supply (+9V), Pin 16 = Logic supply (3.3V from RPi)",
            "Both connected to GND",
            "Pin 8 = Signal, Pin 16 = Analog input",
            "Pin 8 = 3.3V, Pin 16 = 24V"
          ],
          "correct": 0,
          "expEn": "On L293D, Pin 16 (VCC1) powers internal logic (3.3V/5V), while Pin 8 (VCC2) supplies higher motor power (+9V battery in Lab 9).",
          "expAr": "الطرف 8 (VCC2) لتغذية الموتور (+9V) والطرف 16 (VCC1) لتغذية الدائرة المنطقية (3.3V من الراسبيري باي)."
        }
      ]
    }
  ],
  "questionBank": [
    {
      "id": "mid22-q1",
      "source": "Midterm 2022 · Q1",
      "examGroup": "Midterm 2022 (ACE 322)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "marks": "6 Marks",
      "shortLabel": "Planar RRP Robot D-H Frames & Table",
      "question": "<strong>Planar 3-DOF RRP Robot</strong> (grounded revolute joint 1 with θ₁ and link L₁ → parallel revolute joint 2 with θ₂ and link L₂ → prismatic extension d₃ along link 2 to gripper):<br>A) Draw the suitable coordinate frames for each joint according to D-H representation.<br>B) Fill out the D-H parameters table for that robot.",
      "questionAr": "للروبوت المستوي RRP الموضح (مفصلين دورانيين θ₁ و θ₂ بأطوال L₁ و L₂ ثم مفصل خطي d₃ بطول الوصلة الثانية): (أ) ارسم محاور D-H لكل مفصل، (ب) املأ جدول معاملات D-H.",
      "answer": "<strong>(A) Frame Assignment:</strong> z₀ and z₁ point out of page (⊙) at joints 1 &amp; 2; x₀ horizontal, x₁ along L₁. Because joint 3 is prismatic, z₂ = z₃ lies ALONG link 2 (direction of d₃). Since z₁ and z₂ intersect at joint 2, x₂ = x₃ = z₁ × z₂ points 90° CCW from link 2 (so a₂ = 0 and L₂ combines with d₃ along z₂!).<br><br><strong>(B) D-H Parameters Table:</strong><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td>θ₁ (var)</td><td>0</td><td>L₁</td><td>0°</td></tr><tr><td>1 → 2</td><td>θ₂ + 90° (var)</td><td>0</td><td>0</td><td>+90°</td></tr><tr><td>2 → 3</td><td>0°</td><td>L₂ + d₃ (var)</td><td>0</td><td>0°</td></tr></tbody></table></div><strong>FK Check:</strong> p<sub>x</sub> = L₁C₁ + (L₂+d₃)C₁₂, p<sub>y</sub> = L₁S₁ + (L₂+d₃)S₁₂, p<sub>z</sub> = 0. Exact!",
      "answerAr": "الفكرة المهمة هنا: لأن المفصل الثالث خطي (Prismatic)، لازم محور z₂ يمشي بطول الوصلة التانية نفسها، فيتقاطع مع z₁ عند المفصل التاني! عشان كده a₂ = 0 والزاوية θ بتاخد إزاحة +90° والالتواء α = +90°، وطول L₂ بيتجمع مع d₃ في عمود d بالصف الثالث.",
      "backup": false
    },
    {
      "id": "mid22-q2",
      "source": "Midterm 2022 · Q2",
      "examGroup": "Midterm 2022 (ACE 322)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Workspace & Config",
      "marks": "6 Marks",
      "shortLabel": "3 Robots Configs, Workspaces & Programming Modes",
      "question": "For the 3 robots shown in the Midterm 2022 figure — (1) Rotating base (120°) + pitching shoulder (40°) + telescoping arm; (2) Cylindrical robot; (3) Spherical robot:<br>A) Describe the type of joints (Robot Configuration) for each.<br>B) Draw the approximate workspace for each.<br>C) Explain briefly two of the programming modes of the robot.",
      "questionAr": "للروبوتات الثلاثة في الرسم: (أ) حدد نوع المفاصل والتكوين، (ب) ارسم مساحة العمل التقريبية لكل روبوت، (ج) اشرح باختصار وضعين من أوضاع برمجة الروبوت.",
      "answer": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Robot</th><th>Configuration</th><th>Approximate Workspace</th></tr></thead><tbody><tr><td>1</td><td><strong>RRP (Spherical / Polar)</strong> with angular limits (120°, 40°)</td><td>Partial <strong>hollow spherical wedge/sector</strong> sweeping 120° azimuth × 40° elevation between r<sub>min</sub> and r<sub>max</sub>.</td></tr><tr><td>2</td><td><strong>RPP (Cylindrical)</strong></td><td><strong>Hollow cylinder</strong> (annular ring × vertical stroke).</td></tr><tr><td>3</td><td><strong>RRP (Spherical / Polar)</strong></td><td><strong>Hollow spherical shell</strong> (partial sphere).</td></tr></tbody></table></div><strong>(C) Programming Modes (any 2):</strong> (1) <em>Physical setup</em> (limit switches/hard stops); (2) <em>Lead-through/Teach</em> (teach pendant, point-to-point); (3) <em>Continuous walk-through</em> (continuous trajectory recording); (4) <em>Software mode</em> (offline/online code with sensors &amp; conditionals).",
      "answerAr": "الروبوت الأول كروي (2RP) بحدود زاوية 120° و40° فمساحة عمله قطاع من كرة مفرغة؛ الثاني أسطواني (R2P) أسطوانة مفرغة؛ الثالث كروي (2RP) كرة مفرغة. واكتب شرح مختصر لوضعين من أوضاع البرمجة الأربعة.",
      "backup": false
    },
    {
      "id": "mid22-q3",
      "source": "Midterm 2022 · Q3",
      "examGroup": "Midterm 2022 (ACE 322)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "marks": "8 Marks",
      "freq": "Core Pattern (All 6 Exams)",
      "shortLabel": "5-Step Mixed Transformations on Point P=(1,2,3)^T & Frame F",
      "question": "A point P = (1, 2, 3)<sup>T</sup> is attached to a frame F. The frame is subjected to:<br>1) Rot(Y, 90°) &nbsp; 2) Trans<sub>(n,o,a)</sub>(3, 2, 1) &nbsp; 3) Trans<sub>(x,y,z)</sub>(4, 5, 3) &nbsp; 4) Rot(n, 30°) &nbsp; 5) Rot(Z, 90°).<br>(A) Find each transformation matrix. (B) Equation &amp; final position of P. (C) Equation of final frame F.",
      "questionAr": "النقطة P=(1,2,3) مرتبطة بالإطار F وتعرضت لـ 5 تحويلات مختلطة (ثابت ومتحرك). أوجد مصفوفة كل تحويل ومعادلة الموقع النهائي للنقطة والإطار.",
      "answer": "<strong>(A) Classification &amp; Matrices:</strong><br>T₁ = Rot(y,90°) [FIXED, left] = <table class=\"mat\"><tbody><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>−1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp; T₂ = Trans<sub>noa</sub>(3,2,1) [MOVING, right] = <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>3</td></tr><tr><td>0</td><td>1</td><td>0</td><td>2</td></tr><tr><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br>T₃ = Trans<sub>xyz</sub>(4,5,3) [FIXED, left] = <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>4</td></tr><tr><td>0</td><td>1</td><td>0</td><td>5</td></tr><tr><td>0</td><td>0</td><td>1</td><td>3</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp; T₄ = Rot(n,30°) [MOVING, right] = <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0.866</td><td>−0.5</td><td>0</td></tr><tr><td>0</td><td>0.5</td><td>0.866</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br>T₅ = Rot(z,90°) [FIXED, left] = <table class=\"mat\"><tbody><tr><td>0</td><td>−1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br><br><strong>(B) Point P:</strong> <code>p<sub>new</sub> = T₅ · T₃ · T₁ · T₂ · T₄ · p<sub>old</sub></code> ⇒ <strong><code>p<sub>new</sub> = (−7.232, 8.598, −1)<sup>T</sup></code></strong>.<br><strong>(C) Frame F:</strong> <code>F<sub>new</sub> = T₅ · T₃ · T₁ · F<sub>old</sub> · T₂ · T₄</code>.",
      "answerAr": "التحويلات الثابتة (T₁, T₃, T₅) تروح شمال بالترتيب العكسي <code>T₅·T₃·T₁</code>، والتحويلات المتحركة (T₂, T₄) تروح يمين بنفس الترتيب <code>T₂·T₄</code>. وبضرب النقطة من اليمين لليسار خطوة بخطوة نصل للناتج <code>(−7.232, 8.598, −1)</code>.",
      "backup": false
    },
    {
      "id": "fin22-q1",
      "source": "Final 2022 · Q1 = Final 2023 · Q1",
      "examGroup": "Final 2022 (ACE 322)",
      "examGroups": [
        "Final 2022 (ACE 322)",
        "Final 2023 (ACE 322)"
      ],
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "marks": "14 Marks",
      "freq": "Repeated Verbatim in 2022 & 2023!",
      "shortLabel": "5-Step Mixed Transformations on Frame B & P=(1,2,3)^T",
      "question": "A point P = (1, 2, 3)<sup>T</sup> is attached to a frame B. Frame B undergoes:<br>1) Rot(o, 90°) &nbsp; 2) Trans<sub>(n,o,a)</sub>(2, 4, 6) &nbsp; 3) Rot(Y, 90°) &nbsp; 4) Rot(n, 90°) &nbsp; 5) Trans<sub>(x,y,z)</sub>(1, 3, 5).<br>(a) Write each transformation matrix. (b) Equation for final position of P. (c) Equation for final frame B.",
      "questionAr": "هذا السؤال جاء بالنص في فاينل 2022 وفاينل 2023! النقطة P=(1,2,3) على الإطار B وتعرضت لـ 5 تحويلات مختلطة.",
      "answer": "<strong>(a) Matrices:</strong> Fixed (left) = T₃ = Rot(y,90°), T₅ = Trans<sub>xyz</sub>(1,3,5). Moving (right) = T₁ = Rot(o,90°), T₂ = Trans<sub>noa</sub>(2,4,6), T₄ = Rot(n,90°).<br><strong>(b) Point Equation:</strong> <code>p<sub>new</sub> = T₅ · T₃ · T₁ · T₂ · T₄ · p<sub>old</sub></code> (for B<sub>old</sub> = I).<br>Total matrix T = <table class=\"mat\"><tbody><tr><td>−1</td><td>0</td><td>0</td><td>−1</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>7</td></tr><tr><td>0</td><td>−1</td><td>0</td><td>−1</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> ⇒ <strong><code>p<sub>new</sub> = (−2, 4, −3)<sup>T</sup></code></strong>.<br><strong>(c) Frame Equation:</strong> <code>B<sub>new</sub> = T₅ · T₃ · B<sub>old</sub> · T₁ · T₂ · T₄</code>.",
      "answerAr": "الثابت (T₃ ثم T₅) شمال: <code>T₅·T₃</code>؛ والمتحرك (T₁ ثم T₂ ثم T₄) يمين: <code>T₁·T₂·T₄</code>. والناتج العددي للنقطة عند B<sub>old</sub>=I هو <code>(−2, 4, −3)</code>.",
      "backup": false
    },
    {
      "id": "fin22-q2",
      "source": "Final 2022 · Q2",
      "examGroup": "Final 2022 (ACE 322)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "marks": "14 Marks",
      "shortLabel": "3-DOF SCARA (RRP) Robot D-H Frames & Table",
      "question": "For the 3-DOF <strong>SCARA (RRP)</strong> robot shown (column height d₁, arm step d₂, arm 1 length d₃ with θ₁, arm 2 length d₄ with θ₂, vertical downward quill d₅):<br>2.a) Draw the suitable coordinate frames for each joint using D-H representation.<br>2.b) Fill out the D-H parameters table.",
      "questionAr": "لروبوت SCARA الموضح (ارتفاع القاعدة d₁، فرق ارتفاع الذراعين d₂، طول الذراع الأول d₃، الثاني d₄، والإزاحة الرأسية لأسفل d₅): ارسم محاور D-H واملأ الجدول.",
      "answer": "<strong>(2.a) Frames:</strong> z₀ and z₁ point vertically UP along joints 1 &amp; 2; x₁ along arm 1 (d₃), x₂ along arm 2 (d₄); z₂ and z₃ point vertically <strong>DOWN</strong> along the downward quill d₅ (creating α₂ = 180°).<br><strong>(2.b) D-H Table:</strong><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td>θ₁ (var)</td><td>d₁</td><td>d₃</td><td>0°</td></tr><tr><td>1 → 2</td><td>θ₂ (var)</td><td>d₂</td><td>d₄</td><td>180°</td></tr><tr><td>2 → 3</td><td>0°</td><td>d₅ (var)</td><td>0</td><td>0°</td></tr></tbody></table></div><strong>FK Check:</strong> p<sub>x</sub> = d₃C₁ + d₄C₁₂, p<sub>y</sub> = d₃S₁ + d₄S₁₂, p<sub>z</sub> = d₁ + d₂ − d₅.",
      "answerAr": "محاور z₀ و z₁ لأعلى، ومحور z₂ لأسفل مع حركة المفصل الخطي d₅ فتكون زاوية الالتواء <code>α₂ = 180°</code>. (ولو اخترت z₂ لأعلى فتكون <code>α₂ = 0°</code> و <code>d = −d₅</code> وكلاهما صحيح تماماً!).",
      "backup": false
    },
    {
      "id": "fin22-q3",
      "source": "Final 2022 · Q3 (a, b, c)",
      "examGroup": "Final 2022 (ACE 322)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Diagram / Control",
      "marks": "14 Marks",
      "shortLabel": "7 Robot Components + Feedback Block Diagram + Inverse of T",
      "question": "3.a) Explain briefly the components of the robot.<br>3.b) Draw a block diagram showing the feedback loop of a robot controller.<br>3.c) Given T = <table class=\"mat\"><tbody><tr><td>0.9</td><td>0</td><td>0.3</td><td>5</td></tr><tr><td>0</td><td>1</td><td>0</td><td>6</td></tr><tr><td>−0.3</td><td>0</td><td>0.9</td><td>2</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> , find T<sup>−1</sup>.",
      "questionAr": "(أ) اشرح باختصار مكونات الروبوت الـ 7. (ب) ارسم مخطط دائرة التغذية الراجعة (Feedback Loop) لمتحكم الروبوت. (ج) أوجد معكوس المصفوفة T.",
      "answer": "<strong>3.a) 7 Components:</strong> Manipulator/rover (bones), End effector (hand), Actuators (muscles), Controller (cerebellum), Sensors (eyes/ears), Processor (brain), Software (the book).<br><br><strong>3.b) Closed-Loop Controller Feedback Block Diagram:</strong><div class=\"diagram-box\"><svg viewBox=\"0 0 780 215\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Robot Controller Closed-Loop Feedback Block Diagram\">\n  <defs>\n    <marker id=\"arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/>\n    </marker>\n  </defs>\n  <style>\n    .box{fill:var(--surface,#fff);stroke:#2563eb;stroke-width:2;rx:8}\n    .sbox{fill:var(--surface,#fff);stroke:#0d9488;stroke-width:2;rx:8}\n    .lbl{font:700 12px Inter,sans-serif;fill:currentColor}\n    .sub{font:500 10.5px Inter,sans-serif;fill:#64748b}\n    .ln{stroke:#2563eb;stroke-width:2;fill:none;marker-end:url(#arr)}\n  </style>\n  <!-- Input -->\n  <text x=\"14\" y=\"54\" class=\"lbl\">Desired θd</text>\n  <text x=\"14\" y=\"69\" class=\"sub\">(Reference)</text>\n  <line x1=\"88\" y1=\"62\" x2=\"124\" y2=\"62\" class=\"ln\"/>\n  <!-- Comparator -->\n  <circle cx=\"142\" cy=\"62\" r=\"16\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"142\" y=\"67\" text-anchor=\"middle\" class=\"lbl\">Σ</text>\n  <text x=\"116\" y=\"52\" class=\"lbl\">+</text>\n  <text x=\"150\" y=\"92\" class=\"lbl\">−</text>\n  <!-- Error arrow -->\n  <line x1=\"158\" y1=\"62\" x2=\"218\" y2=\"62\" class=\"ln\"/>\n  <text x=\"188\" y=\"52\" text-anchor=\"middle\" class=\"sub\">Error e</text>\n  <!-- Controller -->\n  <rect x=\"220\" y=\"38\" width=\"115\" height=\"48\" class=\"box\"/>\n  <text x=\"277\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Controller</text>\n  <text x=\"277\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Processor / PID)</text>\n  <line x1=\"335\" y1=\"62\" x2=\"373\" y2=\"62\" class=\"ln\"/>\n  <!-- Amplifier -->\n  <rect x=\"375\" y=\"38\" width=\"98\" height=\"48\" class=\"box\"/>\n  <text x=\"424\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Amplifier</text>\n  <text x=\"424\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Power Drive)</text>\n  <line x1=\"473\" y1=\"62\" x2=\"510\" y2=\"62\" class=\"ln\"/>\n  <!-- Actuator -->\n  <rect x=\"512\" y=\"38\" width=\"96\" height=\"48\" class=\"box\"/>\n  <text x=\"560\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Actuator</text>\n  <text x=\"560\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Motor)</text>\n  <line x1=\"608\" y1=\"62\" x2=\"642\" y2=\"62\" class=\"ln\"/>\n  <!-- Plant -->\n  <rect x=\"644\" y=\"38\" width=\"112\" height=\"48\" class=\"box\"/>\n  <text x=\"700\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Robot Joint</text>\n  <text x=\"700\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Link + Load)</text>\n  <!-- Output & Feedback Branch -->\n  <line x1=\"756\" y1=\"62\" x2=\"775\" y2=\"62\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"712\" y=\"25\" class=\"lbl\">Actual Output θ</text>\n  <path d=\"M 766 62 L 766 164 L 495 164\" class=\"ln\"/>\n  <!-- Sensor -->\n  <rect x=\"330\" y=\"140\" width=\"162\" height=\"48\" class=\"sbox\"/>\n  <text x=\"411\" y=\"161\" text-anchor=\"middle\" class=\"lbl\">Feedback Sensor</text>\n  <text x=\"411\" y=\"176\" text-anchor=\"middle\" class=\"sub\">Encoder / Tachometer / Pot</text>\n  <!-- Return to comparator -->\n  <path d=\"M 330 164 L 142 164 L 142 80\" class=\"ln\"/>\n  <text x=\"235\" y=\"154\" text-anchor=\"middle\" class=\"sub\">Measured θ (Negative Feedback)</text>\n</svg></div><strong>3.c) Matrix Inverse T<sup>−1</sup>:</strong><br>n=(0.9,0,−0.3)<sup>T</sup>, o=(0,1,0)<sup>T</sup>, a=(0.3,0,0.9)<sup>T</sup>, p=(5,6,2)<sup>T</sup>.<br>−(p·n) = −(4.5+0−0.6) = −3.9; &nbsp; −(p·o) = −6; &nbsp; −(p·a) = −(1.5+0+1.8) = −3.3.<br>T<sup>−1</sup> = <table class=\"mat\"><tbody><tr><td>0.9</td><td>0</td><td>−0.3</td><td>−3.9</td></tr><tr><td>0</td><td>1</td><td>0</td><td>−6</td></tr><tr><td>0.3</td><td>0</td><td>0.9</td><td>−3.3</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
      "answerAr": "نطبق قانون معكوس مصفوفة التحويل مباشرة (مدوّر الـ 3×3 مع سالب الضرب القياسي في العمود الرابع) فنحصل على <code>−3.9, −6, −3.3</code>.",
      "note": {
        "en": "The printed exam entries 0.9 and 0.3 are rounded (0.9²+0.3² = 0.90 ≠ 1), so the exact algebraic inverse would divide rows 1 &amp; 3 by 0.9. The exam expects the standard robotics orthogonal-inverse formula shown above.",
        "ar": "الأرقام 0.9 و 0.3 في ورقة الامتحان مقربة، والمطلوب في الامتحان تطبيق قانون معكوس مصفوفات الروبوتات القياسي كما هو موضح أعلاه."
      },
      "backup": false
    },
    {
      "id": "fin22-q4",
      "source": "Final 2022 · Q4",
      "examGroup": "Final 2022 (ACE 322)",
      "lecture": "Lec 8: Trajectory & Control",
      "type": "Problem / Calculation",
      "marks": "14 Marks",
      "shortLabel": "Via-Point Trajectory (0→8s) & 1st Segment Cubic Curves",
      "question": "A rotary joint starts at rest at 10° and moves smoothly to rest at 45° after 8 s via three points: (t=2s → 20°), (t=4s → 15°), (t=6s → 35°).<br>4.a) Suggest suitable velocities at 2 s, 4 s, and 6 s and explain why.<br>4.b) Choose a suitable equation for the 1st segment (0 → 2 s), solve it, and draw position, velocity, and acceleration.",
      "questionAr": "مفصل دوراني يبدأ من السكون عند 10° ويصل للسكون عند 45° بعد 8 ثوانٍ مروراً بـ 3 نقاط بينية (20°, 15°, 35°). اقترح السرعات عند اللحظات 2 و4 و6 ثوانٍ، ثم أوجد معادلات ومنحنيات الفترة الأولى (0 إلى 2 ثانية).",
      "answer": "<strong>(4.a) Segment Slopes &amp; Via-Point Velocities:</strong><br>m₁(0→2) = (20−10)/2 = +5°/s · m₂(2→4) = (15−20)/2 = −2.5°/s · m₃(4→6) = (35−15)/2 = +10°/s · m₄(6→8) = (45−35)/2 = +5°/s.<br>• <strong>At t = 2 s:</strong> v = <strong>0°/s</strong> (slopes change sign +5 → −2.5, direction reversal/peak).<br>• <strong>At t = 4 s:</strong> v = <strong>0°/s</strong> (slopes change sign −2.5 → +10, direction reversal/valley).<br>• <strong>At t = 6 s:</strong> v = (10 + 5)/2 = <strong>+7.5°/s</strong> (same sign → average for smooth continuity).<br><br><strong>(4.b) 1st Segment (0 ≤ t ≤ 2 s) — Cubic Polynomial:</strong><br>θ(0)=10°, θ̇(0)=0, θ(2)=20°, θ̇(2)=0 ⇒ c₀=10, c₁=0, c₂=3(10)/4 = 7.5, c₃=−2(10)/8 = −2.5.<br>• <strong>Position:</strong> <code>θ(t) = 10 + 7.5t² − 2.5t³</code> (S-curve: 10° → 15° at 1s → 20° at 2s)<br>• <strong>Velocity:</strong> <code>θ̇(t) = 15t − 7.5t²</code> (parabola: 0 → peak <strong>7.5°/s</strong> at 1s → 0)<br>• <strong>Acceleration:</strong> <code>θ̈(t) = 15 − 15t</code> (straight line: +15 → 0 at 1s → −15°/s²)",
      "answerAr": "عند t=2 و t=4 إشارة الميل اتعكست فخلّينا السرعة 0 عشان يقف بنعومة قبل ما يعكس اتجاهه؛ أما عند t=6 فالميلين موجبين فخدنا متوسطهم = 7.5°/s. ثم حلّينا معادلة تكعيبية للفترة الأولى من 10° لـ 20° في ثانيتين.",
      "backup": false
    },
    {
      "id": "fin22-q5",
      "source": "Final 2022 · Q5",
      "examGroup": "Final 2022 (ACE 322)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Workspace & Config",
      "marks": "14 Marks",
      "shortLabel": "Workspace Dependency Fill-in-Blank + 3 Robots Configs & Workspaces",
      "question": "5.a) Complete: <em>'The shape of workspace depends on _________, while the dimensions of workspace depend on _________.'</em><br>5.b) Draw the workspace for the 3 robots shown (1: rotary base + 2 horizontal slides; 2: cylindrical; 3: spherical).<br>5.c) Write the configuration of each robot.",
      "questionAr": "(أ) أكمل: يعتمد شكل مساحة العمل على ...... بينما تعتمد أبعادها على ...... (ب، ج) ارسم مساحة العمل واكتب التكوين للروبوتات الثلاثة.",
      "answer": "<strong>(5.a)</strong> Shape depends on <strong>the robot configuration (joint types &amp; arrangement)</strong>; dimensions depend on <strong>link lengths and joint travel limits</strong>.<br><strong>(5.b &amp; 5.c):</strong><br>1. <strong>RPP (horizontal/planar R+2P):</strong> Flat 2D circular annular disk (ring with central hole).<br>2. <strong>RPP (Cylindrical):</strong> Hollow cylinder.<br>3. <strong>RRP (Spherical / Polar):</strong> Hollow spherical shell.",
      "answerAr": "الشكل يعتمد على نوع وترتيب المفاصل (Configuration)، والأبعاد تعتمد على أطوال الأذرع وحدود الحركة. الروبوت 1 حركته أفقية فمساحته قرص دائري مفرغ، والتاني أسطوانة مفرغة، والتالت كرة مفرغة.",
      "backup": false
    },
    {
      "id": "fin23-q2",
      "source": "Final 2023 · Q2 = Final 2025 · Q2",
      "examGroup": "Final 2023 (ACE 322)",
      "examGroups": [
        "Final 2023 (ACE 322)",
        "Final 2025 (MEC 403 Shebin)"
      ],
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "marks": "14 Marks (2023) / 10 Marks (2025)",
      "freq": "Repeated Verbatim in 2023 & 2025!",
      "shortLabel": "3-DOF RRR Articulated Arm D-H Frames, Comment & Table",
      "question": "For the 3-DOF <strong>RRR Articulated (Elbow)</strong> robot shown (vertical base rotation θ₁, column height L₁, horizontal shoulder θ₂ with link L₂, parallel elbow θ₃ with link L₃ to hand H):<br>a) Choose &amp; draw suitable D-H coordinate frames and comment on your answer.<br>b) Fill out the D-H parameters table.",
      "questionAr": "هذا السؤال تكرر بالنص في فاينل 2023 وفاينل 2025! لذراع الروبوت 3R المفصلي (θ₁, L₁, θ₂, L₂, θ₃, L₃): ارسم محاور D-H وعلّق على إجابتك واملأ الجدول.",
      "answer": "<strong>(a) Frames &amp; Comment:</strong><br>• z₀ points vertically UP along base axis; x₀ parallel to x<sub>u</sub>.<br>• z₁, z₂, z<sub>H</sub> all point perpendicular to the arm plane (out of page ⊙).<br>• z₀ and z₁ intersect at shoulder ⇒ <code>a₁ = 0</code>, <code>d₁ = L₁</code>, twist <code>α₁ = +90°</code> (right-hand rule about x₁).<br>• z₁ ∥ z₂ ∥ z<sub>H</sub> ⇒ <code>α₂ = α₃ = 0°</code>, <code>d₂ = d₃ = 0</code>, with x₂ along L₂ and x<sub>H</sub> along L₃.<br>• <em>Comment:</em> D-H frames are not unique — pointing z₁,z₂,z<sub>H</sub> INTO the page flips α₁ to −90°, yet produces the identical <sup>0</sup>T<sub>H</sub>!<br><br><strong>(b) D-H Table:</strong><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td>θ₁ (var)</td><td>L₁</td><td>0</td><td>+90°</td></tr><tr><td>1 → 2</td><td>θ₂ (var)</td><td>0</td><td>L₂</td><td>0°</td></tr><tr><td>2 → H</td><td>θ₃ (var)</td><td>0</td><td>L₃</td><td>0°</td></tr></tbody></table></div>",
      "answerAr": "لاحظ إن الورقة اليدوية في ملف 2025 نسيت تكتب الـ Comment! لازم تكتب تعليقك: إن محاور z₁ و z₂ و z_H متوازية وعمودية خارج الصفحة (لو دخلتها لجوه α₁ تبقى −90°)، وتقاطع z₀ مع z₁ خلى a₁=0.",
      "backup": false
    },
    {
      "id": "mid24-q1",
      "source": "Midterm 2024 · Q1 (ACE 351)",
      "examGroup": "Midterm 2024 (ACE 351)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "marks": "ACE 351 Mid 2024",
      "shortLabel": "4-Step Mixed Transformations on P=(1,2,1)^T & Frame F",
      "question": "A point P = (1, 2, 1)<sup>T</sup> is attached to a frame F. Frame F undergoes:<br>1) Rot(Y, 90°) &nbsp; 2) Rot(n, 90°) &nbsp; 3) Trans<sub>(x,y,z)</sub>(0, 2, 4) &nbsp; 4) Trans<sub>(x,y,z)</sub>(4, 6, 5).<br>(A) Each transformation matrix. (B) Equation for final position of P. (C) Equation for final frame F.",
      "questionAr": "من صور امتحان ميدتيرم 2024 (IMG-20250410-WA0044): النقطة P=(1,2,1) على الإطار F وتعرضت لـ 4 تحويلات.",
      "answer": "<strong>(A) Classification:</strong> Fixed (left) = T₁=Rot(y,90°), T₃=Trans<sub>xyz</sub>(0,2,4), T₄=Trans<sub>xyz</sub>(4,6,5). Moving (right) = T₂=Rot(n,90°).<br><strong>(B) Point P:</strong> <code>p<sub>new</sub> = T₄ · T₃ · T₁ · T₂ · p<sub>old</sub></code>.<br>Total T = <table class=\"mat\"><tbody><tr><td>0</td><td>1</td><td>0</td><td>4</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>8</td></tr><tr><td>−1</td><td>0</td><td>0</td><td>9</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> ⇒ <strong><code>p<sub>new</sub> = (6, 7, 8)<sup>T</sup></code></strong>.<br><strong>(C) Frame F:</strong> <code>F<sub>new</sub> = T₄ · T₃ · T₁ · F<sub>old</sub> · T₂</code>.",
      "answerAr": "التحويل الوحيد المتحرك هو T₂ (يروح يمين)، والباقي T₁, T₃, T₄ ثابتين (يروحوا شمال بالترتيب العكسي T₄·T₃·T₁)، والناتج العددي للنقطة هو <code>(6, 7, 8)</code>.",
      "backup": false
    },
    {
      "id": "mid24-q2",
      "source": "Midterm 2024 · Q2 (ACE 351)",
      "examGroup": "Midterm 2024 (ACE 351)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Theory / Short Answer",
      "marks": "ACE 351 Mid 2024",
      "freq": "Repeated in 4 Exams!",
      "shortLabel": "3 Programming Modes & 7 Robot Components",
      "question": "A) Explain briefly three of the programming modes of the robot.<br>B) Explain briefly the components of the robot.",
      "questionAr": "من صور امتحان ميدتيرم 2024 (IMG-20250410-WA0042): (أ) اشرح 3 أوضاع لبرمجة الروبوت، (ب) اشرح مكونات الروبوت.",
      "answer": "<strong>(A) Programming Modes (any 3):</strong><br>1. <strong>Physical setup:</strong> Manual limit switches &amp; hard stops.<br>2. <strong>Lead-through (Teach):</strong> Teach pendant records discrete poses; playback is Point-to-Point (path between points uncontrolled).<br>3. <strong>Continuous walk-through:</strong> Manually guide arm along exact path while controller continuously records &amp; replays exact trajectory.<br>4. <strong>Software mode:</strong> Offline/online programming supporting sensors, conditionals (<code>if...then</code>), and branching.<br><br><strong>(B) 7 Robot Components:</strong> Manipulator (bones), End Effector (hand), Actuators (muscles), Controller (cerebellum), Sensors (eyes/ears), Processor (brain), Software (the book).",
      "answerAr": "اذكر 3 من أوضاع البرمجة (Physical setup, Lead-through, Continuous walk-through, Software) مع شرح سطر لكل وضع، واشرح المكونات السبعة للروبوت باختصار.",
      "backup": false
    },
    {
      "id": "mid24-q3",
      "source": "Midterm 2024 · Q3 (ACE 351)",
      "examGroup": "Midterm 2024 (ACE 351)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Workspace & Config",
      "marks": "ACE 351 Mid 2024",
      "shortLabel": "3 Robots: Cartesian 3P, Quarter-Cylinder (90°) & Spherical 2RP",
      "question": "For the 3 robots shown in Midterm 2024 (IMG-20250410-WA0043): (1) 3 perpendicular linear beams; (2) Vertical column rotating 90° with vertical stroke L₂ &amp; horizontal stroke L₁; (3) Spherical robot.<br>A) State joint types / configuration. B) Draw approximate workspace.",
      "questionAr": "للروبوتات الثلاثة في صورة ميدتيرم 2024 (WA0043): حدد نوع المفاصل والتكوين وارسم مساحة العمل التقريبية.",
      "answer": "1. <strong>Robot 1:</strong> <code>PPP (3P)</code> — <strong>Cartesian (Gantry)</strong> ⇒ Workspace = <strong>Rectangular box (cuboid)</strong>.<br>2. <strong>Robot 2:</strong> <code>RPP (R2P)</code> with 90° limit — <strong>Cylindrical</strong> ⇒ Workspace = <strong>Quarter of a hollow cylinder</strong> (90° sector, height L₂, radial stroke L₁).<br>3. <strong>Robot 3:</strong> <code>RRP (2RP)</code> — <strong>Spherical (Polar)</strong> ⇒ Workspace = <strong>Hollow spherical shell</strong>.",
      "answerAr": "الروبوت الأول 3P ديكارتي (متوازي مستطيلات)، الثاني R2P أسطواني بزاوية 90° فقط (ربع أسطوانة مفرغة بارتفاع L₂ وشوط أفقي L₁)، والثالث 2RP كروي (كرة مفرغة).",
      "backup": false
    },
    {
      "id": "fin25-q1",
      "source": "Final 2025 · Q1 (Shebin Credit)",
      "examGroup": "Final 2025 (MEC 403 Shebin)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "marks": "10 Marks (6+2+2)",
      "shortLabel": "6-Step Mixed Transformations on P=(1,2,3)^T & Frame F",
      "question": "A point P = (1, 2, 3)<sup>T</sup> is attached to frame F. Apply:<br>1) Rot(Z,90°) &nbsp; 2) Trans<sub>noa</sub>(3,3,3) &nbsp; 3) Trans<sub>xyz</sub>(2,2,2) &nbsp; 4) Rot(o,90°) &nbsp; 5) Rot(X,90°) &nbsp; 6) Trans<sub>xyz</sub>(1,1,1).<br>(1-a) Each matrix (6m). (1-b) Equation for final P (2m). (1-c) Equation for final Frame F (2m).",
      "questionAr": "السؤال الأول في امتحان كريدت شبين 2025: ست تحويلات متتالية مختلطة على الإطار F والنقطة P=(1,2,3).",
      "answer": "<strong>(1-a)</strong> Fixed (left): T₁=Rot(z,90°), T₃=Trans<sub>xyz</sub>(2,2,2), T₅=Rot(x,90°), T₆=Trans<sub>xyz</sub>(1,1,1). Moving (right): T₂=Trans<sub>noa</sub>(3,3,3), T₄=Rot(o,90°).<br><strong>(1-b)</strong> <code>p<sub>new</sub> = T₆ · T₅ · T₃ · T₁ · T₂ · T₄ · p<sub>old</sub></code> ⇒ T = <table class=\"mat\"><tbody><tr><td>0</td><td>−1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>−4</td></tr><tr><td>0</td><td>0</td><td>1</td><td>6</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> ⇒ <strong><code>p<sub>new</sub> = (−2, −3, 9)<sup>T</sup></code></strong>.<br><strong>(1-c)</strong> <code>F<sub>new</sub> = T₆ · T₅ · T₃ · T₁ · F<sub>old</sub> · T₂ · T₄</code>.",
      "answerAr": "الثابت (T₆·T₅·T₃·T₁) على اليسار، والمتحرك (T₂·T₄) على اليمين، والحل اليدوي في ملف 2025 للسؤال ده صحيح 100%.",
      "backup": false
    },
    {
      "id": "fin25-q3",
      "source": "Final 2025 · Q3 (a, b)",
      "examGroup": "Final 2025 (MEC 403 Shebin)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "marks": "10 Marks (5+5)",
      "shortLabel": "Camera on Link 4 Equation + General & Numeric Matrix Inverse T⁻¹",
      "question": "3-a) A camera is attached to the 4th link. Given <sup>5</sup>T<sub>4</sub>, <sup>4</sup>T<sub>cam</sub>, <sup>4</sup>T<sub>H</sub>, <sup>cam</sup>T<sub>obj</sub>, <sup>H</sup>T<sub>E</sub>, derive the equation for the end-effector to reach the object.<br>3-b) Find T₁<sup>−1</sup> (general n,o,a,p) and T₂<sup>−1</sup> for T₂ = <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>6</td></tr><tr><td>0</td><td>0.7071</td><td>0.7071</td><td>5</td></tr><tr><td>0</td><td>−0.7071</td><td>0.7071</td><td>2</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>.",
      "questionAr": "(أ) كاميرا على الوصلة الرابعة — اشتق معادلة <sup>E</sup>T<sub>obj</sub>. (ب) أوجد معكوس المصفوفة العامة T₁ والمصفوفة العددية T₂.",
      "answer": "<strong>(3-a) Camera Equation:</strong><br><sup>R</sup>T<sub>5</sub>·<sup>5</sup>T<sub>4</sub>·<sup>4</sup>T<sub>H</sub>·<sup>H</sup>T<sub>E</sub>·<sup>E</sup>T<sub>obj</sub> = <sup>R</sup>T<sub>5</sub>·<sup>5</sup>T<sub>4</sub>·<sup>4</sup>T<sub>cam</sub>·<sup>cam</sup>T<sub>obj</sub> (note <sup>5</sup>T<sub>4</sub> cancels out!)<br>⇒ <strong><code><sup>E</sup>T<sub>obj</sub> = (<sup>H</sup>T<sub>E</sub>)<sup>−1</sup> · (<sup>4</sup>T<sub>H</sub>)<sup>−1</sup> · <sup>4</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub> = <sup>E</sup>T<sub>H</sub> · <sup>H</sup>T<sub>4</sub> · <sup>4</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub></code></strong>.<br><br><strong>(3-b) Inverses:</strong><br>T₁<sup>−1</sup> = <table class=\"mat\"><tbody><tr><td>n<sub>x</sub></td><td>n<sub>y</sub></td><td>n<sub>z</sub></td><td>−(p·n)</td></tr><tr><td>o<sub>x</sub></td><td>o<sub>y</sub></td><td>o<sub>z</sub></td><td>−(p·o)</td></tr><tr><td>a<sub>x</sub></td><td>a<sub>y</sub></td><td>a<sub>z</sub></td><td>−(p·a)</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br>For T₂: −(p·n)=−6; −(p·o)=−(3.5355−1.4142)=−2.1213; −(p·a)=−(3.5355+1.4142)=−4.9497:<br>T₂<sup>−1</sup> = <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>−6</td></tr><tr><td>0</td><td>0.7071</td><td>−0.7071</td><td>−2.1213</td></tr><tr><td>0</td><td>0.7071</td><td>0.7071</td><td>−4.9497</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
      "answerAr": "لاحظ إن <sup>5</sup>T<sub>4</sub> مجرد معطى زيادة للتشتيت وبتطير من الطرفين! ومعكوس T₂ بيطلع <code>−6, −2.121, −4.950</code> في العمود الرابع.",
      "backup": false
    },
    {
      "id": "fin25-q4",
      "source": "Final 2025 · Q4 (a, b, c)",
      "examGroup": "Final 2025 (MEC 403 Shebin)",
      "lecture": "Lec 8: Trajectory & Control",
      "type": "Problem / Calculation",
      "marks": "10 Marks (6+2+2)",
      "shortLabel": "Cubic Trajectory (30° → 50° in 4s) & Curves [Errata Fixed!]",
      "question": "Move a robot joint from 30° to 50° in 4 seconds, starting from rest and stopping at rest.<br>4-a) Choose a suitable equation &amp; calculate its coefficients (6m).<br>4-b) Write velocity &amp; acceleration equations (2m).<br>4-c) Draw curves for angle, velocity, and acceleration (2m).",
      "questionAr": "تحريك مفصل من 30° إلى 50° خلال 4 ثوانٍ (من السكون للسكون): أوجد معادلة الزاوية وثوابتها، ومعادلات السرعة والتسارع، وارسم المنحنيات.",
      "answer": "<strong>(4-a) Cubic Polynomial:</strong> θ(0)=30°, θ̇(0)=0, θ(4)=50°, θ̇(4)=0 ⇒ c₀=30, c₁=0, c₂=3(20)/16=<strong>3.75</strong>, c₃=−2(20)/64=<strong>−0.625</strong>.<br><code>θ(t) = 30 + 3.75t² − 0.625t³</code> (deg).<br><strong>(4-b) Velocity &amp; Acceleration:</strong><br><code>θ̇(t) = 7.5t − 1.875t²</code> (deg/s) &nbsp;|&nbsp; <code>θ̈(t) = 7.5 − 3.75t</code> (deg/s²).<br><strong>(4-c) Verified Curves (t = 0, 1, 2, 3, 4 s):</strong><div class=\"diagram-box\"><svg viewBox=\"0 0 760 195\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cubic Polynomial Position, Velocity and Acceleration Curves\">\n  <style>\n    .ax{stroke:#64748b;stroke-width:1.6}\n    .g{stroke:#cbd5e1;stroke-width:1;stroke-dasharray:3 3}\n    .t{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s{font:600 10px Inter,sans-serif;fill:#64748b}\n  </style>\n  <!-- Position -->\n  <g transform=\"translate(24,20)\">\n    <text x=\"105\" y=\"0\" text-anchor=\"middle\" class=\"t\">Position θ(t) — S-Curve</text>\n    <line x1=\"25\" y1=\"15\" x2=\"25\" y2=\"145\" class=\"ax\"/>\n    <line x1=\"25\" y1=\"145\" x2=\"205\" y2=\"145\" class=\"ax\"/>\n    <line x1=\"115\" y1=\"15\" x2=\"115\" y2=\"145\" class=\"g\"/>\n    <path d=\"M 25 125 C 85 125, 135 28, 195 28\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"/>\n    <circle cx=\"25\" cy=\"125\" r=\"3.5\" fill=\"#2563eb\"/>\n    <circle cx=\"110\" cy=\"76.5\" r=\"3.5\" fill=\"#2563eb\"/>\n    <circle cx=\"195\" cy=\"28\" r=\"3.5\" fill=\"#2563eb\"/>\n    <text x=\"18\" y=\"128\" text-anchor=\"end\" class=\"s\">30°</text>\n    <text x=\"18\" y=\"32\" text-anchor=\"end\" class=\"s\">50°</text>\n    <text x=\"25\" y=\"160\" text-anchor=\"middle\" class=\"s\">0s</text>\n    <text x=\"110\" y=\"160\" text-anchor=\"middle\" class=\"s\">2s (40°)</text>\n    <text x=\"195\" y=\"160\" text-anchor=\"middle\" class=\"s\">4s</text>\n  </g>\n  <!-- Velocity -->\n  <g transform=\"translate(274,20)\">\n    <text x=\"105\" y=\"0\" text-anchor=\"middle\" class=\"t\">Velocity θ̇(t) — Parabola</text>\n    <line x1=\"25\" y1=\"15\" x2=\"25\" y2=\"145\" class=\"ax\"/>\n    <line x1=\"25\" y1=\"145\" x2=\"205\" y2=\"145\" class=\"ax\"/>\n    <line x1=\"110\" y1=\"28\" x2=\"110\" y2=\"145\" class=\"g\"/>\n    <path d=\"M 25 145 Q 110 -80 195 145\" fill=\"#0d9488\" fill-opacity=\".14\" stroke=\"#0d9488\" stroke-width=\"3\"/>\n    <circle cx=\"110\" cy=\"32.5\" r=\"4\" fill=\"#0d9488\"/>\n    <text x=\"110\" y=\"22\" text-anchor=\"middle\" class=\"s\" style=\"fill:#0d9488;font-weight:700\">Peak = 7.5°/s</text>\n    <text x=\"25\" y=\"160\" text-anchor=\"middle\" class=\"s\">0s</text>\n    <text x=\"110\" y=\"160\" text-anchor=\"middle\" class=\"s\">2s</text>\n    <text x=\"195\" y=\"160\" text-anchor=\"middle\" class=\"s\">4s</text>\n  </g>\n  <!-- Acceleration -->\n  <g transform=\"translate(524,20)\">\n    <text x=\"105\" y=\"0\" text-anchor=\"middle\" class=\"t\">Acceleration θ̈(t) — Linear</text>\n    <line x1=\"25\" y1=\"15\" x2=\"25\" y2=\"145\" class=\"ax\"/>\n    <line x1=\"25\" y1=\"80\" x2=\"205\" y2=\"80\" class=\"ax\"/>\n    <line x1=\"25\" y1=\"25\" x2=\"195\" y2=\"135\" stroke=\"#d97706\" stroke-width=\"3\"/>\n    <circle cx=\"25\" cy=\"25\" r=\"3.5\" fill=\"#d97706\"/>\n    <circle cx=\"110\" cy=\"80\" r=\"3.5\" fill=\"#d97706\"/>\n    <circle cx=\"195\" cy=\"135\" r=\"3.5\" fill=\"#d97706\"/>\n    <text x=\"20\" y=\"29\" text-anchor=\"end\" class=\"s\">+7.5</text>\n    <text x=\"20\" y=\"84\" text-anchor=\"end\" class=\"s\">0</text>\n    <text x=\"20\" y=\"139\" text-anchor=\"end\" class=\"s\">−7.5</text>\n    <text x=\"25\" y=\"160\" text-anchor=\"middle\" class=\"s\">0s</text>\n    <text x=\"110\" y=\"160\" text-anchor=\"middle\" class=\"s\">2s</text>\n    <text x=\"195\" y=\"160\" text-anchor=\"middle\" class=\"s\">4s</text>\n  </g>\n</svg></div>",
      "answerAr": "قيمة الزاوية عند <code>t = 0,1,2,3,4</code> هي <code>30, 33.125, 40, 46.875, 50</code> (منحنى S ناعم)، والسرعة <code>0, 5.625, 7.5, 5.625, 0</code>، والتسارع خط مستقيم من <code>+7.5</code> إلى <code>−7.5</code>.",
      "note": {
        "en": "The uploaded handwritten PDF (`حل امتحان كريدت شبين 2025.pdf` p. 6) had TWO errors on Q4-c: (1) drew wiggles in θ(t) instead of a smooth S-curve, and (2) labeled peak velocity as 5.875 instead of the true peak 7.5°/s!",
        "ar": "تصحيح مهم للحل اليدوي في ملف 2025: الطالب غلط في الرسمة وكتب قمة السرعة 5.875 ورسم الزاوية متعرجة! القيمة الصحيحة لأقصى سرعة هي 7.5°/s ومنحنى الزاوية ناعم بدون تعرجات."
      },
      "backup": false
    },
    {
      "id": "fin25-q5",
      "source": "Final 2025 · Q5 (a, b, c)",
      "examGroup": "Final 2025 (MEC 403 Shebin)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "marks": "10 Marks (4+3+3)",
      "shortLabel": "Cylindrical IK for (1, −1, 2) [Major Student Error Fixed!]",
      "question": "5-a) Given T<sub>cyl</sub>(r, α, ℓ) = <table class=\"mat\"><tbody><tr><td>Cα</td><td>−Sα</td><td>0</td><td>rCα</td></tr><tr><td>Sα</td><td>Cα</td><td>0</td><td>rSα</td></tr><tr><td>0</td><td>0</td><td>1</td><td>ℓ</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>, move the hand to <strong>(1, −1, 2)</strong>. Write the equations and solve for (r, α, ℓ).<br>5-b) Explain briefly three programming modes. (3m)<br>5-c) Explain briefly the robot components. (3m)",
      "questionAr": "(أ) لروبوت أسطواني مطلوب تحريك اليد للنقطة (1, −1, 2) — اكتب المعادلات وأوجد (r, α, ℓ). (ب) اشرح 3 أوضاع للبرمجة. (ج) اشرح مكونات الروبوت.",
      "answer": "<strong>(5-a) Verified Cylindrical IK for (1, −1, 2):</strong><br>Equations: <code>r cos α = 1</code>, <code>r sin α = −1</code>, <code>ℓ = 2</code>.<br>• <code>ℓ = 2</code><br>• <code>tan α = −1 / 1 = −1</code> ⇒ α = −45° or 135°. Since r &gt; 0, cos α &gt; 0 and sin α &lt; 0 (<strong>Quadrant IV</strong>) ⇒ <strong><code>α = −45°</code></strong> (or 315°; reject 135°).<br>• <code>r = √(1² + (−1)²) = √2 ≈ <strong>1.4142</strong></code>.<br><strong>(5-b &amp; 5-c):</strong> Full explanations of 3 programming modes and all 7 robot components (see Lecture 1).",
      "answerAr": "النقطة هي <code>(1, −1, 2)</code> في الربع الرابع، إذن <code>ℓ = 2</code> و <code>α = −45°</code> و <code>r = √2 = 1.414</code> (ونرفض 135° لأن r طول موجب).",
      "note": {
        "en": "MAJOR ERROR IN HANDWRITTEN 2025 PDF (p. 6): The student accidentally substituted X = 3 (from the lecture example) instead of X = 1, getting wrong r = 3.16 and α = −18.4°! Also on Q5-b/c they listed names without brief explanations.",
        "ar": "خطأ كبير في ملف الحل اليدوي (ص 6): الطالب عوض عن X=3 بالغلط بدل X=1 فطلعله r=3.16 و α=−18.4°! الحل الصحيح هو r=1.414 و α=−45° و ℓ=2."
      },
      "backup": false
    },
    {
      "id": "fin26-q2",
      "source": "Final 2026 · Q2 (AI312 · 5/1/2026)",
      "examGroup": "Final 2026 (AI312)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "marks": "9 Marks",
      "shortLabel": "5-Step Mixed Transformations on P=(2,1,1)^T & Frame F",
      "question": "A point P = (2, 1, 1)<sup>T</sup> is attached to frame F. Apply:<br>1) Rot(n, 90°) &nbsp; 2) Trans<sub>(x,y,z)</sub>(1, 2, 3) &nbsp; 3) Trans<sub>(n,o,a)</sub>(6, 5, 4) &nbsp; 4) Rot(Z, 90°) &nbsp; 5) Rot(o, 90°).<br>2.A) Each transformation matrix. 2.B) Equation for final P. 2.C) Equation for final Frame F.",
      "questionAr": "من صور امتحان فاينل يناير 2026 (AI312 · د. طارق خضر): النقطة P=(2,1,1) على الإطار F وتعرضت لـ 5 تحويلات مختلطة.",
      "answer": "<strong>(2.A)</strong> Fixed (left): T₂=Trans<sub>xyz</sub>(1,2,3), T₄=Rot(z,90°). Moving (right): T₁=Rot(n,90°), T₃=Trans<sub>noa</sub>(6,5,4), T₅=Rot(o,90°).<br><strong>(2.B) Point P:</strong> <code>p<sub>new</sub> = T₄ · T₂ · T₁ · T₃ · T₅ · p<sub>old</sub></code>.<br>Step-by-step (for F<sub>old</sub> = I): (2,1,1) →<sup>T5</sup> (1,1,−2) →<sup>T3</sup> (7,6,2) →<sup>T1</sup> (7,−2,6) →<sup>T2</sup> (8,0,9) →<sup>T4</sup> <strong><code>(0, 8, 9)<sup>T</sup></code></strong>.<br><strong>(2.C) Frame F:</strong> <code>F<sub>new</sub> = T₄ · T₂ · F<sub>old</sub> · T₁ · T₃ · T₅</code>.",
      "answerAr": "الثابت (T₂ ثم T₄) شمال: <code>T₄·T₂</code>، والمتحرك (T₁ ثم T₃ ثم T₅) يمين: <code>T₁·T₃·T₅</code>. وبالتعويض خطوة بخطوة نجد <code>p<sub>new</sub> = (0, 8, 9)<sup>T</sup></code>.",
      "backup": false
    },
    {
      "id": "fin26-q3",
      "source": "Final 2026 · Q3 (AI312 · 5/1/2026)",
      "examGroup": "Final 2026 (AI312)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "marks": "8 Marks (3+2+3)",
      "shortLabel": "Camera on Link 3 + General Matrix Inverse T⁻¹ + 7 Components",
      "question": "3-A) A camera is attached to the 3rd link; known: <sup>3</sup>T<sub>cam</sub>, <sup>3</sup>T<sub>H</sub>, <sup>cam</sup>T<sub>obj</sub>, <sup>H</sup>T<sub>E</sub>. Derive the motion equation for the end-effector to reach the object. (3m)<br>3-B) What is the inverse of the general transformation matrix T? (2m)<br>3-C) Explain briefly the components of the robot. (3m)",
      "questionAr": "فاينل 2026 (Q3): (أ) كاميرا على الوصلة الثالثة — اشتق معادلة <sup>E</sup>T<sub>obj</sub>. (ب) معكوس المصفوفة العامة T. (ج) اشرح مكونات الروبوت.",
      "answer": "<strong>(3-A):</strong> From link 3: <code><sup>3</sup>T<sub>H</sub> · <sup>H</sup>T<sub>E</sub> · <sup>E</sup>T<sub>obj</sub> = <sup>3</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub></code><br>⇒ <strong><code><sup>E</sup>T<sub>obj</sub> = (<sup>H</sup>T<sub>E</sub>)<sup>−1</sup> · (<sup>3</sup>T<sub>H</sub>)<sup>−1</sup> · <sup>3</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub> = <sup>E</sup>T<sub>H</sub> · <sup>H</sup>T<sub>3</sub> · <sup>3</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub></code></strong>.<br><strong>(3-B):</strong> T<sup>−1</sup> = <table class=\"mat\"><tbody><tr><td>n<sub>x</sub></td><td>n<sub>y</sub></td><td>n<sub>z</sub></td><td>−(p·n)</td></tr><tr><td>o<sub>x</sub></td><td>o<sub>y</sub></td><td>o<sub>z</sub></td><td>−(p·o)</td></tr><tr><td>a<sub>x</sub></td><td>a<sub>y</sub></td><td>a<sub>z</sub></td><td>−(p·a)</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br><strong>(3-C):</strong> All 7 components (Manipulator, End Effector, Actuators, Controller, Sensors, Processor, Software).",
      "answerAr": "نفس فكرة مسألة الكاميرا لكن على الوصلة التالتة: <code><sup>E</sup>T<sub>obj</sub> = (<sup>H</sup>T<sub>E</sub>)⁻¹ (<sup>3</sup>T<sub>H</sub>)⁻¹ · <sup>3</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub></code>.",
      "backup": false
    },
    {
      "id": "fin26-q4",
      "source": "Final 2026 · Q4 (AI312 · 5/1/2026)",
      "examGroup": "Final 2026 (AI312)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "marks": "8 Marks (5+3)",
      "shortLabel": "Spherical Robot IK for (1, 2, −3) + 3 Programming Modes",
      "question": "4-A) Given T<sub>Sph</sub>(r, β, γ) = <table class=\"mat\"><tbody><tr><td>CβCγ</td><td>−Sγ</td><td>SβCγ</td><td>rSβCγ</td></tr><tr><td>CβSγ</td><td>Cγ</td><td>SβSγ</td><td>rSβSγ</td></tr><tr><td>−Sβ</td><td>0</td><td>Cβ</td><td>rCβ</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>, move the hand to <strong>(1, 2, −3)</strong>. Write the equations and solve for (r, β, γ). (5m)<br>4-B) Explain briefly three of the programming modes of the robot. (3m)",
      "questionAr": "فاينل 2026 (Q4): (أ) لروبوت كروي مطلوب تحريك اليد للنقطة (1, 2, −3) — اكتب المعادلات وأوجد (r, β, γ). (ب) اشرح 3 أوضاع لبرمجة الروبوت.",
      "answer": "<strong>(4-A) Verified Spherical IK for (1, 2, −3):</strong><br>Equations: (1) <code>r sin β cos γ = 1</code>, (2) <code>r sin β sin γ = 2</code>, (3) <code>r cos β = −3</code>.<br>• <code>r = √(1² + 2² + (−3)²) = √14 ≈ <strong>3.7417</strong></code>.<br>• <strong>Primary physical branch (sin β &gt; 0):</strong><br>&nbsp;&nbsp;– <code>tan γ = 2 / 1 = 2</code> (Quadrant I, p<sub>x</sub>&gt;0, p<sub>y</sub>&gt;0) ⇒ <strong><code>γ = 63.43°</code></strong>.<br>&nbsp;&nbsp;– <code>cos β = −3 / √14 = −0.8018</code> (Quadrant II since cos β &lt; 0, sin β &gt; 0) ⇒ <strong><code>β = 143.30°</code></strong>.<br>• <em>Alternate math branch (sin β &lt; 0):</em> <code>r = 3.7417, γ = 243.43° (−116.57°), β = −143.30°</code>.<br><strong>(4-B):</strong> Explain any 3 of Physical Setup, Lead-Through (Teach), Continuous Walk-Through, Software Mode.",
      "answerAr": "أولاً نحسب <code>r = √(1+4+9) = √14 = 3.742</code>. وبما أن p<sub>x</sub>=1 و p<sub>y</sub>=2 موجبان (الربع الأول) إذن <code>γ = tan⁻¹(2) = 63.43°</code>. وبما أن <code>p<sub>z</sub> = −3</code> سالبة إذن <code>cos β = −3/√14</code> ومنها <strong><code>β = 143.3°</code></strong> (الربع الثاني)!",
      "backup": false
    },
    {
      "id": "ch9-q1",
      "source": "Ch. 9 · Discussion 9.4 & 9.5",
      "examGroup": "Sensors & Labs Bank",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Problem / Calculation",
      "shortLabel": "4-Bit Gray Code vs Natural Binary Error & XOR Conversion",
      "question": "(a) What is the maximum transition count error of a 4-bit Natural Binary encoder vs. a 4-bit Gray code encoder?<br>(b) Convert Gray code <code>G = 1010</code> to Natural Binary using Eq. (9.1), and find the sector angle range.",
      "questionAr": "(أ) ما هو أقصى خطأ ممكن عند الانتقال بين قطاعين لإنكودر 4-بت بالثنائي الطبيعي مقابل كود جراي؟ (ب) حوّل كود جراي G=1010 لثنائي طبيعي وأوجد مدى الزاوية.",
      "answer": "<strong>(a)</strong> Natural Binary flips all 4 bits at 15↔0 (<code>1111↔0000</code>) and 7↔8 (<code>0111↔1000</code>), causing up to <strong>15 counts</strong> error! Gray code changes only 1 bit per boundary, limiting uncertainty to <strong>1 count</strong>.<br><strong>(b)</strong> B₃ = G₃ = 1; B₂ = 1⊕0 = 1; B₁ = 1⊕1 = 0; B₀ = 0⊕0 = 0 ⇒ Binary = <strong><code>1100</code> (Decimal 12)</strong>.<br>Sector width = 360°/16 = 22.5° ⇒ Sector 12 spans <code>12×22.5° = 270°</code> to <code>292.5°</code>.",
      "answerAr": "في الثنائي الطبيعي ممكن الخطأ يوصل لـ 15 خطوة عند انقلاب كل البتات، أما في جراي فأقصى خطأ خطوة واحدة بس. وبتطبيق XOR المتتالي على <code>1010</code> يطلع الثنائي <code>1100</code> (رقم 12، زاوية 270° إلى 292.5°).",
      "backup": false
    },
    {
      "id": "ch9-q2",
      "source": "Ch. 9 · Example 9.1 & Bridge",
      "examGroup": "Sensors & Labs Bank",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Problem / Calculation",
      "shortLabel": "Strain Gage ΔR + Wheatstone Bridge Temperature & 3-Wire Compensation",
      "question": "(a) A strain gage (R = 120 Ω, F = 2.0) experiences 100 με axial strain and 1% transverse sensitivity with 200 με transverse strain. Calculate ΔR for pure axial strain and the indicated strain with transverse error.<br>(b) Explain how 3-wire quarter bridge and half-bridge dummy gage cancel leadwire and temperature errors.",
      "questionAr": "(أ) احسب ΔR لمقياس إنفعال (R=120Ω, F=2) عند 100 με، واحسب الخطأ العرضي. (ب) كيف يعالج توصيل الـ 3 أسلاك والـ Dummy Gage أخطاء الأسلاك والحرارة؟",
      "answer": "<strong>(a)</strong> Pure axial: <code>ΔR = R·F·ε = 120 × 2.0 × 10⁻⁴ = <strong>0.024 Ω</strong></code>. With 1% transverse sensitivity: indicated strain = <code>100 + 0.01(200) = <strong>102 με</strong></code>.<br><strong>(b)</strong> <em>3-wire:</em> puts identical lead resistances R' in adjacent legs R₁ and R₄ so thermal changes cancel (3rd wire goes to high-Z voltmeter). <em>Dummy gage:</em> mounts an identical unloaded gage on the same material at the same temperature in adjacent leg R₄ so thermal ΔR cancels completely.",
      "answerAr": "التغير <code>ΔR = 0.024 Ω</code>، ومع الحساسية العرضية 1% تزيد القراءة بـ 2 ميكروسترين لتصبح <code>102 με</code>. وفي قنطرة ويتستون وضع سلك مماثل أو Dummy Gage غير محمل في الفرع المجاور R₄ يلغي أخطاء الحرارة تماماً.",
      "backup": false
    },
    {
      "id": "lab-q1",
      "source": "Labs 4, 5, 6, 8, 9 · Practical Bank",
      "examGroup": "Sensors & Labs Bank",
      "lecture": "Sections 1–9: RPi & Labs",
      "type": "Code / Lab",
      "shortLabel": "Practical Exam Formulas: MCP3208 SPI, Servo 50Hz, DHT11+Ultrasonic & Slide Bugs",
      "question": "Answer these 4 common Robotics Lab practical questions:<br>1) Decode MCP3208 SPI reply <code>adc = [0x00, 0x0A, 0xBC]</code> and find voltage (V<sub>ref</sub> = 3.3V).<br>2) Calculate SG90 Servo Duty Cycle for θ = 45° at 50 Hz.<br>3) Find speed of sound &amp; distance (cm) if T<sub>echo</sub> = 0.002 s at 25°C.<br>4) Identify the 3 critical bugs across Lab 4/5, Lab 6, and Lab 9 slides.",
      "questionAr": "4 أسئلة عملية متوقعة في امتحان السكشن والمعمل (فك شفرة SPI، زاوية السيرفو 45°، مسافة الألتراسونيك مع الحرارة، وتصحيح أخطاء أكواد السلايدز).",
      "answer": "1. <strong>MCP3208:</strong> <code>((0x0A &amp; 15) &lt;&lt; 8) + 0xBC = 10×256 + 188 = <strong>2748</strong></code> ⇒ <code>V = 3.3 × 2748 / 4095 = <strong>2.215 V</strong></code>.<br>2. <strong>Servo 45°:</strong> <code>pulse = 0.001 + (45/180)(0.001) = 0.00125 s</code> ⇒ <code>Duty = (0.00125/0.02)×100 = <strong>6.25%</strong></code> (shortcut: 5 + 45/36 = 6.25%).<br>3. <strong>Ultrasonic at 25°C:</strong> <code>v = 331 + 0.6(25) = 346 m/s</code> ⇒ <code>Dist = (0.002/2)×346×100 = <strong>34.6 cm</strong></code>.<br>4. <strong>3 Slide Bugs:</strong> (i) Lab 5 DHT11+Ultrasonic omitted <code>*100</code> (returned meters as cm); (ii) Lab 6 Ex 2 used undefined <code>ledpin</code> and forgot <code>*100</code> on duty; (iii) Sec 9 Slide 16 indented <code>time.sleep(delay)</code> inside the inner pin loop!",
      "answerAr": "1) القراءة 2748 والجهد 2.215 فولت. 2) Duty Cycle لزاوية 45° هي 6.25%. 3) سرعة الصوت عند 25° هي 346 m/s والمسافة 34.6 سم. 4) أهم 3 أخطاء في السلايدز: نسيان *100 في معمل 5، استخدام ledpin ونسيان *100 في معمل 6، وإدخال sleep داخل حلقة البنات في سكشن 9.",
      "backup": false
    },
    {
      "id": "sh-1-1",
      "source": "Sheet Ch. 1 · Pr. 1.1",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Workspace & Config",
      "shortLabel": "Workspace of 3-DOF R-P-R Vertical-Column Pivoting Arm",
      "question": "Draw the approximate workspace for the R-P-R robot shown (vertical rotating column R, vertical sliding carriage P, horizontal-axis pivoting arm R ending at point A).",
      "questionAr": "ارسم مساحة العمل التقريبية للروبوت R-P-R (عمود رأسي دوّار + عربة منزلقة رأسياً + ذراع يتأرجح لأعلى ولأسفل).",
      "answer": "Axisymmetric <strong>hollow domed cylinder / bullet-shaped shell</strong> around the central column: cylindrical vertical outer wall swept by full 360° rotation &amp; vertical stroke, capped by a rounded dome at top, concave upward indentation at bottom around the base pedestal, and a hollow central vertical cylindrical void for the column.",
      "answerAr": "شكل أسطواني مفرغ من الداخل (مكان العمود) بقبة دائرية من الأعلى وتجويف مقعر من الأسفل حول القاعدة.",
      "backup": false
    },
    {
      "id": "sh-1-2",
      "source": "Sheet Ch. 1 · Pr. 1.2",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Workspace & Config",
      "shortLabel": "Workspace of 3-DOF Articulated (3R) Robot Arm",
      "question": "Draw the approximate workspace for the 3-DOF Articulated (3R) robot arm (waist R, shoulder R, elbow R ending at A).",
      "questionAr": "ارسم مساحة العمل التقريبية للذراع المفصلي Articulated 3R.",
      "answer": "<strong>Large sphere-like envelope</strong> centered near the shoulder (radius = outstretched upper arm + forearm), with an <strong>indented cone/funnel dead zone at the bottom</strong> around the base pedestal where links physically collide with the base.",
      "answerAr": "حجم شبه كروي كبير مركزه عند مفصل الكتف، مع منطقة ميتة مخروطية من الأسفل حول القاعدة.",
      "backup": false
    },
    {
      "id": "sh-1-3",
      "source": "Sheet Ch. 1 · Pr. 1.3",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Workspace & Config",
      "shortLabel": "Workspace of 3-DOF Horizontal R-P-P Robot",
      "question": "Draw the approximate workspace for the 3-DOF robot with a rotating vertical column (R) and two perpendicular horizontal sliding prismatic bars (P, P).",
      "questionAr": "ارسم مساحة العمل التقريبية للروبوت ذي القاعدة الدوارة (R) وذراعين منزلقين أفقيين متعامدين (P, P).",
      "answer": "Because all translation occurs in a single horizontal plane and the base rotates 360°, the workspace is a <strong>flat 2D horizontal circular annulus (flat disk/ring with a central circular hole)</strong> bounded by min &amp; max radial reach.",
      "answerAr": "قرص دائري أفقي مسطح مفرغ من المنتصف (حَلَقة / CD) لأن كل الحركة الخطية في مستوى أفقي واحد.",
      "backup": false
    },
    {
      "id": "sh-2-1",
      "source": "Sheet Ch. 2 · Pr. 2.1",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Problem / Calculation",
      "shortLabel": "Unit Vector of Cross Product p × q",
      "question": "Write a unit vector in matrix form describing the direction of the cross product of <code>p = 5i + 3k</code> and <code>q = 3i + 4j + 5k</code>.",
      "questionAr": "اكتب متجه الوحدة في صورة مصفوفة لاتجاه الضرب الاتجاهي p × q.",
      "answer": "r = p × q = −12i − 16j + 20k; &nbsp; ||r|| = √(144 + 256 + 400) = √800 = 28.28 ⇒ r<sub>unit</sub> = <table class=\"mat\"><tbody><tr><td>−0.424</td></tr><tr><td>−0.566</td></tr><tr><td>0.707</td></tr></tbody></table>",
      "answerAr": "نحسب المحدد p × q = (−12, −16, 20) ثم نقسم على المعيار √800 = 28.28 فنحصل على [−0.424, −0.566, 0.707]ᵀ.",
      "backup": false
    },
    {
      "id": "sh-2-2",
      "source": "Sheet Ch. 2 · Pr. 2.2",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Problem / Calculation",
      "shortLabel": "Vector p (Length 8) Perpendicular to q_unit and r_unit",
      "question": "Vector p is 8 units long and perpendicular to <code>q<sub>unit</sub> = [0.3, q<sub>y</sub>, 0.4, 0]<sup>T</sup></code> and <code>r<sub>unit</sub> = [r<sub>x</sub>, 0.5, 0.4, 0]<sup>T</sup></code>. Express p in matrix form.",
      "questionAr": "متجه p طوله 8 وعمودي على متجهي الوحدة q و r — أوجد p في صورة مصفوفة.",
      "answer": "q<sub>y</sub> = √(1 − 0.09 − 0.16) = 0.866; &nbsp; r<sub>x</sub> = √(1 − 0.25 − 0.16) = 0.768.<br>λ<sub>p</sub> = q × r = 0.146i + 0.187j − 0.515k; &nbsp; |λ<sub>p</sub>| = 0.567.<br>Scale to length 8: w = 8/0.567 = 14.1 ⇒ p = <table class=\"mat\"><tbody><tr><td>2.06</td></tr><tr><td>2.64</td></tr><tr><td>−7.27</td></tr><tr><td>0</td></tr></tbody></table>",
      "answerAr": "نجيب المركبات الناقصة من شرط طول الوحدة = 1، ثم نضرب q × r ونقسم على طوله ونضرب في 8.",
      "backup": false
    },
    {
      "id": "sh-2-3",
      "source": "Sheet Ch. 2 · Pr. 2.3",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Problem / Calculation",
      "shortLabel": "Check if p, q, r Form a Frame & Find Orthogonal Vector s",
      "question": "Will p, q, and r in Problem 2.2 form a traditional frame? If not, find unit vector s to form a frame with p and q.",
      "questionAr": "هل المتجهات p و q و r في المسألة السابقة تكوّن إطاراً متعامداً؟ وإذا لا فأوجد متجه الوحدة s ليكمل الإطار مع p و q.",
      "answer": "<strong>No</strong>, because |q × r| = 0.567 ≠ 1 (q and r are not perpendicular).<br>Normalize p: p<sub>unit</sub> = 0.257i + 0.33j − 0.908k ⇒ <strong>s = p<sub>unit</sub> × q<sub>unit</sub> = 0.918i − 0.375j + 0.124k</strong>.",
      "answerAr": "لا تكوّن إطاراً لأن q و r غير متعامدين. نطبّع p ثم نضرب p<sub>unit</sub> × q<sub>unit</sub> فنحصل على s.",
      "backup": false
    },
    {
      "id": "sh-2-4",
      "source": "Sheet Ch. 2 · Pr. 2.4",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "shortLabel": "Translate Point P=(3,5,7)^T by d=(2,3,4)^T",
      "question": "Point P = (3, 5, 7)<sup>T</sup> is translated by d = (2, 3, 4)<sup>T</sup>. Find P<sub>new</sub>.",
      "questionAr": "أوجد الموقع الجديد للنقطة P=(3,5,7) بعد إزاحتها بمقدار (2,3,4).",
      "answer": "P<sub>new</sub> = Trans(2,3,4) · [3,5,7,1]<sup>T</sup> = <strong>[5, 8, 11, 1]<sup>T</sup></strong>.",
      "answerAr": "الإزاحة تضيف (2,3,4) مباشرة لإحداثيات النقطة فتصبح (5, 8, 11).",
      "backup": false
    },
    {
      "id": "sh-2-5",
      "source": "Sheet Ch. 2 · Pr. 2.5",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "shortLabel": "Translate Frame B by d=(5,2,6)^T",
      "question": "Frame B = <table class=\"mat\"><tbody><tr><td>0</td><td>1</td><td>0</td><td>2</td></tr><tr><td>1</td><td>0</td><td>0</td><td>4</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>6</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> moves by d = (5, 2, 6)<sup>T</sup>. Find B<sub>new</sub>.",
      "questionAr": "أوجد مصفوفة الإطار B الجديدة بعد إزاحته بمقدار (5, 2, 6).",
      "answer": "B<sub>new</sub> = Trans(5,2,6) · B = <table class=\"mat\"><tbody><tr><td>0</td><td>1</td><td>0</td><td>7</td></tr><tr><td>1</td><td>0</td><td>0</td><td>6</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>12</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
      "answerAr": "التوجيه (أول 3 أعمدة) يظل كما هو، ويُضاف (5,2,6) على عمود الموقع ليصبح (7,6,12).",
      "backup": false
    },
    {
      "id": "sh-2-6",
      "source": "Sheet Ch. 2 · Pr. 2.6",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Problem / Calculation",
      "shortLabel": "Complete Missing Column n of Frame F",
      "question": "Find missing elements of F = <table class=\"mat\"><tbody><tr><td>?</td><td>0</td><td>−1</td><td>5</td></tr><tr><td>?</td><td>0</td><td>0</td><td>3</td></tr><tr><td>?</td><td>−1</td><td>0</td><td>2</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>.",
      "questionAr": "أكمل العناصر الناقصة في الإطار F.",
      "answer": "From n × o = a (or n = o × a = [0,0,−1]<sup>T</sup> × [−1,0,0]<sup>T</sup>): n = <strong>[0, 1, 0]<sup>T</sup></strong> ⇒ F = <table class=\"mat\"><tbody><tr><td>0</td><td>0</td><td>−1</td><td>5</td></tr><tr><td>1</td><td>0</td><td>0</td><td>3</td></tr><tr><td>0</td><td>−1</td><td>0</td><td>2</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
      "answerAr": "باستخدام n = o × a ينتج العمود الأول [0, 1, 0]ᵀ.",
      "backup": false
    },
    {
      "id": "sh-2-7",
      "source": "Sheet Ch. 2 · Pr. 2.7",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Problem / Calculation",
      "shortLabel": "Complete Missing Elements of Frame B (Two Valid Solutions)",
      "question": "Find missing elements of B = <table class=\"mat\"><tbody><tr><td>0.707</td><td>?</td><td>0</td><td>2</td></tr><tr><td>?</td><td>0</td><td>1</td><td>4</td></tr><tr><td>?</td><td>−0.707</td><td>0</td><td>5</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>.",
      "questionAr": "أوجد القيم الناقصة في الإطار B (لاحظ وجود حلّين صحيحين!).",
      "answer": "From n×o = a = j: n<sub>y</sub> = 0 and n<sub>z</sub>·o<sub>x</sub> = +0.5 (same sign). Unit length ⇒ n<sub>z</sub> = o<sub>x</sub> = ±0.707. <strong>Two valid solutions:</strong><br><table class=\"mat\"><tbody><tr><td>0.707</td><td>0.707</td><td>0</td><td>2</td></tr><tr><td>0</td><td>0</td><td>1</td><td>4</td></tr><tr><td>0.707</td><td>−0.707</td><td>0</td><td>5</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;and&nbsp; <table class=\"mat\"><tbody><tr><td>0.707</td><td>−0.707</td><td>0</td><td>2</td></tr><tr><td>0</td><td>0</td><td>1</td><td>4</td></tr><tr><td>−0.707</td><td>−0.707</td><td>0</td><td>5</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
      "answerAr": "من شرط التعامد n·o=0 و n×o=a ينتج n_y=0 وأن o_x و n_z متساويان في الإشارة (±0.707)، فهناك حلان صحيحان.",
      "backup": false
    },
    {
      "id": "sh-2-8",
      "source": "Sheet Ch. 2 · Pr. 2.8 & 2.9",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Theory / Short Answer",
      "shortLabel": "Derive Pure Rotation Matrices Rot(y, θ) and Rot(z, θ)",
      "question": "Derive the 3×3 pure rotation matrices about the reference y-axis (Pr. 2.8) and z-axis (Pr. 2.9).",
      "questionAr": "اشتق مصفوفتي الدوران النقي حول محور y (مسألة 2.8) وحول محور z (مسألة 2.9).",
      "answer": "<strong>Rot(y, θ):</strong> Projecting in x–z plane: p<sub>x</sub> = p<sub>n</sub>Cθ + p<sub>a</sub>Sθ, p<sub>y</sub> = p<sub>o</sub>, p<sub>z</sub> = −p<sub>n</sub>Sθ + p<sub>a</sub>Cθ ⇒ <table class=\"mat\"><tbody><tr><td>Cθ</td><td>0</td><td>Sθ</td></tr><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>−Sθ</td><td>0</td><td>Cθ</td></tr></tbody></table><br><strong>Rot(z, θ):</strong> Projecting in x–y plane: p<sub>x</sub> = p<sub>n</sub>Cθ − p<sub>o</sub>Sθ, p<sub>y</sub> = p<sub>n</sub>Sθ + p<sub>o</sub>Cθ, p<sub>z</sub> = p<sub>a</sub> ⇒ <table class=\"mat\"><tbody><tr><td>Cθ</td><td>−Sθ</td><td>0</td></tr><tr><td>Sθ</td><td>Cθ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
      "answerAr": "بإسقاط إحداثيات النقطة المحلية على المحاور المرجعية في المستوى العمودي على محور الدوران نحصل على مصفوفتي الدوران حول y و z.",
      "backup": false
    },
    {
      "id": "sh-2-10",
      "source": "Sheet Ch. 2 · Pr. 2.10 & 2.18",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Theory / Short Answer",
      "shortLabel": "Verify Orthogonality (Pr. 2.10) & Unitary Property R⁻¹ = Rᵀ (Pr. 2.18)",
      "question": "Verify that principal rotation matrices satisfy the 6 orthonormality constraints (Pr. 2.10) and are unitary, i.e. A<sup>−1</sup> = A<sup>T</sup> (Pr. 2.18).",
      "questionAr": "أثبت أن مصفوفات الدوران تحقق قيود التعامد وطول الوحدة (2.10) وأنها مصفوفات أحادية A⁻¹ = Aᵀ (2.18).",
      "answer": "For Rot(x,θ): n=[1,0,0]<sup>T</sup>, o=[0,C,S]<sup>T</sup>, a=[0,−S,C]<sup>T</sup> → dot products are 0 and lengths are √(C²+S²) = 1.<br>For A = Rot(y,θ): det(A) = C²+S² = 1 and adj(A) = A<sub>cofactor</sub><sup>T</sup> = A<sup>T</sup> ⇒ A<sup>−1</sup> = adj(A)/det(A) = A<sup>T</sup>. Same holds for Rot(z,θ).",
      "answerAr": "محدد أي مصفوفة دوران = C²+S² = 1، والمصفوفة الملحقة تساوي المدور Aᵀ، إذن A⁻¹ = Aᵀ (مصفوفة أحادية Unitary).",
      "backup": false
    },
    {
      "id": "sh-2-11",
      "source": "Sheet Ch. 2 · Pr. 2.11, 2.12 & 2.13",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "shortLabel": "Single & Combined Fixed-Axis Point Rotations",
      "question": "• <strong>Pr. 2.11:</strong> Rotate P(2,3,4)<sup>T</sup> by 45° about x.<br>• <strong>Pr. 2.12:</strong> Rotate P(3,5,7)<sup>T</sup> by 30° about z.<br>• <strong>Pr. 2.13:</strong> Rotate P(1,2,3)<sup>T</sup> by 30° about z, then 60° about y.",
      "questionAr": "مسائل 2.11 و 2.12 و 2.13: تدوير نقاط حول المحاور الثابتة (دوران منفرد ومركب).",
      "answer": "• <strong>Pr. 2.11:</strong> Rot(x,45°)[2,3,4]<sup>T</sup> = <strong>[2, −0.707, 4.95]<sup>T</sup></strong>.<br>• <strong>Pr. 2.12:</strong> Rot(z,30°)[3,5,7]<sup>T</sup> = <strong>[0.1, 5.83, 7]<sup>T</sup></strong>.<br>• <strong>Pr. 2.13:</strong> Rot(y,60°)·Rot(z,30°)·[1,2,3,1]<sup>T</sup> = <strong>[2.531, 2.232, 1.616, 1]<sup>T</sup></strong>.",
      "answerAr": "في 2.13 الدورانان حول المحاور الثابتة فيتم الضرب من اليسار: <code>Rot(y,60°)·Rot(z,30°)·P</code>.",
      "backup": false
    },
    {
      "id": "sh-2-14",
      "source": "Sheet Ch. 2 · Pr. 2.14 & 2.15",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "shortLabel": "Fixed-Only (Pr. 2.14) vs Mixed Fixed+Local (Pr. 2.15) Transformations",
      "question": "• <strong>Pr. 2.14:</strong> <sup>B</sup>P=(5,3,4)<sup>T</sup>; fixed: Rot(x,90°) → Trans(5,3,6) → Rot(z,90°). Find <sup>A</sup>P.<br>• <strong>Pr. 2.15:</strong> <sup>B</sup>P=(2,3,5)<sup>T</sup>; Rot(x,90°) [fixed] → Rot(a,90°) [local] → Trans(5,3,6) [fixed]. Find <sup>A</sup>P.",
      "questionAr": "مسألتان لمقارنة التحويلات الثابتة فقط (2.14) مع التحويلات المختلطة (2.15).",
      "answer": "• <strong>Pr. 2.14:</strong> <sup>A</sup>P = Rot(z,90°)·Trans(5,3,6)·Rot(x,90°)·[5,3,4,1]<sup>T</sup> = <strong>[1, 10, 9, 1]<sup>T</sup></strong>.<br>• <strong>Pr. 2.15:</strong> <sup>A</sup>P = Trans(5,3,6)·Rot(x,90°)·Rot(a,90°)·[2,3,5,1]<sup>T</sup> = <strong>[2, −2, 8, 1]<sup>T</sup></strong>.",
      "answerAr": "في 2.14 الكل ثابت فضربنا الكل شمال؛ في 2.15 التحويل المحلي <code>Rot(a,90°)</code> راح يمين والباقي شمال.",
      "backup": false
    },
    {
      "id": "sh-2-16",
      "source": "Sheet Ch. 2 · Pr. 2.16 & 2.17",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "shortLabel": "Mixed Transformations on Frame B",
      "question": "Given B = <table class=\"mat\"><tbody><tr><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>1</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>:<br>• <strong>Pr. 2.16:</strong> Rot(z,90°) → Trans<sub>no</sub>(3,5,0) → Rot(n,90°) → Rot(y,90°).<br>• <strong>Pr. 2.17:</strong> Rot(a,90°) → Rot(y,90°) → Trans<sub>xy</sub>(2,4,0) → Rot(n,90°).",
      "questionAr": "تحويلات مختلطة على الإطار B (مسألتي 2.16 و 2.17).",
      "answer": "• <strong>Pr. 2.16:</strong> B<sub>new</sub> = Rot(y,90°)·Rot(z,90°)·B·Trans(3,5,0)·Rot(n,90°) = <table class=\"mat\"><tbody><tr><td>0</td><td>−1</td><td>0</td><td>1</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>6</td></tr><tr><td>1</td><td>0</td><td>0</td><td>4</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br>• <strong>Pr. 2.17:</strong> B<sub>new</sub> = Trans(2,4,0)·Rot(y,90°)·B·Rot(a,90°)·Rot(n,90°) = <table class=\"mat\"><tbody><tr><td>0</td><td>−1</td><td>0</td><td>3</td></tr><tr><td>0</td><td>0</td><td>1</td><td>5</td></tr><tr><td>−1</td><td>0</td><td>0</td><td>−1</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
      "answerAr": "ضع B في المنتصف، والثابت شمال والمتحرك يمين — تدريب ممتاز على سؤال 1 في الامتحان!",
      "backup": false
    },
    {
      "id": "sh-2-19",
      "source": "Sheet Ch. 2 · Pr. 2.19 & 2.20",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "shortLabel": "Inverses of T1, T2 (Pr. 2.19) and B (Pr. 2.20)",
      "question": "Find inverses of T₁ = <table class=\"mat\"><tbody><tr><td>0.527</td><td>−0.574</td><td>0.628</td><td>2</td></tr><tr><td>0.369</td><td>0.819</td><td>0.439</td><td>5</td></tr><tr><td>−0.766</td><td>0</td><td>0.643</td><td>3</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>, T₂ = <table class=\"mat\"><tbody><tr><td>0.92</td><td>0</td><td>0.39</td><td>5</td></tr><tr><td>0</td><td>1</td><td>0</td><td>6</td></tr><tr><td>−0.39</td><td>0</td><td>0.92</td><td>2</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>, and B from Pr. 2.17.",
      "questionAr": "احسب معكوس المصفوفات T₁ و T₂ و B.",
      "answer": "T₁<sup>−1</sup> = <table class=\"mat\"><tbody><tr><td>0.527</td><td>0.369</td><td>−0.766</td><td>−0.601</td></tr><tr><td>−0.574</td><td>0.819</td><td>0</td><td>−2.947</td></tr><tr><td>0.628</td><td>0.439</td><td>0.643</td><td>−5.38</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br>T₂<sup>−1</sup> = <table class=\"mat\"><tbody><tr><td>0.92</td><td>0</td><td>−0.39</td><td>−3.82</td></tr><tr><td>0</td><td>1</td><td>0</td><td>−6</td></tr><tr><td>0.39</td><td>0</td><td>0.92</td><td>−3.79</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp; B<sup>−1</sup> = <table class=\"mat\"><tbody><tr><td>0</td><td>1</td><td>0</td><td>−1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>−1</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>1</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
      "answerAr": "لاحظ إن T₂ شبيهة جداً بمصفوفة فاينل 2022 Q3-c! دوّر الجزء 3×3 واحسب سالب الضرب القياسي للعمود الرابع.",
      "backup": false
    },
    {
      "id": "sh-2-21",
      "source": "Sheet Ch. 2 · Pr. 2.21 & 2.22",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "shortLabel": "Spherical Orientation Restoration & Finding (r, β, γ) + Original (n, o, a)",
      "question": "• <strong>Pr. 2.21:</strong> Sequence &amp; axes to restore spherical coordinate orientation parallel to reference.<br>• <strong>Pr. 2.22:</strong> Restored spherical matrix has position (3.1375, 2.195, 3.214). Find (a) (r, β, γ) and (b) original n, o, a vectors before restoration.",
      "questionAr": "(2.21) ما حركات استعادة توجيه الروبوت الكروي؟ (2.22) أوجد (r, β, γ) ومتجهات n,o,a الأصلية للنقطة (3.1375, 2.195, 3.214).",
      "answer": "• <strong>Pr. 2.21:</strong> <code>T<sub>sph</sub>(r,β,γ) · Rot(o, −β) · Rot(a, −γ)</code> (moving axes o then a so origin doesn't move!).<br>• <strong>Pr. 2.22(a):</strong> Case I (Sβ&gt;0): <strong>r = 5, β = 50°, γ = 35°</strong>; Case II (Sβ&lt;0): r = 5, β = −50°, γ = 215°.<br>• <strong>(b) Original (Case I):</strong> n=[0.5265, 0.3687, −0.766]<sup>T</sup>, o=[−0.5735, 0.819, 0]<sup>T</sup>, a=[0.6275, 0.439, 0.6428]<sup>T</sup>.",
      "answerAr": "نستعيد التوجيه بالضرب يميناً في <code>Rot(o, −β)·Rot(a, −γ)</code>. ومن معادلات الموقع نحصل على <code>r=5, β=50°, γ=35°</code> ونعوض في <code>T_sph</code> لإيجاد n, o, a الأصلية.",
      "backup": false
    },
    {
      "id": "sh-2-23",
      "source": "Sheet Ch. 2 · Pr. 2.23, 2.24 & 2.25",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "shortLabel": "RPY IK (2.23), Euler IK (2.24) & Converting Euler (30°,40°,50°) → RPY (2.25)",
      "question": "• <strong>Pr. 2.23 &amp; 2.24:</strong> For T = <table class=\"mat\"><tbody><tr><td>0.527</td><td>−0.574</td><td>0.628</td><td>4</td></tr><tr><td>0.369</td><td>0.819</td><td>0.439</td><td>6</td></tr><tr><td>−0.766</td><td>0</td><td>0.643</td><td>9</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>, find Cartesian + RPY angles (2.23) and Cartesian + Euler angles (2.24).<br>• <strong>Pr. 2.25:</strong> Convert Euler angles (30°, 40°, 50°) into equivalent RPY angles.",
      "questionAr": "إيجاد زوايا RPY (مسألة 2.23) وزوايا Euler (2.24) لنفس المصفوفة، وتحويل Euler (30°,40°,50°) إلى RPY (مسألة 2.25).",
      "answer": "• <strong>Pr. 2.23 (RPY):</strong> p=(4,6,9); (φ<sub>a</sub>, φ<sub>o</sub>, φ<sub>n</sub>) = <strong>(35°, 50°, 0°)</strong> or <strong>(215°, 130°, 180°)</strong>.<br>• <strong>Pr. 2.24 (Euler):</strong> p=(4,6,9); (φ, θ, ψ) = <strong>(35°, 50°, 0°)</strong> or <strong>(215°, −50°, 180°)</strong>.<br>• <strong>Pr. 2.25 (Euler → RPY):</strong> Multiply Euler(30°,40°,50°), then extract RPY ⇒ <strong>(87.26°, 24.5°, 32.7°)</strong> or <strong>(267.26°, 155.5°, 212.7°)</strong>.",
      "answerAr": "لتحويل Euler إلى RPY (أو العكس): احسب المصفوفة 3×3 من Euler أولاً ثم استخدم قوانين ATAN2 العكسية للـ RPY لاستخراج الزوايا المكافئة.",
      "backup": false
    },
    {
      "id": "sh-2-26",
      "source": "Sheet Ch. 2 · Pr. 2.26 & 2.27",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "shortLabel": "Mixed Transform + Equivalent Cartesian-Euler (2.26) & Cartesian-RPY (2.27)",
      "question": "• <strong>Pr. 2.26:</strong> Frame B: Trans<sub>o</sub>(6) → Rot(n,60°) → Trans<sub>z</sub>(3) → Rot(z,60°) → Rot(x,45°). Find total T and equivalent Cartesian + Euler.<br>• <strong>Pr. 2.27:</strong> Frame F: Trans<sub>n</sub>(5) → Rot(o,60°) → Rot(z,60°) → Trans<sub>a</sub>(3) → Rot(x,45°). Find total T and equivalent Cartesian + RPY.",
      "questionAr": "إيجاد التحويل الكلي لعمليات مختلطة ثم تمثيله بنظام ديكارتي+Euler (مسألة 2.26) وديكارتي+RPY (مسألة 2.27).",
      "answer": "• <strong>Pr. 2.26:</strong> T = Rot(x,45°)Rot(z,60°)Trans(0,0,3)Trans(0,6,0)Rot(n,60°) → p=(−5.196, 0, 4.242); Euler (φ,θ,ψ) = <strong>(−41.33°, 87.28°, 127.8°)</strong> or <strong>(138.67°, −87.28°, −52.2°)</strong>.<br>• <strong>Pr. 2.27:</strong> T = Rot(x,45°)Rot(z,60°)Trans(5,0,0)Rot(o,60°)Trans(0,0,3) → p=(3.8, 3.59, 5.71); RPY (φ<sub>a</sub>,φ<sub>o</sub>,φ<sub>n</sub>) = <strong>(74.8°, 17.8°, 21.8°)</strong> or <strong>(254.8°, 162.2°, 201.8°)</strong>.",
      "answerAr": "نرتب التحويلات (الثابت شمال والمتحرك يمين) ونحسب المصفوفة الكلية ثم نستخرج الموقع وزوايا التوجيه من قوانين Euler و RPY.",
      "backup": false
    },
    {
      "id": "sh-2-28",
      "source": "Sheet Ch. 2 · Pr. 2.28",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "shortLabel": "Base-to-Object Chain ^R T_H + Spherical Inspection + Cartesian/Euler IK",
      "question": "Given <sup>U</sup>T<sub>obj</sub> = <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>4</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> and <sup>U</sup>T<sub>R</sub> = <table class=\"mat\"><tbody><tr><td>0</td><td>−1</td><td>0</td><td>2</td></tr><tr><td>1</td><td>0</td><td>0</td><td>−1</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>:<br>(a) Find <sup>R</sup>T<sub>H</sub> to place hand on object. (b) Can it be a 3-axis spherical robot? (c) Find Cartesian + Euler (p<sub>x</sub>,p<sub>y</sub>,p<sub>z</sub>,φ,θ,ψ).",
      "questionAr": "(أ) أوجد <sup>R</sup>T<sub>H</sub>. (ب) هل يصلح روبوت كروي 3 محاور؟ (ج) أوجد معاملات ديكارتي + Euler.",
      "answer": "<strong>(a)</strong> <sup>R</sup>T<sub>H</sub> = (<sup>U</sup>T<sub>R</sub>)<sup>−1</sup> · <sup>U</sup>T<sub>obj</sub> = <table class=\"mat\"><tbody><tr><td>0</td><td>0</td><td>−1</td><td>5</td></tr><tr><td>−1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br><strong>(b) No!</strong> In a 3-axis spherical matrix, element (3,2) must be 0, but here (3,2) = 1 ≠ 0.<br><strong>(c)</strong> p = (5, 1, 0); (φ, ψ, θ) = <strong>(180°, 90°, 90°)</strong> or <strong>(0°, 270°, 270°)</strong>.",
      "answerAr": "نحسب <sup>R</sup>T<sub>H</sub> بضرب معكوس القاعدة × الجسم. ولا يمكن للروبوت الكروي تحقيق هذا الوضع لأن العنصر (3,2) يساوي 1 وليس صفراً.",
      "backup": false
    },
    {
      "id": "sh-2-29",
      "source": "Sheet Ch. 2 · Pr. 2.29",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "D-H & FK of 3-DOF Wall-Painting R-P-P Robot (Covered in Lec 8!)",
      "question": "3-DOF wall-painting robot (base offset l₁,l₂,l₃; vertical rotary column θ₁ height l₄; horizontal offset l₅; perpendicular horizontal slide l₆). Find D-H table and <sup>U</sup>T<sub>H</sub>.",
      "questionAr": "روبوت دهان الحوائط (3-DOF) — نفس المسألة المشروحة في تسجيل المحاضرة 8! أوجد جدول D-H ومصفوفة <sup>U</sup>T<sub>H</sub>.",
      "answer": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0–1</td><td>θ₁</td><td>l₄</td><td>0</td><td>0°</td></tr><tr><td>1–2</td><td>0°</td><td>0</td><td>l₅</td><td>−90°</td></tr><tr><td>2–H</td><td>90°</td><td>l₆</td><td>0</td><td>0°</td></tr></tbody></table></div><sup>U</sup>T<sub>H</sub> = <sup>U</sup>T<sub>R</sub>·A₁A₂A₃ = <table class=\"mat\"><tbody><tr><td>0</td><td>−C₁</td><td>−S₁</td><td>−S₁l₆+C₁l₅+l₁</td></tr><tr><td>0</td><td>−S₁</td><td>C₁</td><td>C₁l₆+S₁l₅+l₂</td></tr><tr><td>−1</td><td>0</td><td>0</td><td>l₄+l₃</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
      "answerAr": "نفس المسألة التي شرحها د. طارق في المحاضرة الثامنة على السبورة!",
      "note": {
        "en": "Erratum in printed Niku solution manual (p. 32): element (2,2) accidentally dropped the minus sign (+S₁ instead of −S₁). Corrected to −S₁ above for orthogonality!",
        "ar": "تصحيح لخطأ مطبعي في ملف الشيت ص 32: العنصر (2,2) لازم يكون −S₁ مش +S₁ عشان شرط التعامد يتحقق."
      },
      "backup": false
    },
    {
      "id": "sh-2-30",
      "source": "Sheet Ch. 2 · Pr. 2.30",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "Problem / Calculation",
      "shortLabel": "Inverse Kinematics of 2-DOF Planar 2R Arm (l1=l2=1 ft)",
      "question": "Given 2-DOF planar arm (l₁=l₂=1 ft) with <sup>0</sup>T<sub>H</sub> = <table class=\"mat\"><tbody><tr><td>−0.2924</td><td>−0.9563</td><td>0</td><td>0.6978</td></tr><tr><td>0.9563</td><td>−0.2924</td><td>0</td><td>0.8172</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>, calculate θ₁ and θ₂.",
      "questionAr": "أوجد زاويتي المفصلين θ₁ و θ₂ لذراع مستوي 2R بمعلومية مصفوفة التحويل العددية.",
      "answer": "1. θ₁ + θ₂ = ATAN2(S₁₂, C₁₂) = ATAN2(0.9563, −0.2924) = <strong>107°</strong>.<br>2. θ₁ = ATAN2(p<sub>y</sub> − l₂S₁₂, p<sub>x</sub> − l₂C₁₂) = ATAN2(−0.1391, 0.9902) = <strong>−8°</strong>.<br>3. θ₂ = 107° − (−8°) = <strong>115°</strong>.",
      "answerAr": "أولاً نوجد مجموع الزاويتين θ₁+θ₂ = 107° من عنصري الدوران، ثم نوجد θ₁ = −8° من معادلتي الموقع، فتكون θ₂ = 115°.",
      "backup": false
    },
    {
      "id": "sh-2-31",
      "source": "Sheet Ch. 2 · Pr. 2.31",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "D-H Table & A-Matrices for 4-DOF SCARA Robot (d1..d5)",
      "question": "4-DOF SCARA robot (base height d₁+d₂, arms d₃ &amp; d₄, vertical quill rotating by θ₃ &amp; translating by d₅). Find D-H table, A matrices, and <sup>U</sup>T<sub>H</sub>.",
      "questionAr": "روبوت SCARA رباعي درجات الحرية (4-DOF) — أوجد جدول D-H ومصفوفات A ومعادلة <sup>U</sup>T<sub>H</sub>.",
      "answer": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0–1</td><td>θ₁</td><td>0</td><td>d₃</td><td>0°</td></tr><tr><td>1–2</td><td>θ₂</td><td>0</td><td>d₄</td><td>180°</td></tr><tr><td>2–H</td><td>θ₃</td><td>d₅</td><td>0</td><td>0°</td></tr></tbody></table></div><sup>U</sup>T<sub>H</sub> = <sup>U</sup>T<sub>0</sub> · A₁ · A₂ · A₃, where <sup>U</sup>T<sub>0</sub> = Trans(0, 0, d₁ + d₂).",
      "answerAr": "هنا وضعنا الإزاحة الرأسية d₁+d₂ في <sup>U</sup>T<sub>0</sub> فصار d=0 في أول صفين، و α=180° في الصف الثاني لانعكاس z₂ لأسفل.",
      "backup": false
    },
    {
      "id": "sh-2-32",
      "source": "Sheet Ch. 2 · Pr. 2.32",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "D-H Table & Matrices for 3-DOF Spraying Robot (R-P-R)",
      "question": "3-DOF spraying robot (base offset l₁ along x<sub>U</sub>, revolute θ₁, telescoping link l₂, wrist revolute θ₃, nozzle length l₃). Find D-H table &amp; A matrices.",
      "questionAr": "روبوت الرش ثلاثي درجات الحرية (R-P-R): أوجد جدول D-H ومصفوفات A.",
      "answer": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0–1</td><td>90° + θ₁</td><td>0</td><td>0</td><td>90°</td></tr><tr><td>1–2</td><td>0°</td><td>l₂</td><td>0</td><td>−90°</td></tr><tr><td>2–3</td><td>θ₃</td><td>0</td><td>0</td><td>90°</td></tr><tr><td>3–H</td><td>0°</td><td>l₃</td><td>0</td><td>0°</td></tr></tbody></table></div><sup>U</sup>T<sub>H</sub> = Trans(l₁, 0, 0) · A₁ · A₂ · A₃ · A₄. (Manual erratum p.35: bottom row of A₁ must be [0,0,0,1], not [0,0,1,1].)",
      "answerAr": "بسبب التوجيه الخاص للذراع التلسكوبي l₂ وفوهة الرش l₃ نستخدم 4 صفوف في الجدول، و <sup>U</sup>T<sub>0</sub> تنقلنا بمقدار l₁ على محور x.",
      "backup": false
    },
    {
      "id": "sh-2-33",
      "source": "Sheet Ch. 2 · Pr. 2.33",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "6-DOF Unimation PUMA 562 D-H Table & Numerical ^0 T_6",
      "question": "Unimation PUMA 562 (6-axis robot): base=27\", d₂=6\", a₂=15\", a₃=1\", d₄=18\"; θ = (0°, 45°, 0°, 0°, −45°, 0°). Find D-H table and <sup>0</sup>T<sub>6</sub>.",
      "questionAr": "الروبوت الصناعي الشهير PUMA 562 (ست درجات حرية): أوجد جدول D-H ومصفوفة التحويل العددية <sup>0</sup>T<sub>6</sub>.",
      "answer": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0–1</td><td>θ₁ + 90°</td><td>0</td><td>0</td><td>−90°</td></tr><tr><td>1–2</td><td>θ₂</td><td>6\"</td><td>15\"</td><td>0°</td></tr><tr><td>2–3</td><td>θ₃</td><td>0</td><td>1\"</td><td>−90°</td></tr><tr><td>3–4</td><td>θ₄</td><td>18\"</td><td>0</td><td>90°</td></tr><tr><td>4–5</td><td>θ₅</td><td>0</td><td>0</td><td>−90°</td></tr><tr><td>5–6</td><td>θ₆</td><td>0</td><td>0</td><td>0°</td></tr></tbody></table></div><sup>0</sup>T<sub>6</sub> = A₁A₂A₃A₄A₅A₆ = <table class=\"mat\"><tbody><tr><td>0</td><td>1</td><td>0</td><td>−6</td></tr><tr><td>1</td><td>0</td><td>0</td><td>−1.41</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>−24</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> (Height above table = 27 − 24 = 3 in.)",
      "answerAr": "أشهر مثال 6-DOF في كتاب سعيد نيكو! لاحظ إن ارتفاع اليد عن الطاولة = 27 − 24 = 3 بوصة.",
      "backup": false
    },
    {
      "id": "sh-2-34",
      "source": "Sheet Ch. 2 · Pr. 2.34 & 2.35",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "4-DOF Horizontal R-P-P-R (2.34) & 4-DOF Tilted-Link 4R (2.35) D-H Tables",
      "question": "Find D-H tables and <sup>U</sup>T<sub>H</sub> for:<br>• <strong>Pr. 2.34:</strong> 4-DOF R-P-P-R (base l₁,l₂,l₃; θ₁ height l₄; slide l₅ with offset l₆; slide l₇; wrist θ₄ height l₈).<br>• <strong>Pr. 2.35:</strong> 4-DOF 4R tilted-link robot (inclined by β, vertical rise l₄+l₅ ⇒ slanted length L* = (l₄+l₅)/sin β).",
      "questionAr": "جداول D-H لمسألتي الشيت 2.34 (رباعي R-P-P-R) و 2.35 (رباعي 4R بذراع مائل بزاوية β).",
      "answer": "<strong>Pr. 2.34 Table:</strong> <code>0–1:(θ₁, l₄, 0, −90°)</code> · <code>1–2:(−90°, l₅, l₆, 90°)</code> · <code>2–3:(90°, l₇, 0, 90°)</code> · <code>3–H:(θ₄, l₈, 0, 0°)</code>. <sup>U</sup>T<sub>H</sub> = Trans(l₁,l₂,l₃)·A₁A₂A₃A₄.<br><br><strong>Pr. 2.35 Table:</strong> <code>0–1:(θ₁, l₂+l₃, 0, −90°)</code> · <code>1–2:(θ₂, l₆+l₇, 0, β)</code> · <code>2–3:(θ₃, L*, 0, −β)</code> · <code>3–H:(θ₄, l₉, 0, 0°)</code> where L*=(l₄+l₅)/sin β. <sup>U</sup>T<sub>H</sub> = Trans(l₁,0,0)·A₁A₂A₃A₄.",
      "answerAr": "في 2.35 لاحظ كيف حوّلنا الارتفاع الرأسي للذراع المائل لطوله الحقيقي على محور z₂ بقسمته على <code>sin β</code>، وزوايا الالتواء هي <code>+β</code> ثم <code>−β</code>.",
      "backup": false
    },
    {
      "id": "sh-2-36",
      "source": "Sheet Ch. 2 · Pr. 2.36 & 2.39",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "4-DOF Specialty Robot D-H (2.36) + Analytical Inverse Kinematics (2.39)",
      "question": "For the 4-DOF robot of Pr. 2.36 (base offset l₁,l₂; vertical θ₁ height l₃+l₄; shoulder θ₂ offset l₅; combined telescopic slide l₆+l₇ &amp; roll θ₃ along z₂):<br>(Pr. 2.36) Fill D-H table &amp; <sup>U</sup>T<sub>H</sub>.<br>(Pr. 2.39) Derive the Inverse Kinematics equations for θ₁, θ₂, θ₃.",
      "questionAr": "(2.36) أوجد جدول D-H للروبوت الرباعي. (2.39) اشتق معادلات الكينماتيكس العكسية لـ θ₁ و θ₂ و θ₃.",
      "answer": "<strong>D-H Table (Pr. 2.36):</strong> <code>0–1:(θ₁, l₃+l₄, 0, 90°)</code> · <code>1–2:(θ₂, 0, l₅, −90°)</code> · <code>2–H:(180°+θ₃, l₆+l₇, 0, 0°)</code>. <sup>U</sup>T<sub>H</sub> = Trans(l₁,l₂,0)·A₁A₂A₃.<br><br><strong>Inverse Kinematics (Pr. 2.39):</strong> Premultiply <sup>0</sup>T<sub>H</sub> = A₁A₂A₃ by A₁<sup>−1</sup> → equate elements of <code>A₁<sup>−1</sup>·<sup>0</sup>T<sub>H</sub> = A₂A₃</code>:<br>• From (3,3) or (3,4): <strong><code>θ₁ = tan⁻¹(a<sub>y</sub>/a<sub>x</sub>) = tan⁻¹(p<sub>y</sub>/p<sub>x</sub>)</code></strong><br>• From (1,3) &amp; (2,3): <strong><code>θ₂ = ATAN2(−C₁a<sub>x</sub> − S₁a<sub>y</sub>, a<sub>z</sub>)</code></strong><br>• From (3,1) &amp; (3,2): <strong><code>θ₃ = ATAN2(S₁n<sub>x</sub> − C₁n<sub>y</sub>, S₁o<sub>x</sub> − C₁o<sub>y</sub>)</code></strong>",
      "answerAr": "في الكينماتيكس العكسية التحليلية نضرب الطرفين من اليسار في <code>A₁⁻¹</code> لعزل <code>θ₁</code> ثم نساوي العناصر المتقابلة لاستخراج <code>θ₁, θ₂, θ₃</code> بـ ATAN2.",
      "backup": false
    },
    {
      "id": "sh-2-37",
      "source": "Sheet Ch. 2 · Pr. 2.37, 2.38 & 2.40",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "Ceiling 3-DOF D-H + IK (2.37 & 2.40) + Cylindrical-Base 4-DOF D-H (2.38)",
      "question": "• <strong>Pr. 2.37 &amp; 2.40:</strong> Ceiling-mounted 3-DOF robot (hanging −(l₃+l₄), horizontal slide l₅+l₆+l₇ + roll θ₂). Find D-H table (2.37) and Inverse Kinematics (2.40).<br>• <strong>Pr. 2.38:</strong> 4-DOF cylindrical-base robot (θ₁ + vertical slide l₃, offset l₄, shoulder θ₂ with lateral −l₅, wrist θ₃ along l₆). Find D-H table.",
      "questionAr": "جداول D-H لمسألتي 2.37 و 2.38، ومعادلات الكينماتيكس العكسية لمسألة 2.40.",
      "answer": "<strong>Pr. 2.37 Table:</strong> <code>0–1:(−90°+θ₁, −l₃−l₄, 0, −90°)</code> · <code>1–H:(θ₂, l₅+l₆+l₇, 0, 0°)</code>; <sup>U</sup>T<sub>H</sub> = Trans(l₁,−l₂,0)·A₁A₂.<br><strong>Pr. 2.40 IK (from <sup>0</sup>T<sub>H</sub> = A₁A₂):</strong> <strong><code>θ₁ = ATAN2(a<sub>y</sub>, a<sub>x</sub>)</code></strong>, <strong><code>θ₂ = ATAN2(−n<sub>z</sub>, −o<sub>z</sub>)</code></strong>, and <strong><code>l₅+l₆+l₇ = p<sub>x</sub> / C₁</code></strong>.<br><br><strong>Pr. 2.38 Table:</strong> <code>0–1:(θ₁, l₃, l₄, 90°)</code> · <code>1–2:(90°+θ₂, −l₅, 0, 90°)</code> · <code>2–H:(θ₃, l₆, 0, 0°)</code>; <sup>U</sup>T<sub>H</sub> = Trans(l₁,l₂,0)·A₁A₂A₃.",
      "answerAr": "بدمج الدوران والإزاحة على نفس المحور في صف واحد (زي 2.37 و 2.38) نختصر عدد مصفوفات A وتصبح الكينماتيكس العكسية مباشرة جداً!",
      "backup": false
    },
    {
      "id": "rec-lec1-traps",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 1 Recording · Conceptual Traps",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "freq": "Doctor Emphasized",
      "shortLabel": "Welded Links, 6 DOF Proof, P/R Scope & RIA vs. JIRA",
      "question": "Answer these 4 conceptual exam traps emphasized in Lecture 1:<br>A) Two steel links are rigidly welded together at a corner. How many links and joints do they form?<br>B) Why are 6 DOF (not 3 DOF) required in 3D space? Prove with the screwdriver example.<br>C) Why does this course avoid Spherical (S) joints even though one S-joint gives 3 DOF?<br>D) Which Japanese (JIRA) classes are EXCLUDED by the American (RIA) robot definition, and why?",
      "questionAr": "أجب عن 4 أسئلة فخاخ أكد عليها الدكتور في ريكورد المحاضرة 1: (أ) لينكان ملحومان لحاماً ثابتاً يُحسبان كم لينك وكم مفصل؟ (ب) لماذا نحتاج 6 درجات حرية (بمثال المفك والمسمار)؟ (ج) لماذا نتجنب المفصل الكروي (Spherical) في المنهج؟ (د) أي فئات يابانية يستبعدها التعريف الأمريكي (RIA) ولماذا؟",
      "answer": "<strong>(A)</strong> <strong>1 link and 0 joints!</strong> A joint exists ONLY if it permits relative motion between two links.<br><strong>(B)</strong> Reaching a screw at <code>(2,3,4)</code> needs 3 DOF for <strong>position</strong>, but the screwdriver still fails to unscrew if tilted ⇒ need <strong>3 Position + 3 Orientation = 6 DOF</strong>.<br><strong>(C)</strong> Spherical joints are very complex to control; engineering principle: use simpler <strong>Prismatic (P)</strong> &amp; <strong>Rotary (R)</strong> joints whenever they accomplish the task.<br><strong>(D)</strong> <strong>Japanese Classes 1 (Manual) &amp; 2 (Fixed Sequence)</strong> are excluded because RIA requires the robot to be <em>reprogrammable / easily programmed</em> (only Classes 3–6 qualify).",
      "answerAr": "<strong>(أ)</strong> <strong>لينك واحد و0 مفصل</strong> لأن المفصل يشترط السماح بحركة نسبية.<br><strong>(ب)</strong> 3 درجات للمكان (X,Y,Z) و3 للتوجيه؛ الوصول لمكان المسمار بدون توجيه المفك يفشل في فكه.<br><strong>(ج)</strong> لصعوبة وتعقيد التحكم في المفصل الكروي؛ نعتمد على P وR الأسهل تحكماً.<br><strong>(د)</strong> يستبعد <strong>الفئة 1 (اليدوي) و2 (التسلسل الثابت)</strong> لأن التعريف الأمريكي يشترط سهولة إعادة البرمجة (يشمل 3–6 فقط).",
      "backup": false
    },
    {
      "id": "rec-lec1-config-prog",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 1 Recording · Config & Programming",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "shortLabel": "3 Configuration Rules, World Origin Myth & Lead-Through vs. Walk-Through",
      "question": "A) State the 3 rules/limitations of Robot Configuration notation (e.g. <code>R2P</code>, <code>3R</code>).<br>B) Must a robot be mounted at the World Frame origin <code>(0,0,0)</code>?<br>C) Distinguish clearly between <strong>Lead-Through</strong> and <strong>Continuous Walk-Through</strong> programming with practical examples.",
      "questionAr": "(أ) اذكر القواعد الـ 3 والقصور في تسمية الـ Configuration (مثل R2P و3R). (ب) هل يشترط تثبيت الروبوت عند نقطة أصل الـ World Frame؟ (ج) قارن بوضوح بين Lead-Through و Continuous Walk-Through مع أمثلة عملية.",
      "answer": "<strong>(A)</strong> 1) List joints strictly from the <strong>Base</strong> outward (order matters: <code>R2P ≠ 2RP</code>). 2) <strong>Exclude the Hand/End-Effector</strong>. 3) Not geometrically unique: two very different robots can both be <code>3R</code> (gives only a preliminary mental picture).<br><strong>(B)</strong> <strong>NO!</strong> It can be mounted anywhere in the hall as long as its base pose relative to World Origin is <em>known</em>.<br><strong>(C)</strong> <strong>Lead-Through (Point-to-Point):</strong> saves discrete target points only; path between points does NOT matter (e.g., unscrewing bolts at A, B, C, detouring around obstacles). <strong>Continuous Walk-Through:</strong> records the exact continuous trajectory where every intermediate point matters (e.g., spray painting, contour cutting, arc welding).",
      "answerAr": "<strong>(أ)</strong> 1) الترتيب من القاعدة (<code>R2P ≠ 2RP</code>). 2) استبعاد الـ Hand. 3) لا يحدد الشكل الهندسي بدقة (روبوتان مختلفان قد يكون كلاهما <code>3R</code>).<br><strong>(ب)</strong> <strong>لا يشترط</strong> طالما موقع القاعدة معروف بالنسبة لنقطة الأصل.<br><strong>(ج)</strong> <strong>Lead-Through:</strong> نقاط منفصلة ولا يهم المسار البيني (فك مسامير). <strong>Continuous Walk-Through:</strong> المسار البيني بالكامل حاسم (القص، اللحام، الرش).",
      "backup": false
    },
    {
      "id": "rec-lec2-specs",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 2 Recording · Specs & Calibration",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "freq": "Doctor Emphasized",
      "shortLabel": "Payload Trap, Workspace Parameters & Accuracy Calibration Rule",
      "question": "A) Why is defining <strong>Payload</strong> solely as “the maximum weight a robot can lift” marked WRONG?<br>B) What exact physical parameter determines <strong>Workspace Shape</strong> vs. <strong>Workspace Dimensions (Reach)</strong>?<br>C) A robot commanded to <code>4, 5, 6 cm</code> consistently reaches <code>3, 4, 5 cm</code>. Classify its Accuracy &amp; Repeatability and explain how to fix it (and when a robot CANNOT be fixed).",
      "questionAr": "(أ) لماذا يُحسب تعريف الـ Payload بأنه «أكبر وزن يحمله الروبوت» فقط خطأ؟ (ب) ما المعامل الدقيق الذي يحدد شكل الـ Workspace مقابل أبعاده؟ (ج) روبوت يُطلب منه 4 و5 و6 سم فيصل دائماً لـ 3 و4 و5 سم — صنّف دقته وتكراريته وكيف تعالجه؟ ومتى لا يمكن علاجه؟",
      "answer": "<strong>(A)</strong> Must include the condition: <strong>“…while still remaining able to perform its intended tasks”</strong> (without stalling joints or losing normal performance — weightlifter analogy).<br><strong>(B)</strong> <strong>Workspace Shape</strong> = <strong>Joint TYPES</strong> (prismatic → lines, rotary → arcs/circles). <strong>Workspace Dimensions / Reach</strong> = <strong>Link LENGTHS</strong>. Remember both outer and inner boundaries (dead zone) and the physical ground limit!<br><strong>(C)</strong> <strong>Low Accuracy, HIGH Repeatability</strong> (constant systematic error = <code>−1 cm</code>). <strong>Fixable</strong> via software offset: to reach <code>7 cm</code>, command <code>8 cm</code>! If Repeatability is <strong>LOW</strong> (random scatter), the error CANNOT be compensated and the robot is unusable.",
      "answerAr": "<strong>(أ)</strong> لازم تضيف الشرط: <strong>«مع بقائه قادراً على تنفيذ المهام المطلوبة منه»</strong>.<br><strong>(ب)</strong> <strong>الشكل</strong> = <strong>أنواع المفاصل (Joint Types)</strong>؛ <strong>الأبعاد والـ Reach</strong> = <strong>أطوال اللينكات (Link Lengths)</strong> (ومع مراعاة الـ Dead Zone وحدود الأرض).<br><strong>(ج)</strong> دقة منخفضة لكن <strong>Repeatability عالية</strong> (خطأ ثابت <code>−1 cm</code>) ← يُعالج بإضافة Offset (+1 سم). أما لو الـ Repeatability منخفضة (خطأ عشوائي) فلا يمكن علاجه.",
      "backup": false
    },
    {
      "id": "rec-lec2-frame-constraints",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 2 Recording · Slide Fix & 6 Constraints",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Problem / Calculation",
      "marks": "High-Yield",
      "freq": "Slide Errata Fix",
      "shortLabel": "±0.707 Slide Correction, Board Frame Matrix & 6 Constraints",
      "question": "A) Vector <strong>P</strong> has length <code>|P| = 5</code> along unit vector <code>q = [0.5, 0.5, q<sub>z</sub>, 0]<sup>T</sup></code>. Find <strong>ALL</strong> valid solutions for <strong>P</strong> (including scale factor <code>w</code>).<br>B) Construct the 4×4 Frame Matrix <code>F</code> with origin <code>p = (3, 5, 7)</code>, <code>n ∥ +X</code>, and <code>o</code> at <code>45°</code> from <code>+Y</code> toward <code>+Z</code>.<br>C) How many unknowns can be solved at most in a 4×4 orientation block, and when must a mathematical solution branch be rejected?",
      "questionAr": "(أ) متجه P طوله 5 في اتجاه متجه الوحدة <code>q=[0.5, 0.5, qz, 0]ᵀ</code> — أوجد كل الحلول الصحيحة لـ P. (ب) كوّن مصفوفة Frame 4×4 أصلها (3,5,7) وn∥+X وo يميل 45° مع +Y نحو +Z. (ج) ما أقصى عدد مجاهيل يمكن حله في مصفوفة التوجيه ومتى نرفض أحد الحلول؟",
      "answer": "<strong>(A)</strong> <code>0.5² + 0.5² + q<sub>z</sub>² = 1 ⇒ q<sub>z</sub>² = 0.5 ⇒ q<sub>z</sub> = <strong>±0.707</strong></code> (Doctor explicitly corrected the slide for dropping the minus sign!). Multiply by 5 and set <strong><code>w = 1</code></strong> (true vector, NOT 5 or 0):<br><code>P = [2.5, 2.5, <strong>±3.535</strong>, 1]<sup>T</sup></code>.<br><strong>(B)</strong> Using RHR <code>a = n × o</code> rotates 90° from <code>o</code> into the <code>(−Y, +Z)</code> quadrant ⇒ <code>a<sub>y</sub> = <strong>−0.707</strong>, a<sub>z</sub> = +0.707</code>:<div class=\"formula-box\"><div class=\"math-line\">F = <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>3</td></tr><tr><td>0</td><td>0.707</td><td>−0.707</td><td>5</td></tr><tr><td>0</td><td>0.707</td><td>0.707</td><td>7</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table></div></div><strong>(C)</strong> At most <strong>6 unknowns</strong> (3 unit-length + 3 orthogonality nonlinear equations; <code>&gt;6</code> unsolvable). Keep ALL real non-contradictory solutions; <strong>REJECT</strong> any branch yielding complex/imaginary numbers (e.g. <code>n<sub>x</sub>² = −1</code>).",
      "answerAr": "<strong>(أ)</strong> <code>q<sub>z</sub> = ±0.707</code> (الدكتور صحح السلايد وأكد أخذ الإشارتين معاً!) ثم نضرب في 5 ونضع <strong><code>w = 1</code></strong>: <code>P = [2.5, 2.5, ±3.535, 1]ᵀ</code>.<br><strong>(ب)</strong> بقاعدة اليد اليمنى <code>a = n × o</code> يتجه لربع <code>(−Y, +Z)</code> فتكون <code>a<sub>y</sub> = −0.707</code>.<br><strong>(ج)</strong> حد أقصى <strong>6 مجاهيل</strong> (من 6 معادلات غير خطية)، وتُرفض أي جذور مركبة (Complex).",
      "backup": false
    },
    {
      "id": "rec-lec3-hw-ws",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 3 Recording · 3 HW Workspace Solutions",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Workspace & Config",
      "marks": "High-Yield",
      "shortLabel": "3 Ch. 1 HW Workspaces (R-P-R, R-R-R & 2D R-P-P CD-Disc Trap)",
      "question": "Determine the exact workspace shape and key dimensions for the 3 Chapter 1 Homework robots solved on the board at the end of Lecture 3:<br>1) <strong>R–P–R:</strong> Base rotary + vertical prismatic (stroke <code>L<sub>2</sub></code>) + top pitch rotary arm (length <code>L<sub>1</sub></code>).<br>2) <strong>R–R–R:</strong> Base rotary + shoulder rotary (<code>L<sub>1</sub></code>) + elbow rotary (<code>L<sub>2</sub></code>).<br>3) <strong>R–P–P (Planar):</strong> Base rotary + two perpendicular horizontal prismatics (<code>L<sub>1</sub>, L<sub>2</sub></code>), no vertical joint.",
      "questionAr": "حدد شكل وأبعاد الـ Workspace لمسائل الواجب الثلاث التي حلها الدكتور في نهاية المحاضرة 3: (1) R–P–R، (2) R–R–R، (3) R–P–P مستوي بدون مفصل رأسي.",
      "answer": "1. <strong>R–P–R:</strong> <strong>Solid Cylinder</strong> (radius <code>L<sub>1</sub></code>, height <code>L<sub>2</sub></code>) topped by a <strong>Hemisphere</strong> (radius <code>L<sub>1</sub></code>), minus the central hollow volume of the robot body.<br>2. <strong>R–R–R:</strong> <strong>Solid Hemisphere</strong> of outer radius <code>L<sub>1</sub> + L<sub>2</sub></code> (ground blocks lower half), minus the central dead zone.<br>3. <strong>R–P–P Planar:</strong> <strong>2D Annulus / CD-disc («سي دي»)</strong> — NOT 3D! Outer radius = <strong><code>√(L<sub>1</sub>² + L<sub>2</sub>²)</code></strong> (right triangle from perpendicular prismatics — <strong>NOT <code>L<sub>1</sub> + L<sub>2</sub></code>!</strong>), minus inner dead circle.",
      "answerAr": "1. <strong>R–P–R:</strong> أسطوانة مصمتة (نصف قطر <code>L<sub>1</sub></code> وارتفاع <code>L<sub>2</sub></code>) تعلوها نصف كرة (نصف قطر <code>L<sub>1</sub></code>) مطروحاً منها الفراغ المركزي لجسم الروبوت.<br>2. <strong>R–R–R:</strong> نصف كرة مصمتة نصف قطرها <code>L<sub>1</sub> + L<sub>2</sub></code> (الأرض تمنع النصف السفلي) مطروحاً منها المنطقة الميتة المركزية.<br>3. <strong>R–P–P المستوي:</strong> <strong>حلقة ثنائية الأبعاد (شكل CD)</strong> وليست 3D! نصف قطرها الخارجي <strong><code>√(L<sub>1</sub>² + L<sub>2</sub>²)</code></strong> (وليس <code>L<sub>1</sub>+L<sub>2</sub></code>!).",
      "backup": false
    },
    {
      "id": "rec-lec3-mixed-6",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 3 Recording · 6-Step Mixed Chain",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "marks": "High-Yield",
      "freq": "Doctor's Exact Exam Format",
      "shortLabel": "6 Mixed Transforms: Frame Q vs. Point p (No Manual Multiply)",
      "question": "A point <code>p</code> is attached to frame <code>Q</code>. Apply in order:<br>1) <code>Rot(n, α)</code> &nbsp; 2) <code>Rot(a, β)</code> &nbsp; 3) <code>Trans<sub>xyz</sub>(d<sub>x</sub>,d<sub>y</sub>,d<sub>z</sub>)</code> &nbsp; 4) <code>Rot(o, γ)</code> &nbsp; 5) <code>Rot(a, ε)</code> &nbsp; 6) <code>Trans<sub>xyz</sub>(a,b,c)</code>.<br>A) Classify each <code>T<sub>1</sub>…T<sub>6</sub></code> as <code>Pre</code> or <code>Post</code>.<br>B) Write the exact symbolic equation for <code>Q<sub>new</sub></code>.<br>C) Write the exact symbolic equation for <code>p<sub>new</sub></code> (explaining why <code>p<sub>old</sub></code> CANNOT be placed in the middle!).",
      "questionAr": "نقطة p مرتبطة بالـ Frame Q تعرضت للتحويلات الـ 6 بالترتيب المذكور. (أ) صنّف كل تحويل Pre أم Post. (ب) اكتب معادلة Q_new. (ج) اكتب معادلة p_new مع توضيح لماذا لا يجوز وضع p_old في المنتصف.",
      "answer": "<strong>(A)</strong> <code>T<sub>1</sub></code>=Post, <code>T<sub>2</sub></code>=Post, <code>T<sub>3</sub></code>=<strong>Pre</strong>, <code>T<sub>4</sub></code>=Post, <code>T<sub>5</sub></code>=Post, <code>T<sub>6</sub></code>=<strong>Pre</strong>. (Remember: use <code>4×4</code> matrices, and ONLY <code>Rot(o)/Rot(y)</code> flips <code>±sin</code> signs!)<br><strong>(B) Frame <code>Q</code> (<code>Q<sub>old</sub></code> in middle):</strong><br><code><strong>Q<sub>new</sub> = T<sub>6</sub> · T<sub>3</sub> · Q<sub>old</sub> · T<sub>1</sub> · T<sub>2</sub> · T<sub>4</sub> · T<sub>5</sub></strong></code><br><strong>(C) Point <code>p</code> (<code>T<sub>1</sub></code> in middle, then multiply <code>p<sub>old</sub></code> on the right):</strong><br><code>T<sub>total</sub> = T<sub>6</sub> · T<sub>3</sub> · T<sub>1</sub> · T<sub>2</sub> · T<sub>4</sub> · T<sub>5</sub></code> ⇒ <code><strong>p<sub>new</sub> = T<sub>total</sub> · p<sub>old</sub></strong></code>.<br><strong>Why?</strong> <code>p<sub>old</sub></code> is <code>4×1</code>, so <code>(4×1)·(4×4)</code> is dimensionally illegal! And per Dr. Tarek's exam policy: <strong>STOP here — do NOT multiply all 6 matrices by hand!</strong>",
      "answerAr": "<strong>(أ)</strong> الثابت (Pre): <code>T<sub>3</sub>, T<sub>6</sub></code>؛ المتحرك (Post): <code>T<sub>1</sub>, T<sub>2</sub>, T<sub>4</sub>, T<sub>5</sub></code>.<br><strong>(ب)</strong> للـ Frame نضع <code>Q<sub>old</sub></code> في المنتصف: <code>Q<sub>new</sub> = T<sub>6</sub> T<sub>3</sub> Q<sub>old</sub> T<sub>1</sub> T<sub>2</sub> T<sub>4</sub> T<sub>5</sub></code>.<br><strong>(ج)</strong> للنقطة ممنوع وضع <code>p<sub>old</sub></code> في المنتصف (لأن <code>4×1 · 4×4</code> مستحيل)؛ نضع <code>T<sub>1</sub></code> في المنتصف لبناء <code>T<sub>total</sub></code> ثم <code>p<sub>new</sub> = T<sub>total</sub> · p<sub>old</sub></code>، ونقف هنا بدون ضرب يدوي!",
      "backup": false
    },
    {
      "id": "rec-lec4-realign",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 4 Recording · Orientation Trap",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "freq": "Doctor Emphasized",
      "shortLabel": "Resetting Cylindrical/Spherical Hand Orientation (Local vs. Fixed Trap)",
      "question": "After moving a Cylindrical robot <code>T<sub>cyl</sub>(r, α, l)</code> or Spherical robot <code>T<sub>sph</sub>(r, β, γ)</code> to a target point, its hand axes are no longer parallel to fixed <code>X, Y, Z</code>.<br>A) How do you reset the hand's 3×3 orientation back to Identity <code>I</code> <strong>without changing its target position</strong>?<br>B) Why does rotating by <code>−α</code> around fixed <code>Z</code> FAIL?",
      "questionAr": "بعد وصول الروبوت الأسطواني أو الكروي للهدف، كيف نُعيد توجيه اليد لتوازي المحاور الثابتة (مصفوفة الوحدة I) مع بقائها في نفس المكان؟ ولماذا يفشل الدوران بزاوية −α حول محور Z الثابت؟",
      "answer": "<strong>(A)</strong> <strong>Post-multiply</strong> rotations around the <strong>moving/local hand axes</strong>:<br>• Cylindrical: <code>T<sub>cyl</sub> · Rot(a, −α)</code><br>• Spherical: <code>T<sub>sph</sub> · Rot(o, −β) · Rot(a, −γ)</code><br>Local rotations spin the hand <strong>in place</strong>, restoring orientation to <code>I</code> while keeping the 4th (position) column completely unchanged!<br><strong>(B)</strong> Rotating about <strong>fixed <code>Z</code></strong> (pre-multiply) orbits the entire arm back around the World origin, swinging the hand completely <strong>away from the target point</strong>!",
      "answerAr": "<strong>(أ)</strong> نضرب من اليمين (Post) بدورانات حول <strong>المحاور المتحركة</strong>: للأسطواني <code>Rot(a, −α)</code>، وللكروي <code>Rot(o, −β)·Rot(a, −γ)</code>؛ فتدور اليد في مكانها لتعود لمصفوفة الوحدة <code>I</code> مع ثبات موقعها.<br><strong>(ب)</strong> الدوران حول محور <code>Z</code> الثابت يُدير الذراع حول نقطة الأصل فيُبعد اليد عن نقطة الهدف!",
      "backup": false
    },
    {
      "id": "rec-lec4-cyl-neg",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 4 Recording · Cylindrical IK Trap",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "marks": "High-Yield",
      "shortLabel": "Cylindrical IK with Negative Coordinate (3, −4, 7) + ASTC Rule",
      "question": "For a Cylindrical robot <code>T<sub>cyl</sub>(r, α, l)</code>, find all joint parameters to reach target <strong><code>(3, −4, 7)</code></strong>. Explain why <code>r</code> must be positive and how the ASTC rule selects the exact quadrant of <code>α</code>.",
      "questionAr": "لروبوت أسطواني مطلوب الوصول للنقطة (3, −4, 7). احسب معاملات المفاصل (r, α, l) ووضح لماذا r موجبة دائماً وكيف تحدد قاعدة ASTC الربع الصحيح للزاوية α.",
      "answer": "Position equations from 4th column of <code>T<sub>cyl</sub></code>: <code>r cos α = 3</code>, <code>r sin α = −4</code>, <code>l = 7</code>.<br>1. <strong>Why <code>r &gt; 0</code>:</strong> Prismatic arm extends positively only (opposite side reached via 180° base rotation).<br>2. <code>tan α = −4/3 &lt; 0 ⇒ α ∈ {Q2, Q4}</code>.<br>3. Since <code>r &gt; 0</code> and <code>r sin α = −4 &lt; 0 ⇒ sin α &lt; 0 ⇒ α ∈ {Q3, Q4}</code> (and <code>cos α &gt; 0 ⇒ {Q1, Q4}</code>).<br>4. Intersection ⇒ <strong><code>α ∈ Q4</code></strong>: <strong><code>α = −53.13° (or 306.87°)</code></strong>, <strong><code>r = √(3² + (−4)²) = 5</code></strong>, <strong><code>l = 7</code></strong>.",
      "answerAr": "المعادلات: <code>r cos α = 3</code>، <code>r sin α = −4</code>، <code>l = 7</code>. بما أن <code>r &gt; 0</code> دائماً: <code>tan α &lt; 0</code> (الربع 2 أو 4) و<code>sin α &lt; 0</code> (الربع 3 أو 4) ← التقاطع هو <strong>الربع الرابع (Q4)</strong>: <code>α = −53.13°</code> (أو <code>306.87°</code>)، <code>r = 5</code>، <code>l = 7</code>.",
      "backup": false
    },
    {
      "id": "rec-lec4-sph-2branch",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 4 Recording · Spherical 2-Branch IK",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "marks": "High-Yield",
      "freq": "Exam Classic (See Final 2026 Q4)",
      "shortLabel": "Spherical IK to (3, 4, 7) — Complete 2-Branch Solution",
      "question": "Given the Spherical robot matrix <code>T<sub>sph</sub>(r, β, γ)</code> (GIVEN in exams), solve for <strong>ALL valid joint parameter sets <code>(r, β, γ)</code></strong> to reach target <strong><code>(3, 4, 7)</code></strong>. State the 3 conditions under which a branch is rejected.",
      "questionAr": "بمعلومية مصفوفة الروبوت الكروي المعطاة (Given)، أوجد جميع الحلول الممكنة (الفرعين) للوصول للنقطة (3, 4, 7)، واذكر الشروط الـ 3 التي يُرفض عندها أي فرع.",
      "answer": "Equations: <code>r sinβ cosγ = 3</code>, <code>r sinβ sinγ = 4</code>, <code>r cosβ = 7</code>.<br>• Divide Eq.2/Eq.1: <code>tan γ = 4/3 &gt; 0 ⇒ γ ∈ Q1 (53.13°)</code> OR <code>γ ∈ Q3 (233.13°)</code>. We MUST solve BOTH branches!<br>• <strong>Branch 1 (<code>γ = 53.13°</code>, Q1):</strong> <code>sinγ = +0.8 ⇒ r sinβ = 4/0.8 = +5 &gt; 0</code>. With <code>r &gt; 0</code>: <code>sinβ &gt; 0</code> (Q1,Q2) ∩ <code>cosβ &gt; 0</code> (Q1,Q4) ⇒ <code>β ∈ Q1</code>: <code>tanβ = 5/7 ⇒ β = <strong>35.54°</strong></code>, <code>r = √(3²+4²+7²) = √74 ≈ <strong>8.602</strong></code>.<br>• <strong>Branch 2 (<code>γ = 233.13°</code>, Q3):</strong> <code>sinγ = −0.8 ⇒ r sinβ = 4/(−0.8) = −5 &lt; 0</code>. With <code>r &gt; 0</code>: <code>sinβ &lt; 0</code> (Q3,Q4) ∩ <code>cosβ &gt; 0</code> (Q1,Q4) ⇒ <code>β ∈ Q4</code>: <code>β = <strong>−35.54° (324.46°)</strong></code>, <code>r = <strong>8.602</strong></code>.<br>• <strong>Both branches are valid!</strong> Reject a branch ONLY if it yields: (1) <code>r &lt; 0</code>, (2) complex/imaginary <code>r</code>, or (3) algebraic contradiction (e.g. <code>1 = 2</code>).",
      "answerAr": "بقسمة المعادلة 2 على 1: <code>tan γ = 4/3</code> ← فرعان! <strong>الفرع الأول (Q1):</strong> <code>γ=53.13°, β=35.54°, r=8.602</code>. <strong>الفرع الثاني (Q3):</strong> <code>γ=233.13°, β=−35.54° (324.46°), r=8.602</code>. كلا الفرعين مقبولان، ولا يُرفض فرع إلا إذا أعطى <code>r&lt;0</code> أو جذراً تخيلياً أو تناقضاً رياضياً.",
      "backup": false
    },
    {
      "id": "rec-lec4-rpy-euler",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 4 Recording · RPY, Euler & Cartesian",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "shortLabel": "RPY vs. Euler Order, Zero 4th Column & Non-Origin Cartesian Start",
      "question": "A) Compare the axis sequence &amp; multiplication order of <strong>RPY</strong> vs. <strong>Euler</strong> angles.<br>B) Why is the 4th column of <code>T<sub>RPY</sub></code> always <code>[0, 0, 0, 1]<sup>T</sup></code>?<br>C) How do you combine a Spherical arm with an RPY wrist?<br>D) A Cartesian robot starts at <code>(2, 3, 4)</code> and must move to <code>(5, 6, 7)</code>. What are the required joint displacements?",
      "questionAr": "(أ) قارن بين ترتيب محاور RPY و Euler ونوع الضرب. (ب) لماذا العمود الرابع في RPY دائماً [0,0,0,1]ᵀ؟ (ج) كيف ندمج ذراعاً كروياً مع معصم RPY؟ (د) روبوت ديكارتي يبدأ عند (2,3,4) ويُطلب منه (5,6,7) — ما الإزاحات المطلوبة؟",
      "answer": "<strong>(A)</strong> Both are <strong>moving-frame post-multiplied</strong>: <strong>RPY</strong> = reverse order <strong><code>a → o → n</code></strong> (<code>Rot(a,φ<sub>a</sub>)·Rot(o,φ<sub>o</sub>)·Rot(n,φ<sub>n</sub>)</code>); <strong>Euler</strong> = <strong><code>a → o → a</code></strong>. (Both matrices are GIVEN in exams; 3 arms × 2 wrists = <strong>6</strong> classic configurations).<br><strong>(B)</strong> All 3 rotations occur around the hand's local moving axes, spinning the hand <strong>in place</strong> with zero origin translation.<br><strong>(C)</strong> Post-multiply: <strong><code>T<sub>total</sub> = T<sub>sph</sub> · T<sub>RPY</sub></code></strong>.<br><strong>(D)</strong> Displacement = target − current = <strong><code>(5−2, 6−3, 7−4) = (3, 3, 3)</code></strong>.",
      "answerAr": "<strong>(أ)</strong> كلاهما ضرب Post حول المحاور المتحركة: <strong>RPY</strong> بترتيب معكوس <code>a→o→n</code> و<strong>Euler</strong> بترتيب <code>a→o→a</code> (وكلاهما معطى Given في الامتحان).<br><strong>(ب)</strong> لأن الدورانات حول المحاور المحلية تدور اليد في مكانها بدون إزاحة.<br><strong>(ج)</strong> <code>T<sub>total</sub> = T<sub>sph</sub> · T<sub>RPY</sub></code>.<br><strong>(د)</strong> الإزاحة = الهدف − البداية = <code>(3, 3, 3)</code>.",
      "backup": false
    },
    {
      "id": "sens-q1-optical-sw",
      "isComprehensiveBank": true,
      "source": "📡 Sensors Bank · Lec 5 Recording",
      "examGroup": "📡 Sensors Comprehensive Bank (Ch. 9)",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "freq": "Doctor Quizzed in Class",
      "shortLabel": "Optical Proximity Failure Modes + Switch Types (NO/NC & Limit Switch)",
      "question": "A) Explain the exact failure condition for (1) <strong>Through-Beam</strong> and (2) <strong>Retro-Reflective</strong> optical proximity sensors.<br>B) Compare <strong>SPST vs. SPDT</strong>, <strong>Latching vs. Push-Button (NO/NC)</strong>, and explain the role of a <strong>Limit Switch</strong> in robotics.",
      "questionAr": "(أ) اشرح حالة فشل كل من حساس Through-Beam وحساس Retro-Reflective الضوئيين. (ب) قارن بين SPST وSPDT، والمفتاح الثابت مقابل الـ Push-Button (NO/NC)، ودور الـ Limit Switch في الروبوتات.",
      "answer": "<strong>(A)</strong> 1) <strong>Through-Beam</strong> (TX opposite RX) <strong>fails on transparent objects</strong> because light passes straight through to the receiver. 2) <strong>Retro-Reflective</strong> (TX+RX same side + opposite reflector) <strong>fails on reflective objects</strong> because the object bounces light back just like the reflector!<br><strong>(B)</strong> • <strong>SPST:</strong> 1 pole, 1 path; <strong>SPDT:</strong> 1 pole switching between 2 paths.<br>• <strong>Latching switch</strong> (wall switch) holds its state after release; <strong>Push-button</strong> is momentary (<strong>NO</strong> closes only while pressed; <strong>NC</strong> opens only while pressed).<br>• <strong>Limit Switch:</strong> contact switch mounted at <strong>workspace boundaries</strong> — hit physically by the robot arm to stop over-travel.",
      "answerAr": "<strong>(أ)</strong> 1) <strong>Through-Beam</strong> يفشل مع الأجسام <strong>الشفافة</strong> لأن الضوء يمر خلالها. 2) <strong>Retro-Reflective</strong> يفشل مع الأجسام <strong>العاكسة</strong> لأنها تعكس الضوء كأنها العاكس.<br><strong>(ب)</strong> SPST مسار واحد مقابل SPDT مسارين؛ المفتاح الثابت يحتفظ بوضعه أما Push-Button فيعود لوضعه (NO/NC)؛ والـ Limit Switch يُثبت عند حدود الـ Workspace لمنع التجاوز.",
      "backup": false
    },
    {
      "id": "sens-q2-pot-lvdt",
      "isComprehensiveBank": true,
      "source": "📡 Sensors Bank · Lec 5 Recording",
      "examGroup": "📡 Sensors Comprehensive Bank (Ch. 9)",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "freq": "Top Lec 5 Topic",
      "shortLabel": "Potentiometer Chain, LVDT Breakdown & 'Not Proximity' Trap",
      "question": "A) Trace the 4-stage transduction chain of a rotary <strong>Potentiometer</strong>.<br>B) Break down every word of <strong>LVDT</strong>, explain its 3 core states (Null, +, −), and explain how its raw AC output is converted to DC.<br>C) <strong>Trap Question:</strong> Is the LVDT classified as a Proximity Sensor? Why or why not?",
      "questionAr": "(أ) تتبع سلسلة التحويل في الـ Potentiometer. (ب) فسّر كل كلمة في اسم LVDT وحالاته الثلاث وكيف نحول خرجه إلى DC. (ج) سؤال فخ: هل الـ LVDT يُعد Proximity Sensor؟ ولماذا؟",
      "answer": "<strong>(A)</strong> <code>Angle (θ) → Wiper displacement → Resistance change (R ∝ L) → Voltage (V)</code> (controllers easily measure voltage).<br><strong>(B)</strong> <strong>Linear</strong> (prismatic motion) · <strong>Variable Differential</strong> (2 opposing secondaries output <code>V<sub>S1</sub> − V<sub>S2</sub></code>) · <strong>Transformer</strong> (AC-excited primary + ferromagnetic core).<br>• Centered = <strong>Null (0 V)</strong>; shifted one way = <strong>+V</strong>; opposite way = <strong>−V</strong> (magnitude = distance, sign/180° phase = direction).<br>• Raw AC sine output is passed through a <strong>bridge rectifier + low-pass filter</strong> to yield smooth proportional DC.<br><strong>(C)</strong> <strong>NO! («لأ طبعاً، ده اتربط!»):</strong> Proximity strictly means <strong>non-contact</strong> sensing, whereas an LVDT's core rod MUST be mechanically coupled to the moving prismatic joint.",
      "answerAr": "<strong>(أ)</strong> زاوية ← حركة مؤشر ← تغير مقاومة ← تغير جهد.<br><strong>(ب)</strong> Linear (خطي) · Differential (فرق ملفين ثانويين متعاكسين) · Transformer (محول AC وقلب حديدي). المنتصف = <code>0 V</code>، والانحراف يعطي المقدار والاتجاه (<code>+/−</code>)، ويُحوّل لـ DC عبر قنطرة توحيد وفلتر.<br><strong>(ج)</strong> <strong>لا طبعاً!</strong> حساس التقارب يعمل بدون تلامس، أما الـ LVDT فيُربط ميكانيكياً بالمفصل.",
      "backup": false
    },
    {
      "id": "sens-q3-encoders",
      "isComprehensiveBank": true,
      "source": "📡 Sensors Bank · Ch. 9 Encoders",
      "examGroup": "📡 Sensors Comprehensive Bank (Ch. 9)",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Problem / Calculation",
      "marks": "High-Yield",
      "shortLabel": "Absolute (Gray Code) vs. Incremental (Quadrature) Encoders",
      "question": "A) Compare <strong>Absolute</strong> vs. <strong>Incremental Optical Encoders</strong> across: power-loss behavior, direction sensing, wiring complexity, and Gray code advantage.<br>B) An incremental encoder has <code>250 slots</code> per revolution with 2 quadrature channels (A &amp; B, 90° out of phase). Calculate its angular resolution in <strong>1X, 2X, and 4X</strong> decoding modes.<br>C) What angular resolution does a 10-bit Absolute encoder provide?",
      "questionAr": "(أ) قارن بين Absolute و Incremental Encoder (انقطاع الكهرباء، الاتجاه، التعقيد، كود Gray). (ب) إنكودر تزايدي به 250 فتحة بقناتين A وB — احسب الدقة في أوضاع 1X و2X و4X. (ج) ما دقة إنكودر مطلق 10-bit؟",
      "answer": "<strong>(A)</strong> <strong>Absolute:</strong> unique binary/Gray word per angle → remembers exact position after power loss (no homing!), Gray code limits boundary error to 1 bit, more tracks/wires. <strong>Incremental:</strong> 2 channels A &amp; B (90° apart) detect direction (A leads B = CW, B leads A = CCW) + Index Z (1 pulse/rev); immune to jitter error; simpler/cheaper, but <strong>requires homing</strong> after power loss.<br><strong>(B)</strong> 1X: <code>360° / 250 = <strong>1.44°</strong></code> · 2X: <code>360° / 500 = <strong>0.72°</strong></code> · 4X (all rising+falling edges): <code>360° / 1000 = <strong>0.36°</strong></code>.<br><strong>(C)</strong> <code>360° / 2<sup>10</sup> = 360° / 1024 ≈ <strong>0.3516°</strong></code>.",
      "answerAr": "<strong>(أ)</strong> المطلق يحفظ الزاوية بعد انقطاع الكهرباء وكود Gray يمنع أخطاء الانتقال لكنه أعقد؛ التزايدي أبسط ويكشف الاتجاه بفرق طور 90° بين A وB ويحتاج Homing بعد قطع الكهرباء.<br><strong>(ب)</strong> 1X: <code>1.44°</code> · 2X: <code>0.72°</code> · 4X: <code>0.36°</code>.<br><strong>(ج)</strong> <code>360° / 1024 ≈ 0.352°</code>.",
      "backup": false
    },
    {
      "id": "sens-q4-straingage",
      "isComprehensiveBank": true,
      "source": "📡 Sensors Bank · Lec 6 Recording",
      "examGroup": "📡 Sensors Comprehensive Bank (Ch. 9)",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "freq": "Doctor's Master Recap",
      "shortLabel": "Strain Gage Principle, Zigzag Amplification & Active vs. Passive Error",
      "question": "A) Explain the full force-to-voltage transduction chain using a foil <strong>Strain Gage</strong> (include the wire resistance law).<br>B) Why is the foil shaped in a <strong>zigzag grid</strong>, and how many bridge arms does one zigzag gage occupy?<br>C) What happens if a technician accidentally bonds the strain gage <strong>90° perpendicular</strong> to the link's elongation direction?",
      "questionAr": "(أ) اشرح سلسلة تحويل القوة إلى جهد في مقياس الانفعال (Strain Gage). (ب) لماذا يُصنع على شكل Zigzag، وكم فرعاً يشغل في قنطرة ويتستون؟ (ج) ماذا يحدث لو تم لصقه عمودياً بزاوية 90° على اتجاه الاستطالة؟",
      "answer": "<strong>(A)</strong> <code>Force/Payload → tiny elastic elongation (ΔL) → resistance change (ΔR via <strong>R = ρ L/A</strong>) → Wheatstone bridge imbalance → measurable voltage (ΔV)</code> (used to protect robot links or steam boilers from overload/fracture).<br><strong>(B)</strong> Because <code>ΔL</code> is micrometer-scale, folding into <code>N</code> zigzag lines multiplies effective length change by <code>N×</code> (e.g., 10 lines = 10× amplification). The entire zigzag foil acts as <strong>ONE single resistor (1 arm)</strong> of the Wheatstone bridge.<br><strong>(C)</strong> It aligns with the <strong>Passive direction</strong> (merely widens spacing between lines without stretching wire length) ⇒ <strong>ZERO resistance change / completely blind to the strain!</strong>",
      "answerAr": "<strong>(أ)</strong> قوة ← استطالة ميكرومترية ← تغير مقاومة (<code>R = ρL/A</code>) ← اختلال قنطرة ويتستون ← جهد مقاس.<br><strong>(ب)</strong> لتكبير الاستطالة <code>N</code> ضعف (10 خطوط = 10×)، والـ Zigzag كله يمثل <strong>مقاومة واحدة (فرع واحد)</strong> في القنطرة.<br><strong>(ج)</strong> يصبح في الاتجاه غير الفعال (Passive) فيعطي <strong>تغيراً صفرياً</strong> ولا يقيس الاستطالة.",
      "backup": false
    },
    {
      "id": "sens-q5-wheatstone-3wire",
      "isComprehensiveBank": true,
      "source": "📡 Sensors Bank · Lec 6 Recording",
      "examGroup": "📡 Sensors Comprehensive Bank (Ch. 9)",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "freq": "Doctor's Master Recap",
      "shortLabel": "Wheatstone Balance, Variable Resistor R₄ & 3-Wire Lead Compensation",
      "question": "A) Write the <strong>Wheatstone Bridge</strong> balance condition and explain the exact purpose of the <strong>variable resistor (R<sub>4</sub>)</strong>.<br>B) Explain <strong>Thermal Error Problem #1</strong> (remote lead wires in a 2-wire setup) and how the <strong>3-wire connection</strong> completely solves it.",
      "questionAr": "(أ) اكتب شرط اتزان قنطرة ويتستون ووضح وظيفة المقاومة المتغيرة R4. (ب) اشرح مشكلة الخطأ الحراري في الأسلاك الطويلة (سلكين) وكيف تحلها توصيلة الـ 3 أسلاك.",
      "answer": "<strong>(A)</strong> Balance condition: <strong><code>R<sub>1</sub> / R<sub>2</sub> = R<sub>3</sub> / R<sub>4</sub></code></strong> (equivalently <code>R<sub>1</sub>/R<sub>4</sub> = R<sub>2</sub>/R<sub>3</sub></code>) ⇒ <strong><code>V<sub>AB</sub> = 0</code></strong>. The variable resistor <code>R<sub>4</sub></code> is strictly for <strong>initial zeroing/balancing</strong> at zero load (also absorbing baseline lead resistance).<br><strong>(B)</strong> In a <strong>2-wire</strong> remote hookup, both lead wires sit in <strong>1 bridge arm</strong> — temperature rises increase that arm's resistance alone, breaking balance and causing a <strong>false reading</strong>. The <strong>3-wire</strong> hookup places one lead wire in the upper arm and an identical lead wire in the <strong>adjacent lower arm</strong> (3rd wire goes to the voltmeter) so temperature changes both adjacent arms equally and cancels in the ratio!",
      "answerAr": "<strong>(أ)</strong> شرط الاتزان <code>R<sub>1</sub>/R<sub>2</sub> = R<sub>3</sub>/R<sub>4</sub> ⇒ V<sub>AB</sub> = 0</code>، والمقاومة المتغيرة وظيفتها <strong>ضبط وضع الصفر (Zeroing)</strong> قبل التحميل.<br><strong>(ب)</strong> في توصيلة السلكين يقع السلكان في فرع واحد فتسبب الحرارة قراءة كاذبة؛ أما توصيلة الـ <strong>3 أسلاك</strong> فتوزع السلكين على فرعين متجاورين فتُلغى الحرارة تلقائياً في النسبة.",
      "backup": false
    },
    {
      "id": "sens-q6-dummy-trap",
      "isComprehensiveBank": true,
      "source": "📡 Sensors Bank · Lec 6 Recording",
      "examGroup": "📡 Sensors Comprehensive Bank (Ch. 9)",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "freq": "Doctor Warned Strongly",
      "shortLabel": "Active + Dummy Gage Thermal Compensation & Schematic vs. Physical Trap",
      "question": "A) Explain <strong>Thermal Error Problem #2</strong> (temperature drift inside the strain gage itself) and how an <strong>Active + Dummy (Passive) gage</strong> pair eliminates it.<br>B) What critical mistake did the doctor warn students against when comparing the bridge <strong>circuit schematic</strong> to the <strong>physical mounting</strong>?",
      "questionAr": "(أ) اشرح مشكلة التغير الحراري في مقياس الانفعال نفسه وكيف يحلها زوج Active + Dummy Gage. (ب) ما الخطأ الخطير الذي حذر منه الدكتور بين الرسم الكهربي والتركيب الفيزيائي؟",
      "answer": "<strong>(A)</strong> Mount <strong>2 identical strain gages</strong> at the <strong>same location/temperature</strong> and connect them in <strong>2 adjacent arms</strong> of the Wheatstone bridge: the <strong>Active gage</strong> is parallel to strain (feels <em>strain + temperature</em>), while the <strong>Dummy/Passive gage</strong> is mounted perpendicular <strong>90°</strong> to strain (or on an unloaded reference block per textbook) so it feels <em>temperature ONLY</em>. Thermal shifts cancel identically across the adjacent arms; ONLY mechanical strain unbalances the bridge.<br><strong>(B)</strong> In the circuit diagram, both resistors look drawn the same way — <strong>NEVER confuse the schematic symbol with physical orientation!</strong> Physically, Active and Dummy MUST be rotated <strong>90° relative to each other</strong> (or Dummy unloaded).",
      "answerAr": "<strong>(أ)</strong> نضع مقياسين متطابقين في نفس المكان والحرارة بفرعين متجاورين: <strong>Active</strong> موازٍ للاستطالة (يحس بالاستطالة+الحرارة) و<strong>Dummy</strong> عمودي بزاوية 90° (يحس بالحرارة فقط) فتُلغى الحرارة.<br><strong>(ب)</strong> لا تخلط بين الرسم الكهربي (حيث يظهران متشابهين) وبين التركيب الفيزيائي الحقيقي بزاوية <strong>90°</strong>!",
      "backup": false
    },
    {
      "id": "sens-q7-rosette-scope",
      "isComprehensiveBank": true,
      "source": "📡 Sensors Bank · Lec 6 Live Quiz & Scope",
      "examGroup": "📡 Sensors Comprehensive Bank (Ch. 9)",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "shortLabel": "Multi-Axis Rosette Active Directions & Ch. 9 Exam Scope Rule",
      "question": "A) Why do engineers use a <strong>Strain Gage Rosette</strong>, and how do you visually identify the active direction of each gage on a 3-gage rosette diagram (tested live in Lecture 6)?<br>B) What did the doctor explicitly clarify in Lecture 6 regarding Ch. 9 Part 2 mathematical derivations and where the Sensors module ends?",
      "questionAr": "(أ) لماذا نستخدم Strain Gage Rosette، وكيف تحدد الاتجاه الفعال لكل مقياس فيها بصرياً؟ (ب) ماذا حدد الدكتور صراحةً بشأن معادلات واستنتاجات الفصل 9 الجزء الثاني ونهاية جزء الحساسات؟",
      "answer": "<strong>(A)</strong> A single gage only senses strain along 1 axis; a <strong>Rosette</strong> bundles 2–3 grids at fixed angles (e.g. 0°/45°/90°) on one backing to measure multi-axis strain. Visually, each gage's <strong>active direction is parallel to its own zigzag grid lines</strong> (vertical grid → Y-axis; tilted grids → along their respective diagonals).<br><strong>(B)</strong> Doctor stated directly: complex derivations/equations (Eqs. 9.3–9.36: Gage Factor derivation, dynamic unbalanced bridge, Hooke/rosette stress equations) are <strong>read-only / NOT for derivation («للعلم مش أكتر»)</strong> — master concepts + <code>R = ρL/A</code> + <code>R<sub>1</sub>/R<sub>2</sub> = R<sub>3</sub>/R<sub>4</sub></code>. And <strong>Sensors officially END at Strain Gages</strong>!",
      "answerAr": "<strong>(أ)</strong> الـ Rosette تجمع 2–3 مقاييس بزاويا مختلفة لقياس الانفعال في عدة اتجاهات، وبصرياً يكون الاتجاه الفعال لكل مقياس <strong>موازياً لخطوط الـ Zigzag الخاصة به</strong>.<br><strong>(ب)</strong> الاستنتاجات والمعادلات المعقدة في الفصل 9 الجزء الثاني <strong>للعلم فقط وليست للاستنتاج</strong>، وجزء الـ Sensors ينتهي عند الـ Strain Gages!",
      "backup": false
    },
    {
      "id": "rec-lec7-rules",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 7–8 Recordings · D-H Exam Policy",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "marks": "Critical Exam Rules",
      "freq": "Guaranteed on Final",
      "shortLabel": "D-H Grading Rule (No Drawing=0), Follow-Through, 4 Common Normals & Self-Check",
      "question": "Summarize Dr. Tarek's 5 golden D-H exam rules from Lectures 7 &amp; 8:<br>1) What is specifically asked on the Final Exam for D-H, and what score does a table WITHOUT frame drawing receive?<br>2) How does <strong>follow-through grading (التصحيح التتابعي)</strong> work?<br>3) What is the instant <strong>completeness self-check</strong>?<br>4) List the <strong>4 geometric cases</strong> for choosing Common Normal <code>X<sub>i</sub></code>.<br>5) Are D-H matrices pre- or post-multiplied, and why is <code>Y</code> never used?",
      "questionAr": "لخّص قواعد د. طارق الذهبية الـ 5 في D-H: (1) المطلوب في الفاينال وحكم الجدول بدون رسم؟ (2) التصحيح التتابعي؟ (3) اختبار التأكد الفوري؟ (4) الحالات الـ 4 للعمودي المشترك X_i؟ (5) نوع الضرب ولماذا لا نستخدم محور Y؟",
      "answer": "1. Final asks for <strong>Frame Drawing + D-H Table («الرسمة والجدول»)</strong>. A table without drawing gets <strong>ZERO (صفر)</strong>!<br>2. <strong>Follow-Through Credit:</strong> An error on an axis loses marks <em>once</em> on the drawing; if your table matches YOUR drawing accurately, you get full marks on the table.<br>3. <strong>Completeness Self-Check:</strong> EVERY internal link constant and EVERY DOF joint variable MUST appear in the table (external base offsets like <code>l<sub>1</sub>,l<sub>2</sub>,l<sub>3</sub></code> or <code>d<sub>1</sub></code> belong to <code><sup>U</sup>T<sub>0</sub></code>).<br>4. <strong>4 Cases for <code>X<sub>i</sub></code>:</strong> (a) <em>Parallel</em> → pick along link intersecting <code>X<sub>i−1</sub></code> (<code>d=0</code>); (b) <em>Coincident</em> → pick parallel at zero pose; (c) <em>Intersecting</em> → cross product via RHR; (d) <em>Skew</em> → 1 unique shortest common normal.<br>5. <strong>POST-MULTIPLIED</strong> (joint frames are moving frames); <code>Y</code> is uniquely fixed by default (<code>Y = Z × X</code>).",
      "answerAr": "1) المطلوب «الرسمة والجدول»، والجدول بدون رسم = <strong>صفر</strong>. 2) التصحيح التتابعي: الجدول يُصحح بناءً على رسمتك. 3) كل ثابت داخلي وكل متغير مفصل لازم يظهر في الجدول. 4) حالات <code>X<sub>i</sub></code>: متوازيين (تقاطع مع السابق لتصفير d)، منطبقين، متقاطعين (ضرب اتجاهي)، متخالفين (أقصر قاطع وحيد). 5) الضرب <strong>Post</strong> ومحور Y محدد تلقائياً.",
      "backup": false
    },
    {
      "id": "rec-lec7-ex3",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 7 Recording · Board Ex. 3 & Task 1",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "marks": "High-Yield",
      "shortLabel": "3-DOF RRR Axial Twist (90° + θ₂ Offset) & Prismatic Task 1 Variation",
      "question": "A 3-DOF robot has 2 planar rotary joints (<code>θ<sub>1</sub>, θ<sub>2</sub></code> with link <code>a<sub>1</sub></code>) plus a 3rd axial-twist rotary joint (<code>θ<sub>3</sub></code>) rotating around the last link of total length <code>d<sub>3</sub></code>.<br>A) Assign D-H frames and build the D-H table (showing why <code>90° + θ<sub>2</sub></code> appears!).<br>B) How does the table change for <strong>Task 1</strong> if Joint 3 becomes a <strong>Prismatic</strong> joint extending linearly with variable length <code>d<sub>4</sub></code>?",
      "questionAr": "روبوت 3-DOF بمفصلين مستويين (θ1, θ2 وطول a1) ومفصل ثالث دوراني محوري (θ3 بطول d3). (أ) اكتب جدول D-H موضحاً سبب ظهور 90° + θ2. (ب) كيف يتغير الجدول لو استبدلنا المفصل الثالث بمفصل خطي متغير d4 (Task 1)؟",
      "answer": "<strong>(A)</strong> Draw the zero pose (arm stretched flat): <code>X<sub>1</sub></code> is along link <code>a<sub>1</sub></code> while <code>X<sub>2</sub> ⊥</code> link <code>d<sub>3</sub></code> — a built-in <strong>+90°</strong> mechanical offset even when <code>θ<sub>2</sub> = 0</code>! Placing <code>X<sub>2</sub></code> at <code>Z<sub>1</sub> ∩ Z<sub>2</sub></code> (textbook Ex. 2.18):<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td>θ<sub>1</sub> (var)</td><td>0</td><td>a<sub>1</sub></td><td>0°</td></tr><tr><td>1 → 2</td><td><strong>90° + θ<sub>2</sub></strong> (var)</td><td>0 <em>(or d<sub>4</sub> if X<sub>2</sub> shifted to J2)</em></td><td>0</td><td>+90°</td></tr><tr><td>2 → H</td><td>θ<sub>3</sub> (var)</td><td>d<sub>3</sub> <em>(or d<sub>3</sub>−d<sub>4</sub>)</em></td><td>0</td><td>0°</td></tr></tbody></table></div><strong>(B) Task 1 (Prismatic J3):</strong> Row <code>2 → H</code> changes from rotary variable <code>θ<sub>3</sub></code> with constant <code>d<sub>3</sub></code> to <strong>constant <code>θ = 0°</code></strong> with <strong>variable <code>d = d<sub>4</sub></code></strong> (prismatic stroke)!",
      "answerAr": "<strong>(أ)</strong> برسم الوضع الصفري المفرود نجد فرق 90° ثابت بين <code>X<sub>1</sub></code> و<code>X<sub>2</sub></code> فتظهر <strong><code>90° + θ<sub>2</sub></code></strong> (وعلى السبورة لما نقل الدكتور <code>X<sub>2</sub></code> عند المفصل 2 سمّى المسافة <code>d<sub>4</sub></code> والباقي <code>d<sub>3</sub>−d<sub>4</sub></code>).<br><strong>(ب) Task 1:</strong> في الصف الأخير تصبح <code>θ = 0°</code> (ثابتة) و<code>d = d<sub>4</sub></code> (متغير خطي).",
      "backup": false
    },
    {
      "id": "rec-lec8-pr218",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 8 Recording · Ch. 2 Pr. 2.18",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "marks": "Lecture 8 Board Problem",
      "freq": "Solved Live by Dr. Tarek",
      "shortLabel": "Pr. 2.18: 3-DOF Wall-Painting Cylindrical (RPP) Robot D-H",
      "question": "<strong>Textbook Pr. 2.18 (Solved in Lecture 8 Audio 00:48–19:22):</strong> A 3-DOF wall-painting RPP robot has base rotary <code>θ<sub>0</sub></code>, vertical prismatic <code>l<sub>4</sub></code>, horizontal skew arm offset by <code>l<sub>5</sub></code> with prismatic stroke <code>l<sub>6</sub></code>, given <code>x<sub>H</sub></code> pointing downward, and Universe-to-base offsets <code>l<sub>1</sub>, l<sub>2</sub>, l<sub>3</sub></code>.<br>Assign D-H frames, fill the exact D-H table, and explain where <code>l<sub>1</sub>, l<sub>2</sub>, l<sub>3</sub></code> go.",
      "questionAr": "مسألة الكتاب Pr. 2.18 (المحلولة في ريكورد م8): روبوت دهان حوائط RPP بمفصل دوراني θ0 وخطي رأسي l4 وذراع أفقي متخالف بمسافة l5 وشوط l6 مع x_H لأسفل وإزاحات قاعدة l1, l2, l3 — اكتب جدول D-H وأين تذهب l1, l2, l3؟",
      "answer": "<strong>Frames:</strong> <code>z<sub>0</sub>, z<sub>1</sub></code> coincident UP; <code>z<sub>2</sub> = z<sub>H</sub></code> horizontal outward (<code>z<sub>1</sub>, z<sub>2</sub></code> skew by <code>l<sub>5</sub></code>). <code>x<sub>0</sub> ∥ x<sub>U</sub></code>; <code>x<sub>1</sub> ∥ x<sub>0</sub> at θ<sub>0</sub>=0</code>; <code>x<sub>2</sub></code> collinear with <code>x<sub>1</sub></code> forever; <code>x<sub>H</sub></code> given downward (+90° from <code>x<sub>2</sub></code> about <code>z<sub>2</sub></code>).<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td><strong>θ<sub>0</sub></strong> (var)</td><td><strong>l<sub>4</sub></strong> (var)</td><td>0</td><td>0°</td></tr><tr><td>1 → 2</td><td>0°</td><td>0</td><td><strong>l<sub>5</sub></strong> (const)</td><td><strong>−90°</strong></td></tr><tr><td>2 → H</td><td><strong>+90°</strong> (const)</td><td><strong>l<sub>6</sub></strong> (var)</td><td>0</td><td>0°</td></tr></tbody></table></div><strong>Where are <code>l<sub>1</sub>, l<sub>2</sub>, l<sub>3</sub></code>?</strong> They are fixed base coordinates relative to the Universe frame ⇒ placed in <strong><code><sup>U</sup>T<sub>0</sub></code></strong>, so <code><sup>U</sup>T<sub>H</sub> = <sup>U</sup>T<sub>0</sub> · A<sub>1</sub> A<sub>2</sub> A<sub>3</sub></code>.",
      "answerAr": "محاور <code>z<sub>0</sub>, z<sub>1</sub></code> منطبقة لأعلى و<code>z<sub>2</sub></code> أفقي متخالف بمسافة <code>l<sub>5</sub></code>، وبقاعدة اليد اليمنى <code>α = −90°</code>، وبسبب اتجاه <code>x<sub>H</sub></code> لأسفل تظهر <code>θ = +90°</code> ثابتة في الصف الأخير. أما <code>l<sub>1</sub>, l<sub>2</sub>, l<sub>3</sub></code> فتمثل موقع القاعدة في <code><sup>U</sup>T<sub>0</sub></code>.",
      "backup": false
    },
    {
      "id": "rec-lec8-pr219",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 8 Videos · Ch. 2 Pr. 2.19",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "marks": "Lecture 8 Video Solution",
      "freq": "Solved on Smartboard",
      "shortLabel": "Pr. 2.19: 4-DOF SCARA (RRPR) with 2d₂ Stacked Offset & x₂∥x₃ Trap",
      "question": "<strong>Textbook Pr. 2.19 (Solved in Lecture 8 Smartboard Videos 1 &amp; 2):</strong> For the 4-DOF RRPR SCARA robot (rotary base <code>θ<sub>0</sub></code>, rotary elbow <code>θ<sub>1</sub></code>, stacked links <code>d<sub>3</sub>, d<sub>4</sub></code> with half-thickness <code>d<sub>2</sub></code>, vertical prismatic quill total height <code>d<sub>5</sub></code>, rotary wrist <code>θ<sub>3</sub></code>, base height <code>d<sub>1</sub></code>):<br>A) Why is the vertical offset between <code>x<sub>1</sub></code> and <code>x<sub>2</sub></code> equal to <strong><code>2d<sub>2</sub></code></strong> (not 0)?<br>B) Fill Dr. Tarek's exact 4-row D-H table and explain the <code>x<sub>2</sub> ∥ x<sub>3</sub></code> and <code>θ<sub>0</sub> vs. −90°</code> traps.",
      "questionAr": "مسألة Pr. 2.19 (فيديوهات السبورة في م8): روبوت SCARA رباعي درجات الحرية (RRPR). (أ) لماذا الإزاحة الرأسية بين x1 وx2 تساوي 2d2؟ (ب) اكتب الجدول الكامل من 4 صفوف مع توضيح فخ x2∥x3 وفخ θ0 مقابل −90°.",
      "answer": "<strong>(A) Video 1 Sketch:</strong> Link 2 sits <em>stacked on top of</em> Link 1 (not inside a clevis/forked slot), so their midlines are separated by <code>d<sub>2</sub> + d<sub>2</sub> = <strong>2d<sub>2</sub></strong></code>!<br><strong>(B) Exact Smartboard Table</strong> (with <code>d<sub>1</sub></code> in <code><sup>U</sup>T<sub>0</sub></code>, and variable quill stroke named <code>d<sub>6</sub></code>):<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td><strong>θ<sub>0</sub></strong> (var)</td><td>0</td><td>d<sub>3</sub></td><td>0°</td></tr><tr><td>1 → 2</td><td><strong>θ<sub>1</sub></strong> (var)</td><td><strong>2d<sub>2</sub></strong></td><td>d<sub>4</sub></td><td><strong>180°</strong></td></tr><tr><td>2 → 3</td><td><strong>0°</strong></td><td><strong>d<sub>6</sub></strong> (var)</td><td>0</td><td>0°</td></tr><tr><td>3 → H</td><td><strong>θ<sub>3</sub></strong> (var)</td><td><strong>d<sub>5</sub> − d<sub>6</sub></strong></td><td>0</td><td>0°</td></tr></tbody></table></div><strong>Traps:</strong> 1) Row <code>0→1</code> is <code>θ<sub>0</sub></code> (NEVER <code>−90°</code> — 3D snapshot illusion!). 2) Row <code>2→3</code> has <code>θ = 0°</code> (<code>x<sub>2</sub> ∥ x<sub>3</sub></code> forever because Joint 2 is prismatic and Joint 3 only moves what is AFTER it!).",
      "answerAr": "<strong>(أ)</strong> لأن اللينك 2 متراكب فوق اللينك 1 فتكون المسافة بين منتصفيهما <code>d<sub>2</sub> + d<sub>2</sub> = 2d<sub>2</sub></code> (بعكس المفصل الشوكي حيث <code>d=0</code>).<br><strong>(ب)</strong> الصف الأول <code>θ<sub>0</sub></code> وليس <code>−90°</code>؛ الصف الثاني <code>2d<sub>2</sub></code> و<code>180°</code>؛ الصف الثالث <code>θ=0</code> لأن <code>x<sub>2</sub>∥x<sub>3</sub></code> دائماً والمفصل 3 يحرك ما بعده فقط!",
      "backup": false
    },
    {
      "id": "rec-lec8-pr220",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 8 Practice · Ch. 2 Pr. 2.20",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–8)",
      "lecture": "Lec 7–8: D-H Representation",
      "type": "D-H Modeling",
      "marks": "Dr. Tarek Practice Problem",
      "shortLabel": "Pr. 2.20: 3-DOF Planar RPR Spraying Robot (Verified D-H Solution)",
      "question": "<strong>Textbook Pr. 2.20 (Chapter 2 p. 81 — left by Dr. Tarek for student hand practice):</strong> A special 3-DOF planar RPR spraying robot sits at horizontal distance <code>l<sub>1</sub></code> from Universe frame <code>(x<sub>U</sub>, y<sub>U</sub>, z<sub>U</sub>)</code>: rotary base joint 0 (<code>θ<sub>0</sub></code>), telescopic prismatic link 1 (variable <code>l<sub>2</sub></code>), rotary wrist joint 2 (<code>θ<sub>2</sub></code>), and spray nozzle of length <code>l<sub>3</sub></code> with given <code>z<sub>H</sub></code> along the nozzle and <code>x<sub>H</sub></code> perpendicular to the nozzle in the plane.<br>Assign frames, build the verified D-H table, and write <code><sup>U</sup>T<sub>H</sub></code>.",
      "questionAr": "مسألة Pr. 2.20 (صفحة 81 التي تركها د. طارق للتدريب): روبوت رش مستوي RPR يبعد l1 عن أصل الـ Universe بمفصل دوراني θ0 ثم خطي متغير l2 ثم دوراني θ2 وفوهة رش طولها l3 — عيّن المحاور واكتب جدول D-H ومعادلة U_T_H.",
      "answer": "<strong>Base-to-Universe:</strong> <code><sup>U</sup>T<sub>0</sub> = Trans(l<sub>1</sub>, 0, 0)</code>.<br><strong>Frames (Avoiding a forbidden Y-shift!):</strong> <code>z<sub>0</sub></code> out of page (<code>∥ z<sub>U</sub></code>), <code>x<sub>0</sub> ∥ x<sub>U</sub></code>; <code>z<sub>1</sub></code> outward along telescoping arm <code>l<sub>2</sub></code>, <code>x<sub>1</sub> = z<sub>0</sub> × z<sub>1</sub></code> (90° CCW from arm); <code>z<sub>2</sub></code> out of page at Joint 2, <code>x<sub>2</sub> ∥ x<sub>1</sub></code> forever. Because nozzle length <code>l<sub>3</sub></code> lies along <code>z<sub>H</sub></code> (perpendicular to both <code>z<sub>2</sub></code> and <code>x<sub>H</sub></code>), add an <strong>intermediate Frame 3</strong> at Joint 2 with <code>z<sub>3</sub> = z<sub>H</sub></code> and <code>x<sub>3</sub> = x<sub>H</sub></code>!<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td><strong>θ<sub>0</sub> + 90°</strong> (var)</td><td>0</td><td>0</td><td><strong>+90°</strong></td></tr><tr><td>1 → 2</td><td>0°</td><td><strong>l<sub>2</sub></strong> (var)</td><td>0</td><td><strong>−90°</strong></td></tr><tr><td>2 → 3</td><td><strong>θ<sub>2</sub></strong> (var)</td><td>0</td><td>0</td><td><strong>+90°</strong></td></tr><tr><td>3 → H</td><td>0°</td><td><strong>l<sub>3</sub></strong> (const)</td><td>0</td><td>0°</td></tr></tbody></table></div><strong>Total FK:</strong> <code><sup>U</sup>T<sub>H</sub> = <sup>U</sup>T<sub>0</sub> · A<sub>1</sub> · A<sub>2</sub> · A<sub>3</sub> · A<sub>4</sub></code>. (Mathematically verified at <code>θ<sub>0</sub>=0, θ<sub>2</sub>=90°</code> ⇒ <code>x<sub>H</sub>=[−1,0,0]<sup>T</sup>, z<sub>H</sub>=[0,1,0]<sup>T</sup>, p=[l<sub>1</sub>+l<sub>2</sub>, l<sub>3</sub>, 0]<sup>T</sup></code>!)",
      "answerAr": "<strong>الفكرة العبقرية هنا:</strong> لأن طول الفوهة <code>l<sub>3</sub></code> يقع على محور <code>z<sub>H</sub></code> (عمودي على <code>z<sub>2</sub></code> و<code>x<sub>H</sub></code>)، نضيف Frame وسيط 3 عند المفصل 2 له نفس اتجاه اليد لتجنب أي حركة ممنوعة على محور Y! ثم نتحرك <code>d = l<sub>3</sub></code> في الصف <code>3 → H</code>، وتصبح <code><sup>U</sup>T<sub>H</sub> = Trans(l<sub>1</sub>,0,0)·A<sub>1</sub>A<sub>2</sub>A<sub>3</sub>A<sub>4</sub></code>.",
      "backup": false
    },
    {
      "id": "lab-q2-gpio-led",
      "isComprehensiveBank": true,
      "source": "🔧 Labs 1–3 · GPIO, LED & Buttons",
      "examGroup": "🔧 Sections & Labs Practical Bank (Labs 1–9)",
      "lecture": "Sections 1–9: RPi & Labs",
      "type": "Code / Lab",
      "marks": "Lab / Final Exam",
      "freq": "Sections Included in Final!",
      "shortLabel": "BCM vs. BOARD, LED Resistor Calculation & PUD_UP vs. PUD_DOWN",
      "question": "A) What is the difference between <code>GPIO.setmode(GPIO.BCM)</code> and <code>GPIO.BOARD</code>?<br>B) Calculate the current-limiting resistor needed for an LED (<code>V<sub>LED</sub> = 3 V</code>, <code>I = 20 mA</code>) powered from a <code>5 V</code> rail (and repeat for a <code>3.3 V</code> GPIO pin with a red <code>2 V</code> LED).<br>C) With <code>pull_up_down=GPIO.PUD_UP</code> and a button wired to GND, what does <code>GPIO.input(pin)</code> read when <strong>unpressed</strong> vs. <strong>pressed</strong>? Why is a pull resistor required?",
      "questionAr": "(أ) ما الفرق بين GPIO.BCM و GPIO.BOARD؟ (ب) احسب مقاومة حماية LED بجهد 3V وتيار 20mA من مصدر 5V (ومرة أخرى من طرف 3.3V لليد أحمر 2V). (ج) مع PUD_UP والزر موصل بالأرضي، ماذا يقرأ الطرف عند عدم الضغط وعند الضغط؟ ولماذا نحتاج مقاومة Pull؟",
      "answer": "<strong>(A)</strong> <code>GPIO.BOARD</code> uses physical header pin numbers (1–40); <code>GPIO.BCM</code> uses Broadcom SoC GPIO numbers (e.g., GPIO18 = physical pin 12).<br><strong>(B)</strong> • 5 V rail: <code>R = (5 − 3) / 0.020 = <strong>100 Ω</strong></code>.<br>• 3.3 V GPIO (red 2 V LED): <code>R = (3.3 − 2.0) / 0.020 = <strong>65 Ω</strong></code> (pick nearest standard <code>68 Ω</code> or <code>100 Ω</code>).<br><strong>(C)</strong> <strong>Unpressed = <code>HIGH (1)</code></strong>; <strong>Pressed = <code>LOW (0)</code></strong> (Active-Low!). Without a pull-up/down resistor, an open button leaves the input pin <strong>floating</strong>, picking up random electrical noise!",
      "answerAr": "<strong>(أ)</strong> <code>BOARD</code> الترقيم الفيزيائي 1–40، و<code>BCM</code> رقم الـ GPIO في المعالج.<br><strong>(ب)</strong> <code>R = (5−3)/0.02 = 100 Ω</code>، ولمصدر 3.3V مع ليد 2V: <code>R = 1.3/0.02 = 65 Ω</code>.<br><strong>(ج)</strong> غير مضغوط = <code>HIGH (1)</code>، مضغوط = <code>LOW (0)</code>؛ ومقاومة الـ Pull تمنع حالة الـ Floating (القراءات العشوائية).",
      "backup": false
    },
    {
      "id": "lab-q3-ultrasonic-dht",
      "isComprehensiveBank": true,
      "source": "🔧 Lab 4 · Ultrasonic HC-SR04 & DHT11",
      "examGroup": "🔧 Sections & Labs Practical Bank (Labs 1–9)",
      "lecture": "Sections 1–9: RPi & Labs",
      "type": "Code / Lab",
      "marks": "Lab / Final Exam",
      "shortLabel": "HC-SR04 Trigger/Formula + Slide Bug & DHT11 40-Bit Protocol",
      "question": "A) State the trigger pulse duration and ultrasonic frequency of <strong>HC-SR04</strong>, and calculate distance in <strong>cm</strong> when Echo stays HIGH for <code>T = 1.5 ms</code> at temperature <code>Temp = 25°C</code>. What famous bug appeared in the Lab 4 slides?<br>B) Explain the <strong>DHT11 40-bit 1-wire frame</strong> (5 bytes), checksum verification, and how bit <code>0</code> vs. bit <code>1</code> are distinguished.",
      "questionAr": "(أ) ما مدة نبضة Trig وتردد حساس HC-SR04؟ واحسب المسافة بالسنتيمتر إذا كان زمن Echo يساوي 1.5ms عند حرارة 25°C، وما الخطأ الشهير في سلايدز المعمل؟ (ب) اشرح بروتوكول DHT11 (الـ 40 بت والـ Checksum والفرق بين 0 و1).",
      "answer": "<strong>(A)</strong> Trigger = <strong><code>≥ 10 µs</code></strong> HIGH pulse; frequency = <strong><code>40 kHz</code></strong> (8 bursts).<br>• Speed of sound: <code>v = 331 + 0.6 × 25 = <strong>346 m/s</strong></code>.<br>• Distance: <code>d = 0.5 × (1.5 × 10<sup>−3</sup>) × 346 × 100 = <strong>25.95 cm</strong></code> (divide by 2 for round-trip!).<br>• <strong>Slide Bug:</strong> Slides forgot <strong><code>× 100</code></strong> when converting meters to centimeters!<br><strong>(B)</strong> DHT11 sends <strong>5 bytes (40 bits)</strong>: <code>[RH_int, RH_dec, T_int, T_dec, Checksum]</code> where <code>Checksum = (Byte0+Byte1+Byte2+Byte3) &amp; 0xFF</code>. Each bit starts with <code>50 µs LOW</code>, then <strong><code>26–28 µs HIGH = 0</code></strong> vs. <strong><code>70 µs HIGH = 1</code></strong>.",
      "answerAr": "<strong>(أ)</strong> نبضة <code>10 µs</code> وتردد <code>40 kHz</code>؛ سرعة الصوت = <code>346 m/s</code> ← المسافة = <code>25.95 cm</code> (والسلايدز نسيت الضرب في <code>×100</code>!).<br><strong>(ب)</strong> 5 بايت (40 بت) آخرها Checksum = مجموع أول 4 بايت، ومدة النبضة العالية <code>26–28 µs = 0</code> مقابل <code>70 µs = 1</code>.",
      "backup": false
    },
    {
      "id": "lab-q4-spi-mcp3208",
      "isComprehensiveBank": true,
      "source": "🔧 Lab 5 · SPI & MCP3208 12-Bit ADC",
      "examGroup": "🔧 Sections & Labs Practical Bank (Labs 1–9)",
      "lecture": "Sections 1–9: RPi & Labs",
      "type": "Code / Lab",
      "marks": "Lab / Final Exam",
      "shortLabel": "SPI0 Pinout, MCP3208 12-Bit Command & Decoding",
      "question": "A) Why does Raspberry Pi need an external ADC like <strong>MCP3208</strong>, and what are its resolution and digital range?<br>B) List the 4 Raspberry Pi <strong>SPI0 BCM pins</strong> (MOSI, MISO, SCLK, CE0).<br>C) Write the Python <code>spidev</code> command to read channel <code>ch</code> and decode <code>adc = [0x00, 0x05, 0xA0]</code> into its 12-bit integer and analog voltage (<code>V<sub>ref</sub> = 3.3 V</code>).",
      "questionAr": "(أ) لماذا يحتاج الراسبيري باي إلى MCP3208 وما دقته ومداه الرقمي؟ (ب) اذكر أطراف SPI0 الأربعة (BCM). (ج) اكتب أمر القراءة ببايثون وفك تشفير الناتج [0x00, 0x05, 0xA0] واحسب الجهد.",
      "answer": "<strong>(A)</strong> RPi GPIO pins are strictly <strong>digital only</strong> (no built-in ADC). MCP3208 is a <strong>12-bit, 8-channel SPI ADC</strong> with digital range <strong><code>0 – 4095</code></strong> (<code>2<sup>12</sup> − 1</code>).<br><strong>(B)</strong> <code>MOSI = GPIO10</code>, <code>MISO = GPIO9</code>, <code>SCLK = GPIO11</code>, <code>CE0 = GPIO8</code>.<br><strong>(C)</strong> <code>adc = spi.xfer2([6 | (ch &gt;&gt; 2), (ch &amp; 3) &lt;&lt; 6, 0])</code><br><code>val = ((adc[1] &amp; 15) &lt;&lt; 8) + adc[2]</code><br>• For <code>[0x00, 0x05, 0xA0]</code>: <code>(5 × 256) + 160 = <strong>1440</strong></code> ⇒ <code>V = 3.3 × (1440 / 4095) = <strong>1.160 V</strong></code>.",
      "answerAr": "<strong>(أ)</strong> الراسبيري باي لا يحتوي ADC داخلي، والـ MCP3208 دقته <strong>12 بت</strong> (8 قنوات، مدى <code>0–4095</code>).<br><strong>(ب)</strong> <code>MOSI=10, MISO=9, SCLK=11, CE0=8</code>.<br><strong>(ج)</strong> القيمة = <code>5×256 + 160 = 1440</code> ← الجهد = <code>3.3 × 1440/4095 = 1.16 V</code>.",
      "backup": false
    },
    {
      "id": "lab-q5-pwm",
      "isComprehensiveBank": true,
      "source": "🔧 Lab 6 · PWM & Hardware Pins",
      "examGroup": "🔧 Sections & Labs Practical Bank (Labs 1–9)",
      "lecture": "Sections 1–9: RPi & Labs",
      "type": "Code / Lab",
      "marks": "Lab / Final Exam",
      "shortLabel": "Hardware vs. Software PWM, Duty Cycle & Average Voltage",
      "question": "A) Define <strong>PWM Duty Cycle</strong> and calculate Duty Cycle &amp; average voltage for a <code>3.3 V</code> PWM signal with <code>t<sub>HIGH</sub> = 3 ms</code> and <code>t<sub>LOW</sub> = 7 ms</code> (also find frequency <code>f</code>).<br>B) Compare <strong>Hardware PWM</strong> vs. <strong>Software PWM</strong> on Raspberry Pi 4 and list the 4 Hardware PWM BCM pins.",
      "questionAr": "(أ) عرّف Duty Cycle واحسبها واحسب التردد والجهد المتوسط لإشارة 3.3V زمنها العالي 3ms والمنخفض 7ms. (ب) قارن بين Hardware PWM و Software PWM واذكر أطراف الـ Hardware PWM الـ 4.",
      "answer": "<strong>(A)</strong> Period <code>T = t<sub>H</sub> + t<sub>L</sub> = 10 ms</code> ⇒ <code>f = 1/0.01 = <strong>100 Hz</strong></code>.<br>• <code>Duty = (t<sub>H</sub> / T) × 100 = (3/10) × 100 = <strong>30%</strong></code>.<br>• <code>V<sub>avg</sub> = 3.3 × 0.30 = <strong>0.99 V</strong></code>.<br><strong>(B)</strong> <strong>Hardware PWM</strong> is generated by dedicated silicon timers (jitter-free, zero CPU load) on <strong>PWM0: <code>GPIO 12, 18</code></strong> and <strong>PWM1: <code>GPIO 13, 19</code></strong>. <strong>Software PWM</strong> (<code>GPIO.PWM(pin, freq)</code>) works on any GPIO pin via CPU timers but suffers timing jitter under heavy CPU load.",
      "answerAr": "<strong>(أ)</strong> الزمن الدوري <code>10 ms</code> ← التردد <code>100 Hz</code>، الـ Duty = <code>30%</code>، والجهد المتوسط = <code>0.99 V</code>.<br><strong>(ب)</strong> <strong>Hardware PWM</strong> أدق بدون ارتعاش (أطراف <code>GPIO 12, 18</code> و<code>GPIO 13, 19</code>)؛ أما <strong>Software PWM</strong> فيعمل على أي طرف لكنه يتأثر بحمل المعالج.",
      "backup": false
    },
    {
      "id": "lab-q6-dc-l298n",
      "isComprehensiveBank": true,
      "source": "🔧 Lab 7 · DC Motor, Flyback Diode & L298N",
      "examGroup": "🔧 Sections & Labs Practical Bank (Labs 1–9)",
      "lecture": "Sections 1–9: RPi & Labs",
      "type": "Code / Lab",
      "marks": "Lab / Final Exam",
      "shortLabel": "Why Motor Drivers Are Needed, Flyback Diode & L298N H-Bridge Truth Table",
      "question": "A) Why can you NOT connect a DC motor directly to a Raspberry Pi GPIO pin, and what is the purpose of a <strong>Flyback (Freewheeling) Diode</strong>?<br>B) Write the complete <strong>L298N H-Bridge</strong> truth table for <code>IN1, IN2</code> and explain how speed is controlled.<br>C) What is the <strong>shoot-through</strong> hazard in a raw H-bridge?",
      "questionAr": "(أ) لماذا لا نوصل موتور DC مباشرة بطرف الراسبيري باي، وما فائدة الـ Flyback Diode؟ (ب) اكتب جدول الحقيقة لـ L298N (IN1, IN2) وكيف نتحكم في السرعة؟ (ج) ما خطر الـ Shoot-through في قنطرة H؟",
      "answer": "<strong>(A)</strong> RPi GPIO supplies max ~<code>16 mA</code> at <code>3.3 V</code> (far below motor current), and inductive kickback (<strong>Back EMF</strong>) when switching off creates a high voltage spike that destroys the transistor/Pi — the reverse-biased <strong>Flyback Diode</strong> across the motor provides a safe circulating path.<br><strong>(B) L298N Truth Table:</strong> <code>IN1=1, IN2=0</code> → <strong>Forward (CW)</strong> · <code>IN1=0, IN2=1</code> → <strong>Reverse (CCW)</strong> · <code>IN1=0, IN2=0</code> or <code>1,1</code> → <strong>Stop / Brake</strong>. Speed is controlled by feeding a <strong>PWM signal to <code>ENA</code></strong> (remove jumper!).<br><strong>(C) Shoot-Through:</strong> Turning ON both the upper and lower switches on the same side of an H-bridge simultaneously creates a direct short circuit from <code>V<sub>CC</sub></code> to <code>GND</code>, burning the transistors.",
      "answerAr": "<strong>(أ)</strong> تيار أطراف الراسبيري ضعيف (~16mA) والملف يولّد <strong>Back EMF</strong> يحرق البوردة — والـ <strong>Flyback Diode</strong> يفرغ الشحنة بأمان.<br><strong>(ب)</strong> <code>(1,0)</code> أمامي، <code>(0,1)</code> عكسي، <code>(0,0)</code> أو <code>(1,1)</code> إيقاف، والسرعة عبر PWM على طرف <code>ENA</code>.<br><strong>(ج)</strong> <strong>Shoot-through:</strong> تشغيل الترانزستور العلوي والسفلي في نفس الفرع معاً فيحدث قصر مباشر بين المصدر والأرضي.",
      "backup": false
    },
    {
      "id": "lab-q7-servo",
      "isComprehensiveBank": true,
      "source": "🔧 Lab 8 · SG90 Servo Motor",
      "examGroup": "🔧 Sections & Labs Practical Bank (Labs 1–9)",
      "lecture": "Sections 1–9: RPi & Labs",
      "type": "Code / Lab",
      "marks": "Lab / Final Exam",
      "shortLabel": "SG90 50 Hz PWM Formula, Wire Colors & Closed-Loop Internals",
      "question": "A) State the PWM frequency, period, wire color code, and duty-cycle formula for an <strong>SG90 Servo Motor</strong>.<br>B) Calculate the exact pulse width (ms) and Duty Cycle (%) for angles <code>0°, 60°, 90°, 135°, 180°</code>.<br>C) Why is a standard servo motor a <strong>closed-loop</strong> actuator?",
      "questionAr": "(أ) اذكر تردد وزمن وألوان أسلاك وقانون السيرفو SG90. (ب) احسب عرض النبضة والـ Duty Cycle للزوايا 0° و60° و90° و135° و180°. (ج) لماذا يُعد السيرفو نظام تحكم مغلق (Closed-Loop)؟",
      "answer": "<strong>(A)</strong> Frequency = <strong><code>50 Hz</code></strong> (<code>T = 20 ms</code>) · Wires: <strong>Brown = GND, Red = VCC (5V), Orange = Signal</strong> · Formula: <strong><code>Duty% = 5 + θ / 36</code></strong> (or <code>pulse(ms) = 1.0 + θ/180</code>).<br><strong>(B)</strong> • <code>0°</code>: <code>1.00 ms</code> (<strong>5.0%</strong>) · <code>60°</code>: <code>1.33 ms</code> (<strong>6.67%</strong>) · <code>90°</code>: <code>1.50 ms</code> (<strong>7.5%</strong>) · <code>135°</code>: <code>1.75 ms</code> (<strong>8.75%</strong>) · <code>180°</code>: <code>2.00 ms</code> (<strong>10.0%</strong>).<br><strong>(C)</strong> Inside the servo housing is a <strong>built-in potentiometer + control IC</strong> that continuously reads shaft angle and drives the DC motor until actual angle matches the commanded PWM pulse width.",
      "answerAr": "<strong>(أ)</strong> تردد <code>50 Hz</code> (زمن <code>20 ms</code>) · بني=GND، أحمر=5V، برتقالي=Signal · القانون <strong><code>Duty% = 5 + θ/36</code></strong>.<br><strong>(ب)</strong> <code>0°→5%</code>، <code>60°→6.67%</code>، <code>90°→7.5%</code>، <code>135°→8.75%</code>، <code>180°→10%</code>.<br><strong>(ج)</strong> لاحتوائه داخلياً على مقاومة متغيرة (Potentiometer) ودائرة مقارنة تصحح الزاوية تلقائياً.",
      "backup": false
    },
    {
      "id": "lab-q8-stepper",
      "isComprehensiveBank": true,
      "source": "🔧 Lab 9 · Bipolar Stepper Motor",
      "examGroup": "🔧 Sections & Labs Practical Bank (Labs 1–9)",
      "lecture": "Sections 1–9: RPi & Labs",
      "type": "Code / Lab",
      "marks": "Lab / Final Exam",
      "shortLabel": "Bipolar Stepper Full-Step Sequence, Steps/Rev & Stepper vs. Servo",
      "question": "A) Write the 4-step <strong>Full-Step (2-phase on)</strong> excitation sequence for a 4-wire Bipolar Stepper Motor, and show how to reverse rotation direction in Python.<br>B) A stepper motor has a step angle of <code>1.8°</code>. How many full steps are required for (1) one full revolution, and (2) a <code>90°</code> turn? What if run in half-step mode?<br>C) Compare <strong>Stepper Motor</strong> vs. <strong>Servo Motor</strong> (feedback loop, rotation range, precision under overload).",
      "questionAr": "(أ) اكتب جدول خطوات الـ Full-Step لموتور Stepper ثنائي القطب (4 أسلاك) وكيف نعكس اتجاهه في بايثون؟ (ب) موتور زاوية خطوته 1.8° — كم خطوة للدورة الكاملة ولـ 90° (وفي وضع Half-Step)؟ (ج) قارن بين الـ Stepper والـ Servo.",
      "answer": "<strong>(A)</strong> Full-step sequence: <code>seq = [[1,1,0,0], [0,1,1,0], [0,0,1,1], [1,0,0,1]]</code>. Reverse direction in Python by iterating <strong><code>seq[::-1]</code></strong> (or <code>reversed(seq)</code>).<br><strong>(B)</strong> Full-step: <code>360° / 1.8° = <strong>200 steps/rev</strong></code>; <code>90° / 1.8° = <strong>50 steps</strong></code>. Half-step (<code>0.9°</code>): <strong><code>400 steps/rev</code></strong>, <strong><code>100 steps</code></strong> for 90°.<br><strong>(C)</strong> <strong>Stepper:</strong> <strong>Open-loop</strong> (no encoder), continuous 360° rotation, high holding torque at low speed, but can lose/skip steps silently if overloaded. <strong>Servo:</strong> <strong>Closed-loop</strong> (internal pot), usually limited 0°–180° (standard SG90), actively corrects position error.",
      "answerAr": "<strong>(أ)</strong> التسلسل: <code>[[1,1,0,0],[0,1,1,0],[0,0,1,1],[1,0,0,1]]</code>، وعكس الاتجاه بـ <code>seq[::-1]</code>.<br><strong>(ب)</strong> الدورة الكاملة = <code>200 خطوة</code> (ولـ 90° = <code>50 خطوة</code>)، وفي Half-Step تتضاعف (<code>400</code> و<code>100</code>).<br><strong>(ج)</strong> الـ Stepper مفتوح الدائرة (Open-loop) ويدور 360° مستمر لكن قد يفقد خطوات عند الحمل الزائد؛ أما السيرفو فمغلق الدائرة ويصحح خطأه.",
      "backup": false
    },
    {
      "id": "lab-q9-debugging",
      "isComprehensiveBank": true,
      "source": "🔧 Labs 1–9 · Python Code Bug-Spotting",
      "examGroup": "🔧 Sections & Labs Practical Bank (Labs 1–9)",
      "lecture": "Sections 1–9: RPi & Labs",
      "type": "Code / Lab",
      "marks": "Practical Exam Classic",
      "shortLabel": "Top 5 Raspberry Pi Python Slide Bugs & Exact Fixes",
      "question": "Spot and fix each of these 5 classic Raspberry Pi Python lab bugs:<br>1) <code>distance = (pulse_duration * (331 + 0.6 * temp)) / 2</code> (expected output in <strong>cm</strong>)<br>2) <code>GPIO.setup(17, GPIO.IN, pull_up_down=GPIO.PUD_UP)</code> followed by <code>if GPIO.input(17) == GPIO.HIGH: print('Pressed!')</code><br>3) <code>p = GPIO.PWM(18, 50); p.ChangeDutyCycle(7.5)</code> (servo doesn't move!)<br>4) <code>val = ((adc[1] &amp; 3) &lt;&lt; 8) + adc[2]</code> on an <strong>MCP3208</strong> (12-bit ADC)<br>5) Script exits with <code>RuntimeWarning: This channel is already in use</code>.",
      "questionAr": "اكتشف وصحح أشهر 5 أخطاء برمجية في كود بايثون بمعامل الراسبيري باي (المسافة بالسنتيمتر، منطق الزر PUD_UP، تشغيل PWM، قناع بتات MCP3208، وتحذير إعادة استخدام الطرف).",
      "answer": "1. Missing <strong><code>* 100</code></strong> (meters → cm): <code>distance = 0.5 * pulse_duration * (331 + 0.6 * temp) * 100</code>.<br>2. Inverted logic! With <code>PUD_UP</code>, pressed = <strong><code>GPIO.LOW</code></strong> (not <code>HIGH</code>).<br>3. Forgot <strong><code>p.start(0)</code></strong> (or <code>p.start(7.5)</code>) before calling <code>ChangeDutyCycle()</code>!<br>4. <code>&amp; 3</code> is for 10-bit MCP3008! For <strong>12-bit MCP3208</strong>, mask the lower 4 bits: <strong><code>((adc[1] &amp; 15) &lt;&lt; 8) + adc[2]</code></strong>.<br>5. Forgot <strong><code>GPIO.cleanup()</code></strong> in a <code>finally:</code> block at program exit!",
      "answerAr": "1) نسيان الضرب في <code>* 100</code>. 2) مع <code>PUD_UP</code> الضغط يعطي <code>GPIO.LOW</code> وليس <code>HIGH</code>. 3) نسيان استدعاء <code>p.start(0)</code> قبل <code>ChangeDutyCycle</code>. 4) الـ MCP3208 يحتاج قناع 4 بت (<code>&amp; 15</code> وليس <code>&amp; 3</code>). 5) نسيان <code>GPIO.cleanup()</code> عند انتهاء البرنامج.",
      "backup": false
    },
    {
      "id": "itr-sh1-q12",
      "source": "ITR Sheet 1 · Q1 & Q2 (Official Key)",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 9 (ITR): Joints & Grübler DoF",
      "type": "Calculation / DoF",
      "topic": "Serial Arm & Gripper DoF",
      "shortLabel": "Sheet 1 Q1–Q2: 5R Manipulator & 2-DOF Jaw Gripper",
      "question": "<strong>ITR Sheet 1 (Q1 &amp; Q2):</strong> Find the Degrees of Freedom (DoF) and required number of actuators for: (1) a 5-axis serial revolute robotic manipulator; (2) a jaw gripper with a rotating wrist roll axis.",
      "questionAr": "<strong>شيت 1 (س1 و س2):</strong> أوجد درجات الحرية وعدد المشغلات (Actuators) لكل من: (1) ذراع روبوتي تسلسلي من 5 مفاصل دورانية، (2) قابض بفك مع معصم دوار.",
      "answer": "<strong>(1) 5-Axis Manipulator:</strong> 5 independent revolute joints ⇒ <strong>DoF = 5</strong>, <strong>Actuators = 5</strong>.<br><strong>(2) Jaw Gripper + Wrist Roll:</strong> 1 rotary wrist roll + 1 coupled linear jaw open/close ⇒ <strong>DoF = 2</strong>, <strong>Actuators = 2</strong>.",
      "answerAr": "<strong>(1)</strong> 5 مفاصل مستقلة ⇐ <strong>DoF = 5</strong> وعدد المشغلات <strong>5</strong>.<br><strong>(2)</strong> حركة دوران المعصم + حركة فتح/غلق الفك ⇐ <strong>DoF = 2</strong> وعدد المشغلات <strong>2</strong>.",
      "backup": true
    },
    {
      "id": "itr-sh1-q34",
      "source": "ITR Sheet 1 · Q3 & Q4 (Official Key)",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 9 (ITR): Joints & Grübler DoF",
      "type": "Calculation / DoF",
      "topic": "Planar Grübler Formula",
      "shortLabel": "Sheet 1 Q3–Q4: Slider-Crank (M=1) & 4R Planar Arm (M=4)",
      "question": "<strong>ITR Sheet 1 (Q3 &amp; Q4):</strong> Using Planar Grübler's formula <code>M = 3(n−1) − 2j<sub>p</sub> − j<sub>h</sub></code>, find the DoF and actuators for: (3) a planar Slider-Crank mechanism; (4) an open-chain 4R planar redundant arm.",
      "questionAr": "<strong>شيت 1 (س3 و س4):</strong> باستخدام معادلة جروبلر المستوية، احسب درجات الحرية وعدد المشغلات لـ: (3) ميكانيزم Slider-Crank، (4) ذراع مستوي مفتوح 4R.",
      "answer": "<strong>(3) Slider-Crank:</strong> <code>n = 4</code> (ground + crank + coupler + slider), <code>j<sub>p</sub> = 4</code> (3R + 1P), <code>j<sub>h</sub> = 0</code> ⇒ <code>M = 3(4−1) − 2(4) = 9 − 8 = <strong>1 DoF</strong></code> (1 actuator).<br><strong>(4) 4R Planar Arm:</strong> <code>n = 5</code> (ground + 4 links), <code>j<sub>p</sub> = 4</code> (4R), <code>j<sub>h</sub> = 0</code> ⇒ <code>M = 3(5−1) − 2(4) = 12 − 8 = <strong>4 DoF</strong></code> (4 actuators).",
      "answerAr": "<strong>(3) Slider-Crank:</strong> <code>n=4, j<sub>p</sub>=4</code> ⇐ <code>3(3) − 2(4) = <strong>1</strong></code> (مشغل واحد).<br><strong>(4) ذراع 4R:</strong> <code>n=5, j<sub>p</sub>=4</code> ⇐ <code>3(4) − 2(4) = <strong>4</strong></code> (4 مشغلات).",
      "backup": true
    },
    {
      "id": "itr-sh1-q5",
      "source": "ITR Sheet 1 · Q5 (Official Key)",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 9 (ITR): Joints & Grübler DoF",
      "type": "Calculation / DoF",
      "topic": "Closed 6-Bar Linkage",
      "shortLabel": "Sheet 1 Q5: 6-Bar Closed Linkage w/ Ternary Link (M=1)",
      "question": "<strong>ITR Sheet 1 (Q5):</strong> Find the DoF and actuators of the 6-bar closed planar mechanism with a ternary link and 3 ground pivots (<code>Lect 2</code> p. 23).",
      "questionAr": "<strong>شيت 1 (س5):</strong> احسب درجات الحرية وعدد المشغلات لميكانيزم مغلق من 6 روابط يحتوي على رابط ثلاثي (Ternary) و3 نقاط تثبيت أرضية.",
      "answer": "All 3 ground symbols count as <strong>1 single link</strong> ⇒ <code>n = 6</code>, <code>j<sub>p</sub> = 7</code> (7 pin joints), <code>j<sub>h</sub> = 0</code>.<br><code>M = 3(6 − 1) − 2(7) = 15 − 14 = <strong>1 DoF</strong></code> (<strong>1 actuator</strong>).",
      "answerAr": "كل رموز الأرضي تُحسب <strong>رابطاً واحداً</strong> ⇐ <code>n=6, j<sub>p</sub>=7</code> ⇐ <code>M = 3(5) − 2(7) = <strong>1</strong></code> (مشغل واحد).",
      "note": {
        "en": "Sheet 1 Q5 prints the caption \"Redundant robot\" under this figure by copy-paste typo from Q4 — it is actually a 1-DOF closed 6-bar linkage!",
        "ar": "تنبيه: ورقة شيت 1 كتبت عبارة \"Redundant robot\" تحت س5 بالخطأ (نسخ من س4) — والصحيح أنه ميكانيزم مغلق بـ 1 DOF فقط!"
      },
      "backup": true
    },
    {
      "id": "itr-sh1-q6",
      "source": "ITR Sheet 1 · Q6 (Official Key)",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 9 (ITR): Joints & Grübler DoF",
      "type": "Calculation / DoF",
      "topic": "Overlapping Pin Joint (k−1)",
      "freq": "High-Trap Problem",
      "shortLabel": "Sheet 1 Q6: 3-Leg Mechanism w/ Overlapping Joint A (M=3)",
      "question": "<strong>ITR Sheet 1 (Q6 · Overlapping Joint Trap!):</strong> Compute the DoF and actuators for the 8-link planar mechanism where <strong>3 links meet at coaxial pin joint A</strong>, with 7 other revolute joints and 1 prismatic slider (<code>Lect 2</code> p. 31).",
      "questionAr": "<strong>شيت 1 (س6 · فخ المفصل المشترك!):</strong> احسب درجات الحرية لميكانيزم مستوي من 8 روابط تلتقي فيه <strong>3 روابط عند نفس المسمار A</strong> مع 6 مفاصل دورانية أخرى ومنزلق واحد.",
      "answer": "• Links: <code>n = 8</code> (including ground as 1 link).<br>• <strong>Overlapping Pin A (3 links meet):</strong> counts as <code>k − 1 = 3 − 1 = <strong>2</strong></code> primary pin joints!<br>• Total primary joints: <code>j<sub>p</sub> = 8R + 1P = <strong>9</strong></code>, <code>j<sub>h</sub> = 0</code>.<br>• <code>M = 3(8 − 1) − 2(9) = 21 − 18 = <strong>3 DoF</strong></code> (<strong>3 actuators</strong>).",
      "answerAr": "• الروابط <code>n = 8</code>.<br>• عند المسمار A تلتقي 3 روابط ⇐ يُحسب <code>3 − 1 = <strong>2</strong></code> مفصل دوراني!<br>• إجمالي المفاصل <code>j<sub>p</sub> = 9</code> ⇐ <code>M = 3(7) − 2(9) = 21 − 18 = <strong>3</strong></code> (3 مشغلات).",
      "backup": true
    },
    {
      "id": "itr-lec4-half-stewart",
      "source": "ITR Lec 4 (pp. 4–6) & Notes",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 9 (ITR): Joints & Grübler DoF",
      "type": "Calculation / DoF",
      "topic": "Half-Joint & 3D Stewart Platform",
      "shortLabel": "ITR Lec 4: Rolling Wheel Half-Joint (M=2) & Stewart Platform (6 DOF)",
      "question": "<strong>ITR Lec 4 Worked Problems:</strong> Compute DoF for: (a) a 4-link planar mechanism with 3 full joints and 1 half-joint (rolling+sliding wheel on ground) using BOTH planar formulas; (b) the 3D <strong>Stewart–Gough Platform</strong> (<code>N=14</code> links, <code>J=18</code> joints: 6P, 6U, 6S).",
      "questionAr": "<strong>مسائل محاضرة 4 (جديد):</strong> احسب DoF لكل من: (أ) ميكانيزم من 4 روابط بـ 3 مفاصل كاملة ومفصل نصفي واحد (عجلة دوارة منزلقة) بالطريقتين، (ب) منصة <strong>Stewart–Gough</strong> الثلاثية الأبعاد.",
      "answer": "<strong>(a) Half-Joint Mechanism:</strong><br>• Mobility form: <code>M = 3(4−1) − 2(3) − 1 = 9 − 6 − 1 = <strong>2 DoF</strong></code>.<br>• General Grübler (<code>m=3, N=4, J=4</code>, <code>Σf<sub>i</sub> = 1+1+1+2 = 5</code>): <code>3(4−1−4) + 5 = −3 + 5 = <strong>2 DoF</strong></code>.<br><strong>(b) 3D Stewart–Gough Platform (m = 6):</strong><br>• <code>Σf<sub>i</sub> = 6(1) + 6(2) + 6(3) = 6 + 12 + 18 = 36</code>.<br>• <code>DoF = 6(14 − 1 − 18) + 36 = 6(−5) + 36 = −30 + 36 = <strong>6 DoF</strong></code>.",
      "answerAr": "<strong>(أ) المفصل النصفي:</strong> <code>M = 3(3) − 2(3) − 1 = <strong>2</strong></code> (وبالصيغة العامة: <code>3(−1) + 5 = <strong>2</strong></code>).<br><strong>(ب) منصة ستيوارت (m=6):</strong> <code>DoF = 6(14−1−18) + (6+12+18) = −30 + 36 = <strong>6 DoF</strong></code>.",
      "backup": true
    },
    {
      "id": "itr-sh2-all",
      "source": "ITR Sheet 2 (Official Key)",
      "examGroup": "📝 Ch. 1–2 & Labs Extras (Relevant)",
      "lecture": "Lec 1: Intro, Components & Configs",
      "type": "Theory / Definitions",
      "topic": "Software Groups & 8 Official Definitions",
      "shortLabel": "Sheet 2: 3 Software Groups & 8 Official Robotics Definitions",
      "question": "<strong>ITR Sheet 2 (Official Key):</strong> State the <strong>3 groups of robot software programs</strong>, and define: Links, Joints, DoF, Workspace, Wrist Roll, Transducers, Sensors, and Actuators.",
      "questionAr": "<strong>شيت 2 (الحل الرسمي):</strong> اذكر <strong>مجموعات البرامج الثلاث</strong> في الروبوت، وعرّف: الروابط، المفاصل، درجات الحرية، فضاء العمل، Wrist Roll، المحولات، الحساسات، والمشغلات.",
      "answer": "<strong>3 Software Program Groups:</strong> (1) <strong>Operating System</strong> (operates the processor), (2) <strong>Main Robotic Functionality Program</strong> (calculates required motions), (3) <strong>Application-Oriented Routines</strong> (task-specific programs).<br><strong>8 Official Definitions:</strong><br>• <em>Links:</em> Rigid structural members forming the robot arm.<br>• <em>Joints:</em> Movable connections between links enabling relative motion.<br>• <em>DoF:</em> Number of independent motions/axes a robot can perform.<br>• <em>Workspace:</em> Total 3D region reachable by the end effector.<br>• <em>Wrist Roll:</em> Rotation of the wrist mechanism about the arm axis.<br>• <em>Transducers:</em> Devices converting one form of energy into another (umbrella for both sensors &amp; actuators).<br>• <em>Sensors:</em> Devices detecting physical quantities and converting them to signals for the controller.<br>• <em>Actuators:</em> Devices converting power &amp; control signals into physical joint motion.",
      "answerAr": "<strong>مجموعات البرامج الـ 3:</strong> (1) نظام التشغيل، (2) برنامج الوظائف الأساسية لحساب الحركة، (3) برامج التطبيقات الخاصة بالمهمة.<br><strong>التعريفات الـ 8:</strong> الروابط (الأجزاء الصلبة للذراع)، المفاصل (الوصلات المتحركة)، درجات الحرية (الحركات المستقلة)، فضاء العمل (الحيز الذي تصله الأداة)، Wrist Roll (دوران المعصم حول محور الذراع)، المحولات (تحويل الطاقة)، الحساسات (قياس البيئة وإرسال إشارات للمتحكم)، والمشغلات (تحويل الأوامر لحركة فعلية).",
      "backup": false
    },
    {
      "id": "itr-sh3-q123",
      "source": "ITR Sheet 3 · Q1–Q3 (Official Key)",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 10 (ITR): Extended Sensors",
      "type": "Theory / Short Answer",
      "topic": "End-Effector & Range Sensors",
      "shortLabel": "Sheet 3 Q1–Q3: Ultrasonic, LiDAR & 6 End-Effector Sensors",
      "question": "<strong>ITR Sheet 3 (Q1–Q3 · Official Key):</strong> (1) Which sensor measures non-contact distance using sound waves? (2) Which uses laser light for high-resolution range? (3) List <strong>6 sensors</strong> used to measure end-effector position, velocity, and acceleration.",
      "questionAr": "<strong>شيت 3 (س1–س3 · الحل الرسمي):</strong> (1) أي حساس يقيس المسافة بدون تلامس بالموجات الصوتية؟ (2) وأيها بالليزر؟ (3) اذكر <strong>6 حساسات</strong> لقياس موضع وسرعة وتسارع الأداة الطرفية.",
      "answer": "<strong>Q1:</strong> <strong>Ultrasonic Sensor</strong> (non-contact distance via sound echo).<br><strong>Q2:</strong> <strong>LiDAR</strong> (Laser Imaging, Detection, and Ranging — high-resolution laser ToF).<br><strong>Q3 (6 End-Effector Sensors):</strong> (1) <strong>Encoders</strong>, (2) <strong>IMUs</strong> (accelerometers + gyroscopes), (3) <strong>Force/Torque Sensors</strong>, (4) <strong>Laser Rangefinders</strong>, (5) <strong>PSDs</strong> (Position Sensitive Detectors), (6) <strong>Hall Effect Sensors</strong>.",
      "answerAr": "<strong>س1:</strong> الألتراسونيك (Ultrasonic). <strong>س2:</strong> الليدار (LiDAR).<br><strong>س3 (الـ 6 حساسات):</strong> (1) الإنكودرز، (2) وحدات IMU، (3) حساسات القوة/العزم، (4) مقاييس المدى بالليزر، (5) حساسات PSD، (6) حساسات Hall Effect.",
      "backup": true
    },
    {
      "id": "itr-sh3-q47",
      "source": "ITR Sheet 3 · Q4–Q7 & Lect 3",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 2: Specs, Workspace & Frames",
      "type": "Design / Workspace",
      "topic": "Workspace Shapes (2D & 3D)",
      "shortLabel": "Sheet 3 Q4–Q7: Workspaces of PPP, RPP, RPR, RRR, 2D P-P & R-P",
      "question": "<strong>ITR Sheet 3 (Q4–Q7) &amp; Lect 3:</strong> Identify the workspace shapes of: (a) 3D PPP, (b) RPP, (c) RPR, (d) RRR, (e) RPP+R, (f) 2D P–P, and (g) 2D R–P manipulators.",
      "questionAr": "<strong>شيت 3 (س4–س7) ومحاضرة 3:</strong> حدّد شكل فضاء العمل (Workspace) لكل من: PPP وRPP وRPR وRRR وRPP+R و2D P-P و2D R-P.",
      "answer": "• <strong>PPP (Cartesian):</strong> 3D rectangular box.<br>• <strong>RPP (Cylindrical):</strong> Hollow cylinder (inner dead zone due to min radius).<br>• <strong>RPR (Cylindrical + Pitch):</strong> Hollow cylinder with spherical top dome.<br>• <strong>RRR (Articulated):</strong> Hollow partial sphere (complex inner/outer shells).<br>• <strong>RPP+R (Cylindrical + Wrist Roll):</strong> Hollow cylinder (wrist roll adds orientation, not extra position volume).<br>• <strong>2D P–P (Lect 3 p.19):</strong> Shaded 2D rectangle.<br>• <strong>2D R–P (Lect 3 p.20):</strong> 2D annular circular sector (fan/wedge slice).",
      "answerAr": "• <code>PPP</code>: صندوق مستطيل · <code>RPP</code>: أسطوانة مجوفة · <code>RPR</code>: أسطوانة مجوفة بقبة كروية علوية · <code>RRR</code>: كرة جزئية مجوفة · <code>RPP+R</code>: أسطوانة مجوفة · <code>2D P-P</code>: مستطيل مظلل · <code>2D R-P</code>: قطاع دائري حلقي.",
      "backup": true
    },
    {
      "id": "itr-sh4-q12",
      "source": "ITR Sheet 4 · Q1 & Q2",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 10 (ITR): Extended Sensors",
      "type": "Calculation / Sensors",
      "topic": "Sensor Classification & Linear Potentiometer",
      "shortLabel": "Sheet 4 Q1–Q2: 4 Classification Bases & Linear Pot (V_0 = 1.5 V)",
      "question": "<strong>ITR Sheet 4 (Q1 &amp; Q2):</strong> (Q1) List the 4 main bases for classifying sensors. (Q2) A linear potentiometer has total length <code>L = 3.0 in</code>, total resistance <code>R<sub>T</sub> = 5 kΩ</code>, and supply <code>V<sub>T</sub> = 5 V</code>. Find the output voltage <code>V<sub>0</sub></code> at wiper displacement <code>x = 0.9 in</code>.",
      "questionAr": "<strong>شيت 4 (س1 و س2):</strong> (1) اذكر الأسس الأربعة لتصنيف الحساسات. (2) مقاومة خطية طولها <code>3.0 in</code> ومقاومتها <code>5 kΩ</code> وجهدها <code>5 V</code>، احسب جهد الخرج عند <code>x = 0.9 in</code>.",
      "answer": "<strong>Q1 (4 Bases):</strong> (1) Operating Principle (resistive, capacitive, inductive, optical), (2) Measured Quantity (position, force, temp, range), (3) Output Signal (Analog vs. Digital), (4) Application / Frame (Proprioceptive/Internal vs. Exteroceptive/External; Contact vs. Non-Contact).<br><strong>Q2 Calculation:</strong> <code>V<sub>0</sub> = V<sub>T</sub> × (x / L) = 5 × (0.9 / 3.0) = 5 × 0.3 = <strong>1.5 V</strong></code> (resistance ratio cancels <code>R<sub>T</sub></code> directly).",
      "answerAr": "<strong>س1:</strong> مبدأ العمل، الكمية المقاسة، نوع الإشارة (تناظري/رقمي)، والتطبيق (داخلي/خارجي أو تلامسي/غير تلامسي).<br><strong>س2:</strong> <code>V<sub>0</sub> = 5 × (0.9 / 3.0) = <strong>1.5 V</strong></code>.",
      "backup": true
    },
    {
      "id": "itr-sh4-q34",
      "source": "ITR Sheet 4 · Q3 & Q4",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 10 (ITR): Extended Sensors",
      "type": "Calculation / Sensors",
      "topic": "Strain Gauge & Wheatstone Bridge",
      "shortLabel": "Sheet 4 Q3–Q4: Wheatstone Strain Gauge (ΔR = 1.155 Ω)",
      "question": "<strong>ITR Sheet 4 (Q3 &amp; Q4):</strong> (Q3) Explain how a strain gauge measures strain using a Wheatstone bridge. (Q4) A strain gauge has <code>R = 110 Ω</code>, Gauge Factor <code>GF = 2.1</code>, and experiences strain <code>ε = 0.005</code>. Calculate the change in resistance <code>ΔR</code>.",
      "questionAr": "<strong>شيت 4 (س3 و س4):</strong> (3) اشرح كيف يقيس مقياس الانفعال التشوه باستخدام قنطرة ويتستون. (4) مقياس انفعال <code>R=110 Ω</code> و<code>GF=2.1</code> وانفعال <code>ε=0.005</code>، احسب <code>ΔR</code>.",
      "answer": "<strong>Q3:</strong> Stretching/compressing the bonded foil alters resistance according to <code>ΔR/R = GF · ε</code>; placing the gauge in a quarter Wheatstone bridge converts tiny resistance changes into a measurable differential output voltage <code>V<sub>out</sub> ≈ (V<sub>in</sub> / 4) · GF · ε</code>.<br><strong>Q4 Calculation:</strong> <code>ΔR = R × GF × ε = 110 × 2.1 × 0.005 = <strong>1.155 Ω</strong></code>.",
      "answerAr": "<strong>س3:</strong> تغير الطول يغير المقاومة حسب <code>ΔR/R = GF·ε</code> وقنطرة ويتستون تحوّل التغير الصغير إلى جهد قابل للقياس <code>V<sub>out</sub> ≈ (V<sub>in</sub>/4)·GF·ε</code>.<br><strong>س4:</strong> <code>ΔR = 110 × 2.1 × 0.005 = <strong>1.155 Ω</strong></code>.",
      "backup": true
    },
    {
      "id": "itr-sh4-q567",
      "source": "ITR Sheet 4 · Q5, Q6 & Q7",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 10 (ITR): Extended Sensors",
      "type": "Calculation / Sensors",
      "topic": "Hooke's Law, Pressure Force & Ultrasonic",
      "shortLabel": "Sheet 4 Q5–Q7: Stress (105 MPa), Force (6 N) & Ultrasonic (17.15 cm)",
      "question": "<strong>ITR Sheet 4 (Q5, Q6 &amp; Q7):</strong><br>(Q5) A steel robotic arm (<code>E = 210 GPa</code>) undergoes strain <code>ε = 500 µε</code>. Find stress <code>σ</code>.<br>(Q6) Pressure <code>P = 120 kPa</code> acts over area <code>A = 50 mm²</code>. Find force <code>F</code>.<br>(Q7) Ultrasonic pulse round-trip time is <code>t = 1000 µs</code> (<code>v = 343 m/s</code>). Find distance <code>d</code>.",
      "questionAr": "<strong>شيت 4 (س5 و س6 و س7):</strong> (5) احسب الإجهاد لذراع فولاذي (<code>E=210 GPa, ε=500 µε</code>). (6) احسب القوة لضغط <code>120 kPa</code> على مساحة <code>50 mm²</code>. (7) احسب المسافة لحساس ألتراسونيك زمنه <code>1000 µs</code>.",
      "answer": "<strong>Q5 (Hooke's Law):</strong> <code>ε = 500 × 10<sup>−6</sup> = 5 × 10<sup>−4</sup></code> ⇒ <code>σ = E · ε = (210 × 10<sup>9</sup>)(5 × 10<sup>−4</sup>) = <strong>105 MPa</strong></code>.<br><strong>Q6 (Force from Pressure):</strong> <code>A = 50 mm² = 50 × 10<sup>−6</sup> m²</code> ⇒ <code>F = P · A = (120 × 10<sup>3</sup>)(50 × 10<sup>−6</sup>) = <strong>6 N</strong></code>.<br><strong>Q7 (Ultrasonic):</strong> <code>t = 1000 µs = 10<sup>−3</sup> s</code> ⇒ <code>d = (v · t) / 2 = (343 × 10<sup>−3</sup>) / 2 = <strong>0.1715 m = 17.15 cm</strong></code>.",
      "answerAr": "<strong>س5:</strong> <code>σ = 210×10⁹ × 500×10⁻⁶ = <strong>105 MPa</strong></code>.<br><strong>س6:</strong> <code>F = 120,000 × 50×10⁻⁶ = <strong>6 N</strong></code>.<br><strong>س7:</strong> <code>d = (343 × 0.001) / 2 = <strong>17.15 cm</strong></code>.",
      "backup": true
    },
    {
      "id": "itr-sh4-q8",
      "source": "ITR Sheet 4 · Q8 (Official Key)",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 10 (ITR): Extended Sensors",
      "type": "Calculation / Sensors",
      "topic": "Rotary Potentiometer",
      "shortLabel": "Sheet 4 Q8 (Official): Rotary Pot 300° (θ = 120°, 40%)",
      "question": "<strong>ITR Sheet 4 (Q8 · Official Solution):</strong> A rotary potentiometer has <code>R = 10 kΩ</code>, supply <code>V<sub>in</sub> = 5 V</code>, and maximum rotation angle <code>300°</code>. If the measured output voltage is <code>V<sub>out</sub> = 2 V</code>, find the shaft angle <code>θ</code> and percentage of total range.",
      "questionAr": "<strong>شيت 4 (س8 · الحل الرسمي):</strong> مقاومة دوارة <code>10 kΩ</code> وجهد <code>5 V</code> ومدى دوران <code>300°</code>، إذا كان الخرج <code>2 V</code> فأوجد الزاوية <code>θ</code> ونسبتها المئوية من المدى.",
      "answer": "• Fraction of range = <code>V<sub>out</sub> / V<sub>in</sub> = 2 / 5 = 0.40 = <strong>40%</strong></code>.<br>• Shaft Angle: <code>θ = 0.40 × 300° = <strong>120°</strong></code>.",
      "answerAr": "• النسبة المئوية = <code>2 / 5 = <strong>40%</strong></code>.<br>• الزاوية = <code>0.40 × 300° = <strong>120°</strong></code>.",
      "backup": true
    },
    {
      "id": "itr-sh4-q9",
      "source": "ITR Sheet 4 · Q9 (Official Key)",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 10 (ITR): Extended Sensors",
      "type": "Calculation / Sensors",
      "topic": "Pressure Sensor Sensitivity",
      "freq": "Typo Alert",
      "shortLabel": "Sheet 4 Q9 (Official): Pressure Sensitivity -> 20 kPa & 200 N",
      "question": "<strong>ITR Sheet 4 (Q9 · Official Solution):</strong> A pressure sensor has sensitivity <code>5 mV/kPa</code> and senses pressure over an area <code>A = 0.01 m²</code>. Given an output voltage <code>V<sub>out</sub> = 100 mV</code>, calculate the applied pressure <code>P</code> and total force <code>F</code>.",
      "questionAr": "<strong>شيت 4 (س9 · الحل الرسمي):</strong> حساس ضغط حساسيته <code>5 mV/kPa</code> يعمل على مساحة <code>0.01 m²</code> ويعطي خرجاً <code>100 mV</code>. احسب الضغط <code>P</code> والقوة <code>F</code>.",
      "answer": "• <code>P = V<sub>out</sub> / Sensitivity = 100 mV / (5 mV/kPa) = <strong>20 kPa = 20,000 Pa</strong></code>.<br>• <code>F = P × A = 20,000 Pa × 0.01 m² = <strong>200 N</strong></code>.",
      "answerAr": "• الضغط <code>P = 100 / 5 = <strong>20 kPa</strong></code>.<br>• القوة <code>F = 20,000 × 0.01 = <strong>200 N</strong></code>.",
      "note": {
        "en": "Printed Sheet 4 Typo Catch: The printed Q9 question stem accidentally omitted 'V_out = 100 mV', which IS explicitly used on the first line of the official solution key!",
        "ar": "تنبيه مهم: نص سؤال 9 المطبوع نسي كتابة معطى <code>V_out = 100 mV</code> رغم أنه مستخدم في الحل الرسمي للشيت!"
      },
      "backup": true
    },
    {
      "id": "itr-lec6-lidar-us",
      "source": "ITR Lect 6 (Slides 8 & 15) & Lec 5",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 10 (ITR): Extended Sensors",
      "type": "Calculation / Sensors",
      "topic": "LiDAR, Ultrasonic & Gripper Force",
      "shortLabel": "Lect 5–6 Worked: LiDAR (1.2 m), Ultrasonic (4.2875 m) & Gripper (50 N)",
      "question": "<strong>ITR Lectures 5–6 Worked Numericals:</strong> (a) LiDAR pulse round-trip time <code>T = 8 ns</code> (<code>c = 0.3 m/ns</code>) — find one-way distance; (b) Ultrasonic round-trip time <code>T = 0.025 s</code> (<code>v = 343 m/s</code>) — find distance; (c) Gripper pressure <code>50 kPa</code> on area <code>10 cm²</code> — find gripping force.",
      "questionAr": "<strong>مسائل محاضرتي 5 و6:</strong> (أ) ليدار زمنه <code>8 ns</code>، (ب) ألتراسونيك زمنه <code>0.025 s</code>، (ج) قابض ضغطه <code>50 kPa</code> ومساحته <code>10 cm²</code>.",
      "answer": "<strong>(a) LiDAR:</strong> <code>D = (0.3 m/ns × 8 ns) / 2 = 2.4 / 2 = <strong>1.2 m</strong></code>.<br><strong>(b) Ultrasonic:</strong> <code>D = 0.5 × 0.025 × 343 = <strong>4.2875 m</strong></code>.<br><strong>(c) Gripper Force:</strong> <code>A = 10 cm² = 0.001 m²</code> ⇒ <code>F = 50,000 × 0.001 = <strong>50 N</strong></code>.",
      "answerAr": "<strong>(أ) ليدار:</strong> <code><strong>1.2 m</strong></code> · <strong>(ب) ألتراسونيك:</strong> <code><strong>4.2875 m</strong></code> · <strong>(ج) قوة القابض:</strong> <code><strong>50 N</strong></code>.",
      "backup": true
    },
    {
      "id": "itr-sh5-q1",
      "source": "ITR Sheet 5 · Q1 (Official Key)",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "type": "Calculation / Encoder-Gear",
      "topic": "Wheel Motion + Encoder + Gearbox",
      "shortLabel": "Sheet 5 Q1 (Official): d=10cm, 200 PPR, 5:1, D=2m -> 6370 pulses, 6.37 s",
      "question": "<strong>ITR Sheet 5 (Q1 · Official Solution):</strong> A mobile robot wheel has diameter <code>d = 10 cm</code>, motor encoder <code>200 PPR</code>, gear reduction <code>GR = 5:1</code>, and motor speed <code>300 RPM</code>. Find the encoder pulses and travel time <code>T</code> to move <code>D = 2 m</code>.",
      "questionAr": "<strong>شيت 5 (س1 · الحل الرسمي):</strong> عجلة روبوت قطرها <code>10 cm</code>، إنكودر <code>200 PPR</code>، جيربوكس <code>5:1</code>، سرعة الموتور <code>300 RPM</code>. احسب عدد النبضات والزمن لقطع مسافة <code>2 m</code>.",
      "answer": "1) Circumference: <code>C = π d = 3.14 × 0.10 = 0.314 m</code>.<br>2) Wheel revs: <code>N<sub>w</sub> = 2 / 0.314 = 6.37 rev</code> (exact <code>6.366</code>).<br>3) Motor revs: <code>N<sub>m</sub> = 6.37 × 5 = 31.85 rev</code> (exact <code>31.831</code>).<br>4) Encoder Pulses: <code>31.85 × 200 = <strong>6,370 pulses</strong></code> (exact <code>6,366 pulses</code>).<br>5) Time: <code>T = (31.85 / 300) × 60 = <strong>6.37 s</strong></code>.",
      "answerAr": "المحيط <code>0.314 m</code> ← لفات العجلة <code>6.37</code> ← لفات الموتور <code>31.85</code> ← النبضات = <strong>6,370 نبضة</strong> (دقيقاً 6,366) ← الزمن = <strong>6.37 ثانية</strong>.",
      "backup": true
    },
    {
      "id": "itr-sh5-q2",
      "source": "ITR Sheet 5 · Q2 (Official Key)",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "type": "Calculation / Encoder-Gear",
      "topic": "Robotic Joint Rotation + Arc Length",
      "shortLabel": "Sheet 5 Q2 (Official): Joint 90°, GR=50:1, 500 PPR -> 6250 pulses, 5 s, 0.785 m",
      "question": "<strong>ITR Sheet 5 (Q2 · Official Solution):</strong> A robotic joint (link length <code>L = 0.5 m</code>) has gear ratio <code>50:1</code>, motor encoder <code>500 PPR</code>, and motor speed <code>150 RPM</code>. To rotate the joint by <code>θ = 90°</code>, calculate: (a) encoder pulses, (b) motion time <code>T</code>, and (c) end-effector arc distance <code>s</code>.",
      "questionAr": "<strong>شيت 5 (س2 · الحل الرسمي):</strong> مفصل روبوت طول ذراعه <code>0.5 m</code>، نسبة تروس <code>50:1</code>، إنكودر <code>500 PPR</code>، سرعة الموتور <code>150 RPM</code>. لتدوير المفصل <code>90°</code> احسب النبضات والزمن وطول القوس.",
      "answer": "1) Joint revs: <code>N<sub>joint</sub> = 90° / 360° = 0.25 rev</code>.<br>2) Motor revs: <code>N<sub>m</sub> = 0.25 × 50 = 12.5 rev</code>.<br>3) Pulses: <code>12.5 × 500 = <strong>6,250 pulses</strong></code>.<br>4) Time: <code>T = (12.5 / 150) × 60 = <strong>5 s</strong></code>.<br>5) Arc length: <code>s = L · θ<sub>rad</sub> = 0.5 × (π / 2) = <strong>0.785 m</strong></code>.",
      "answerAr": "لفات المفصل <code>0.25</code> ← لفات الموتور <code>12.5</code> ← النبضات = <strong>6,250 نبضة</strong> ← الزمن = <strong>5 ثوانٍ</strong> ← القوس = <strong>0.785 م</strong>.",
      "backup": true
    },
    {
      "id": "itr-sh5-q3",
      "source": "ITR Sheet 5 · Q3",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "type": "Calculation / Encoder-Gear",
      "topic": "Joint 45° + Chord vs Arc",
      "shortLabel": "Sheet 5 Q3: Joint 45°, GR=100:1, 360 PPR -> 4500 pulses, 8.33 s, chord 0.2296 m",
      "question": "<strong>ITR Sheet 5 (Q3):</strong> A robot arm link (<code>L = 0.3 m</code>) uses <code>GR = 100:1</code>, <code>360 PPR</code> encoder, and motor speed <code>90 RPM</code>. To rotate <code>θ = 45°</code>, find encoder pulses, time <code>T</code>, straight-line chord distance, and arc distance.",
      "questionAr": "<strong>شيت 5 (س3):</strong> ذراع طوله <code>0.3 m</code> بنسبة تروس <code>100:1</code> وإنكودر <code>360 PPR</code> وسرعة <code>90 RPM</code>. لتدويره <code>45°</code> احسب النبضات والزمن والوتر وطول القوس.",
      "answer": "• <code>N<sub>joint</sub> = 45/360 = 0.125 rev</code> ⇒ <code>N<sub>m</sub> = 0.125 × 100 = 12.5 rev</code>.<br>• <strong>Pulses:</strong> <code>12.5 × 360 = <strong>4,500 pulses</strong></code>.<br>• <strong>Time:</strong> <code>T = (12.5 / 90) × 60 = <strong>8.33 s</strong></code>.<br>• <strong>Straight Chord:</strong> <code>2L sin(θ/2) = 2(0.3) sin(22.5°) = <strong>0.2296 m</strong></code>.<br>• <strong>Arc Length:</strong> <code>s = 0.3 × (π/4) = <strong>0.2356 m</strong></code>.",
      "answerAr": "لفات الموتور <code>12.5</code> ← النبضات = <strong>4,500 نبضة</strong> ← الزمن = <strong>8.33 ثانية</strong> ← الوتر = <strong>0.2296 م</strong> ← القوس = <strong>0.2356 م</strong>.",
      "backup": true
    },
    {
      "id": "itr-sh5-q45",
      "source": "ITR Sheet 5 · Q4 & Q5",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "type": "Calculation / Encoder-Gear",
      "topic": "Forward & Reverse Encoder Calculations",
      "shortLabel": "Sheet 5 Q4–Q5: 382 pulses (Q4) & Reverse Distance 23.04 cm (Q5)",
      "question": "<strong>ITR Sheet 5 (Q4 &amp; Q5):</strong><br>(Q4) Wheel <code>d = 5 cm</code>, <code>GR = 20:1</code>, <code>3 PPR</code> encoder, distance <code>D = 1 m</code> — find motor revolutions and pulses.<br>(Q5) Encoder has <code>11 slots/rev</code>, <code>GR = 30:1</code>, counted <code>121 pulses</code> — find wheel revolutions, and distance traveled if wheel <code>d = 20 cm</code>.",
      "questionAr": "<strong>شيت 5 (س4 و س5):</strong> (4) عجلة <code>d=5 cm</code>، <code>GR=20:1</code>، <code>3 PPR</code>، مسافة <code>1 m</code>: احسب لفات الموتور والنبضات. (5) إنكودر <code>11 شقاً</code>، <code>GR=30:1</code>، عدّ <code>121 نبضة</code>: احسب لفات العجلة والمسافة لقطر <code>20 cm</code>.",
      "answer": "<strong>Q4:</strong> <code>C = π(0.05) = 0.15708 m</code> ⇒ <code>N<sub>w</sub> = 1 / 0.15708 = 6.366 rev</code> ⇒ <code>N<sub>m</sub> = 6.366 × 20 = <strong>127.32 motor rev</strong></code> ⇒ <code>Pulses = 127.32 × 3 = <strong>382 pulses</strong></code>.<br><strong>Q5 (Reverse):</strong> <code>N<sub>m</sub> = 121 / 11 = 11 motor rev</code> ⇒ <code>N<sub>w</sub> = 11 / 30 = <strong>0.3667 wheel rev</strong></code> ⇒ <code>D = 0.3667 × π(20 cm) = <strong>23.04 cm</strong></code>.",
      "answerAr": "<strong>س4:</strong> <code><strong>127.32 لفة موتور</strong></code> و<code><strong>382 نبضة</strong></code>.<br><strong>س5 (عكسي):</strong> لفات الموتور <code>11</code> ← لفات العجلة <code><strong>0.3667</strong></code> ← المسافة <code><strong>23.04 cm</strong></code>.",
      "backup": true
    },
    {
      "id": "itr-sh5-q6",
      "source": "ITR Sheet 5 · Q6",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "type": "Calculation / Encoder-Gear",
      "topic": "Wheel Diameter Figure Mismatch",
      "freq": "Typo Alert",
      "shortLabel": "Sheet 5 Q6: d=80cm, GR=40:1, 3 PPR, D=6m -> 286–287 pulses",
      "question": "<strong>ITR Sheet 5 (Q6):</strong> A robot wheel has diameter <code>d = 80 cm</code>, <code>GR = 40:1</code>, and <code>3 PPR</code> encoder. Find motor revolutions and encoder pulses to travel <code>D = 6 m</code>.",
      "questionAr": "<strong>شيت 5 (س6):</strong> عجلة قطرها <code>80 cm</code>، نسبة تروس <code>40:1</code>، إنكودر <code>3 PPR</code>. احسب لفات الموتور والنبضات لقطع <code>6 m</code>.",
      "answer": "• <code>C = π(0.80) = 2.5133 m</code> ⇒ <code>N<sub>w</sub> = 6 / 2.5133 = 2.387 rev</code>.<br>• <code>N<sub>m</sub> = 2.387 × 40 = <strong>95.49 motor rev</strong></code>.<br>• <code>Pulses = 95.49 × 3 = <strong>286–287 pulses</strong></code>.",
      "answerAr": "المحيط <code>2.513 m</code> ← لفات الموتور <code><strong>95.49 لفة</strong></code> ← النبضات <code><strong>286–287 نبضة</strong></code>.",
      "note": {
        "en": "Figure Mismatch Catch: The stock clip-art beside Q6 shows r = 0.3 m (d = 60 cm), contradicting the text 'd = 80 cm'. If solved using d = 60 cm: N_m = 127.32 rev and Pulses = 382.",
        "ar": "تنبيه: الصورة المصاحبة للسؤال مكتوب عليها <code>r = 0.3m</code> (أي <code>d=60cm</code>) بعكس النص <code>d=80cm</code>؛ لو حُسبت بـ 60cm تعطي 127.32 لفة و382 نبضة."
      },
      "backup": true
    },
    {
      "id": "itr-sh5-q7",
      "source": "ITR Sheet 5 · Q7",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "type": "Calculation / Encoder-Gear",
      "topic": "Follower-Wheel Cutter Resolution",
      "shortLabel": "Sheet 5 Q7: Cutter d=2cm, 1000 PPR, L=30cm -> 0.06283 mm/pulse, 4775 pulses",
      "question": "<strong>ITR Sheet 5 (Q7):</strong> A follower-wheel material cutter uses a wheel of diameter <code>d = 2 cm</code> directly attached to a <code>1000 PPR</code> encoder to cut strips of length <code>L = 30 cm</code>. Find: linear resolution, angular resolution, pulses/cm, cm/rev, total pulses, and wheel revolutions.",
      "questionAr": "<strong>شيت 5 (س7):</strong> عجلة قياس قطرها <code>2 cm</code> متصلة مباشرة بإنكودر <code>1000 PPR</code> لقص شرائط طولها <code>30 cm</code>. احسب الدقة الخطية والزاوية وعدد النبضات/سم والنبضات الكلية واللفات.",
      "answer": "• <strong>Circumference (cm/rev):</strong> <code>C = π(2) = <strong>6.283 cm/rev</strong></code>.<br>• <strong>Linear Resolution:</strong> <code>62.83 mm / 1000 = <strong>0.06283 mm/pulse</strong></code>.<br>• <strong>Angular Resolution:</strong> <code>360° / 1000 = <strong>0.36°/pulse</strong></code>.<br>• <strong>Pulses per cm:</strong> <code>1000 / 6.283 = <strong>159.15 pulses/cm</strong></code>.<br>• <strong>Revolutions for 30 cm:</strong> <code>30 / 6.283 = <strong>4.775 rev</strong></code>.<br>• <strong>Total Pulses for 30 cm:</strong> <code>4.775 × 1000 = <strong>4,775 pulses</strong></code>.",
      "answerAr": "المحيط <code>6.283 cm/rev</code> · الدقة الخطية <code>0.06283 mm/pulse</code> · الزاوية <code>0.36°/pulse</code> · <code>159.15 نبضة/سم</code> · للـ 30 سم: <strong>4.775 لفة</strong> و<strong>4,775 نبضة</strong>.",
      "backup": true
    },
    {
      "id": "itr-sh5-q8",
      "source": "ITR Sheet 5 · Q8",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "type": "Calculation / Design Feasibility",
      "topic": "Motor RPM Limit Catch!",
      "freq": "🔥 Design Feasibility Trap",
      "shortLabel": "Sheet 5 Q8: 5730 RPM > 3000 RPM Motor Limit! (v_max = 0.524 m/s)",
      "question": "<strong>ITR Sheet 5 (Q8 · Design Feasibility Catch!):</strong> A robot must move <code>D = 5 m</code> at velocity <code>v = 1 m/s</code> using wheel <code>d = 10 cm</code>, <code>500 PPR</code> encoder, <code>GR = 30:1</code>, and a motor rated at <strong><code>3000 RPM</code></strong>. Check if this design is feasible, find total pulses for 5 m, and determine the maximum feasible speed or required gear ratio.",
      "questionAr": "<strong>شيت 5 (س8 · فخ قابلية التصميم!):</strong> روبوت مطلوب تحريكه <code>5 m</code> بسرعة <code>1 m/s</code> بعجلة <code>10 cm</code> وإنكودر <code>500 PPR</code> وتروس <code>30:1</code> وموتور أقصى سرعته <strong><code>3000 RPM</code></strong>. تحقق من إمكانية التصميم واحسب النبضات.",
      "answer": "1) Required wheel speed: <code>C = π(0.10) = 0.31416 m</code> ⇒ <code>ω<sub>w</sub> = (1 / 0.31416) × 60 = <strong>190.99 RPM</strong></code>.<br>2) Required motor speed: <code>ω<sub>m</sub> = 190.99 × 30 = <strong>5,730 RPM &gt; 3,000 RPM limit!</strong></code> ⇒ <strong>NOT FEASIBLE with current hardware!</strong><br>3) Fixes: Either reduce gear ratio to <strong><code>GR ≤ 3000 / 190.99 = 15.71:1</code></strong> (or use a larger wheel), OR accept max speed with 30:1: <code>v<sub>max</sub> = (3000/30)/60 × 0.31416 = <strong>0.524 m/s</strong></code>.<br>4) Total pulses for <code>D = 5 m</code> (at 30:1): <code>(5 / 0.31416) × 30 × 500 = <strong>238,732 pulses</strong></code>.",
      "answerAr": "سرعة العجلة المطلوبة <code>190.99 RPM</code> ⇐ سرعة الموتور المطلوبة <code><strong>5,730 RPM</strong></code> وهي <strong>أكبر من حد الموتور (3000 RPM)</strong> فالتصميم غير ممكن! الحل: تقليل الجيربوكس إلى <code>GR ≤ 15.71:1</code>، أو أقصى سرعة ممكنة حالياً = <code><strong>0.524 m/s</strong></code>. وإجمالي النبضات لـ 5 م = <strong>238,732 نبضة</strong>.",
      "backup": true
    },
    {
      "id": "itr-lec9-compound",
      "source": "ITR Lect 9 Slide 16 & Board Ex 5",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "type": "Calculation / Gears",
      "topic": "Compound 4-Gear Trains",
      "shortLabel": "Lect 9 Gears: Slide 16 (GR=0.75) & Board Ex 5 (GR=1/4)",
      "question": "<strong>ITR Lect 9 Gear Train Problems:</strong><br>(a) Slide 16: Gear A (100T, 100 rpm CCW, 12 Nm) drives B (25T); C (50T, on B's shaft) drives D (150T). Find GR, output speed/direction &amp; output torque.<br>(b) Board Ex 5: 10T→20T coupled with 80T→10T, input 100 rpm &amp; 10 Nm. Find GR, output speed &amp; torque.",
      "questionAr": "<strong>مسائل التروس المركبة (محاضرة 9 والسبورة):</strong> (أ) <code>A=100→B=25</code> و<code>C=50→D=150</code> بدخل <code>100 rpm CCW, 12 Nm</code>. (ب) مسألة السبورة <code>10→20 / 80→10</code> بدخل <code>100 rpm, 10 Nm</code>.",
      "answer": "<strong>(a) Slide 16:</strong> <code>GR = (25/100)(150/50) = 0.25 × 3 = <strong>0.75</strong></code>.<br><code>ω<sub>out</sub> = 100 / 0.75 = <strong>133.33 rpm CCW</strong></code> (2 meshes reverse twice = same direction); <code>T<sub>out</sub> = 12 × 0.75 = <strong>9 Nm</strong></code>.<br><strong>(b) Board Ex 5:</strong> <code>GR = (20/10)(10/80) = 2 × (1/8) = <strong>1/4 = 0.25</strong></code>.<br><code>ω<sub>out</sub> = 100 / 0.25 = <strong>400 rpm</strong></code>; <code>T<sub>out</sub> = 10 × 0.25 = <strong>2.5 Nm</strong></code>.",
      "answerAr": "<strong>(أ)</strong> <code>GR = <strong>0.75</strong></code>، السرعة = <strong>133.33 rpm CCW</strong>، العزم = <strong>9 Nm</strong>.<br><strong>(ب)</strong> <code>GR = <strong>0.25</strong></code>، السرعة = <strong>400 rpm</strong>، العزم = <strong>2.5 Nm</strong>.",
      "backup": true
    },
    {
      "id": "itr-lec10-quiz",
      "source": "ITR Lect 10 Board p.4 (3-Point Class Quiz!)",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "type": "Calculation / Class Quiz",
      "topic": "Encoder + Gearbox 3-Pt Quiz",
      "freq": "🔥 Real Class Quiz",
      "shortLabel": "Lect 10 Board p.4 (3-Pt Quiz): 4 PPR, 20:1, d=30cm, D=3.5m -> 297–298 pulses",
      "question": "<strong>ITR Lect 10 Board p. 4 (3-Point Class Quiz):</strong> A wheeled robot has wheel diameter <code>d = 30 cm</code>, a <code>20:1</code> gear reducer (written <code>1:20</code> on board), and a <code>4 pulse/rev</code> motor encoder. How many pulses are counted to move <code>l = 3.5 m</code>?",
      "questionAr": "<strong>كويز السبورة (3 درجات — محاضرة 10 ص4):</strong> روبوت بعجلة قطرها <code>30 cm</code>، مخفض تروس <code>20:1</code> (كُتب <code>1:20</code> على السبورة)، وإنكودر <code>4 نبضات/لفة</code>. احسب عدد النبضات لقطع <code>3.5 m</code>.",
      "answer": "1) <code>C = π d = 3.14 × 30 = 94.2 cm = 0.942 m</code> (exact <code>0.9425 m</code>).<br>2) Wheel revs: <code>N<sub>w</sub> = 3.5 / 0.942 = 3.715 rev</code> (≈ <code>3.72</code>).<br>3) Motor revs (20× faster than wheel): <code>N<sub>m</sub> = 3.715 × 20 = <strong>74.3 rev</strong></code>.<br>4) Pulses: <code>74.3 × 4 = <strong>297–298 pulses</strong></code>.",
      "answerAr": "المحيط <code>94.2 cm</code> ← لفات العجلة <code>3.72</code> ← لفات الموتور <code>74.3</code> ← عدد النبضات = <strong>297–298 نبضة</strong>.",
      "backup": true
    },
    {
      "id": "itr-lec7-actuators",
      "source": "ITR Lect 7 (Actuators)",
      "examGroup": "📦 Backup / Extra (ITR — غير مشروح عند د. طارق)",
      "lecture": "Lec 11 (ITR): Actuators & Motor Circuits",
      "type": "Comparison / Theory",
      "topic": "Hydraulic vs Electric vs Pneumatic",
      "shortLabel": "Lect 7: Hydraulic vs Electric vs Pneumatic & Single/Double-Acting Cylinders",
      "question": "<strong>ITR Lect 7:</strong> Compare <strong>Hydraulic, Electric, and Pneumatic</strong> actuators across power-to-weight ratio, stiffness, need for reduction gears, and cleanliness. Also distinguish <strong>Single-Acting</strong> vs. <strong>Double-Acting</strong> pneumatic cylinders.",
      "questionAr": "<strong>محاضرة 7 (المشغلات):</strong> قارن بين المشغلات <strong>الهيدروليكية والكهربية والهوائية</strong> (نسبة القدرة للوزن، الصلابة، الحاجة للتروس، والنظافة)، وفرّق بين الأسطوانة الهوائية أحادية وثنائية الفعل.",
      "answer": "• <strong>Hydraulic (Oil, <code>F=pA</code>):</strong> Highest power-to-weight, high stiffness, <strong>no reduction gears needed</strong>, but <strong>messy</strong> (leaks, pumps, hoses).<br>• <strong>Electric (Motors):</strong> Medium power-to-weight, <strong>highest precision</strong>, clean &amp; quiet, but <strong>requires reduction gears</strong> for high torque.<br>• <strong>Pneumatic (Air):</strong> Low power-to-weight, <strong>very fast</strong>, clean, but <strong>low stiffness (compliant)</strong> due to compressible air.<br>• <strong>Single-Acting Cylinder:</strong> 1 air port (extends by air) + internal <strong>return spring</strong>.<br>• <strong>Double-Acting Cylinder:</strong> 2 air ports — powered by compressed air in <strong>both</strong> directions.",
      "answerAr": "• <strong>الهيدروليكي:</strong> أعلى قدرة للوزن، بلا تروس، لكنه غير نظيف (تسريب زيت).<br>• <strong>الكهربي:</strong> أعلى دقة ونظافة، لكنه يحتاج تروس تخفيض.<br>• <strong>الهوائي:</strong> الأسرع لكنه قليل الصلابة بسبب انضغاط الهواء.<br>• <strong>أحادية الفعل:</strong> فتحة هواء + زنبرك إرجاع؛ <strong>ثنائية الفعل:</strong> فتحتا هواء للدفع والسحب.",
      "backup": true
    },
    {
      "id": "itr-motor-flyback",
      "source": "Motor_Connections.pdf (pp. 1–11)",
      "examGroup": "🔧 Sections & Labs Practical Bank (Labs 1–9)",
      "lecture": "Sections & Labs 1–9 (Raspberry Pi)",
      "type": "Circuits / Protection",
      "topic": "Inductive Kickback & Freewheeling Diode",
      "shortLabel": "Motor_Connections: BJT Inductive Kickback (V_C = V_DD + 0.7V) & D880",
      "question": "<strong>Motor_Connections.pdf:</strong> Explain mathematically why switching OFF an inductive DC motor with an NPN BJT (e.g., <code>D880</code>) destroys the transistor without a freewheeling diode (<code>1N4004</code>), and state how many diodes are needed to protect a 4-transistor H-Bridge.",
      "questionAr": "<strong>ملف Motor_Connections:</strong> اشرح بالمعادلات لماذا يحترق ترانزستور NPN (مثل <code>D880</code>) عند فصل موتور DC بدون دايود حماية (<code>1N4004</code>)، وكم دايود يلزم لحماية قنطرة H-Bridge.",
      "answer": "• <strong>Without Diode:</strong> Sudden interruption of inductive motor current creates a large reverse EMF <code>V<sub>RM</sub></code> in series with the supply, driving collector voltage to <code><strong>V<sub>C</sub> = V<sub>DD</sub> + V<sub>RM</sub></strong></code> — exceeding the BJT breakdown rating <code>V<sub>CEO</sub></code> and destroying the transistor.<br>• <strong>With Freewheeling Diode (<code>1N4004</code>, cathode to <code>+V<sub>DD</sub></code>, anode to Collector):</strong> Provides a safe circulation path for inductive current, clamping collector voltage at <code><strong>V<sub>C</sub> = V<sub>DD</sub> + 0.7 V</strong></code>.<br>• <strong>H-Bridge Protection:</strong> Requires <strong>4 freewheeling diodes (<code>D1–D4</code>)</strong>, one across each transistor.",
      "answerAr": "• <strong>بدون دايود:</strong> يرتفع جهد المجمع إلى <code><strong>V<sub>C</sub> = V<sub>DD</sub> + V<sub>RM</sub></strong></code> فيتلف الترانزستور.<br>• <strong>بوجود الدايود (معكوساً على التوازي مع الموتور):</strong> يفرّغ تيار الملف ويقيد الجهد بأمان عند <code><strong>V<sub>C</sub> = V<sub>DD</sub> + 0.7V</strong></code>.<br>• <strong>حماية H-Bridge:</strong> تتطلب <strong>4 دايودات (D1–D4)</strong>.",
      "backup": false
    },
    {
      "id": "itr-sec6-mcp3208",
      "source": "new/sec 6.pdf (Slides 6, 12, 17)",
      "examGroup": "🔧 Sections & Labs Practical Bank (Labs 1–9)",
      "lecture": "Sections & Labs 1–9 (Raspberry Pi)",
      "type": "Calculation / Lab Practical",
      "topic": "MCP3208 0xBF0 & Differential Mode",
      "shortLabel": "sec 6.pdf: Decode 0xBF0 (3056 -> 2.463V) & Differential Mode S/D=0",
      "question": "<strong>new/sec 6.pdf (Slides 6, 12 &amp; 17):</strong> (a) An MCP3208 (<code>V<sub>ref</sub> = 3.3V</code>) returns <code>Byte1 = xxxx1011</code> (<code>0x0B</code>) and <code>Byte2 = 11110000</code> (<code>0xF0</code>). Decode the 12-bit value and analog voltage. (b) What does setting <code>SGL/DIFF = 0</code> with <code>D2D1D0 = 000</code> vs <code>001</code> select? (c) What wiring label error exists on Slide 12?",
      "questionAr": "<strong>ملف sec 6.pdf الجديد:</strong> (أ) فك تشفير <code>Byte1=0x0B</code> و<code>Byte2=0xF0</code> واحسب الجهد عند <code>3.3V</code>. (ب) ماذا يعني <code>SGL/DIFF=0</code> مع <code>000</code> و<code>001</code>؟ (ج) ما خطأ الرسم في سلايد 12؟",
      "answer": "<strong>(a) Decode:</strong> <code>((0x0B &amp; 15) &lt;&lt; 8) + 0xF0 = (11 × 256) + 240 = <strong>3056 (0xBF0)</strong></code>.<br>Voltage: <code>V<sub>in</sub> = 3.3 × (3056 / 4095) = <strong>2.463 V</strong></code>.<br><strong>(b) Differential Mode (<code>SGL/DIFF = 0</code>):</strong> <code>000</code> selects <code>CH0 = IN+, CH1 = IN−</code>; <code>001</code> selects <code>CH0 = IN−, CH1 = IN+</code>.<br><strong>(c) Slide 12 Trap:</strong> Mislabels Pin 12 as <code>SDI</code> and Pin 11 as <code>SDO</code> (reversed from Microchip datasheet: Pin 11 = <code>D_IN</code> [MOSI/GPIO10], Pin 12 = <code>D_OUT</code> [MISO/GPIO9]), AND wires the pot to <code>CH0</code> while Slide 20 reads <code>CH4</code>!",
      "answerAr": "<strong>(أ)</strong> <code>11×256 + 240 = <strong>3056 (0xBF0)</strong></code> ⇐ الجهد <code><strong>2.463 V</strong></code>.<br><strong>(ب) الوضع التفاضلي:</strong> <code>000</code> يختار <code>CH0(+), CH1(−)</code> و<code>001</code> يعكسهما.<br><strong>(ج) فخ سلايد 12:</strong> عكس تسمية <code>SDI/SDO</code> على الطرفين 11 و12، وتوصيل المقاومة بـ <code>CH0</code> بينما الكود يقرأ <code>CH4</code>!",
      "backup": false
    }
  ],
  "cheatsheet": [
    {
      "id": "doctor-recording-rules",
      "short": "🎙️ Doctor's Exam Rules",
      "title": "0. 🎙️ Master Exam Policies, GIVEN Matrices & Omissions (Extracted from All 8 Recordings)",
      "titleAr": "0. 🎙️ خلاصة قواعد الامتحان والمحذوفات والمصفوفات المعطاة (من جميع الريكوردات 1–8)",
      "en": "• <strong>GIVEN in Exam (Do NOT Memorize — Lec 4):</strong> Spherical matrix <code>T<sub>sph</sub></code>, <code>RPY</code> matrix, and <code>Euler</code> matrix are <strong>GIVEN</strong>! Focus on understanding how to use them for IK.<br>• <strong>NO Manual Multiplication of Long 4×4 Chains (Lec 3 &amp; 4):</strong> Write each <code>4×4</code> matrix + final ordered symbolic equation (or isolate unknown in Camera chain) and <strong>STOP</strong>!<br>• <strong>Mandatory 4×4 Matrices (Lec 3):</strong> Always use <code>4×4</code> homogeneous matrices (never <code>3×3</code>); ONLY <code>Rot(y)</code>/<code>Rot(o)</code> flips <code>±sin</code> signs.<br>• <strong>Ch. 9 Part 2 Strain Gage Derivations (Lec 6):</strong> Complex equations (Eqs. 9.3–9.36: Gage factor derivation, dynamic bridge, Hooke/rosette stresses) are <strong>read-only / NOT for derivation</strong>! Master ONLY <code>R = ρL/A</code>, Wheatstone balance <code>R<sub>1</sub>/R<sub>2</sub> = R<sub>3</sub>/R<sub>4</sub></code>, Active vs. Passive, 3-wire &amp; Active+Dummy (90° physical mounting). Sensors end at Strain Gages!<br>• <strong>D-H Final Exam Rule (Lec 7 &amp; 8):</strong> Final asks for <strong>Frame Drawing + D-H Table («الرسمة والجدول»)</strong>. Table without drawing = <strong>ZERO</strong>! Follow-through credit applies if table matches YOUR drawing. Self-check: every internal constant &amp; DOF variable MUST appear in table.<br>• <strong>Sections Confirmed Included (Lec 4 &amp; 6):</strong> Sections &amp; Labs are included in Midterm &amp; Final exams.<br>• <strong>Slide Fix (Lec 2):</strong> In <code>q<sub>z</sub>² = 0.5</code>, keep BOTH roots <strong><code>±0.707</code></strong> (slide missed the minus sign!).<br>• <strong>Top Traps:</strong> Welded links = 1 link (Lec 1) · Payload requires task-ability condition (Lec 2) · Frame vs. Point mixed transforms (Lec 3) · Local-axis re-alignment &amp; 2-branch Spherical IK (Lec 4) · LVDT is NOT proximity (Lec 5) · <code>x<sub>2</sub>∥x<sub>3</sub></code> forever &amp; <code>2d<sub>2</sub></code> stacked SCARA (Lec 8).",
      "ar": "• <strong>معطاة (GIVEN) في الامتحان (م4):</strong> مصفوفات <code>Spherical</code> و<code>RPY</code> و<code>Euler</code> معطاة ولا تُحفظ.<br>• <strong>ممنوع ضرب المصفوفات الطويلة يدوياً (م3، م4):</strong> اكتب كل مصفوفة <code>4×4</code> والمعادلة النهائية بالترتيب الصح وقف!<br>• <strong>معادلات Strain Gages في الفصل 9 (م6):</strong> الاستنتاجات والقوانين المعقدة (Eqs. 9.3–9.36) <strong>للعلم فقط وليست للاستنتاج</strong>؛ ركّز على <code>R=ρL/A</code> واتزان ويتستون و3 أسلاك وActive/Dummy بزاوية 90° فيزيائياً. وجزء الـ Sensors ينتهي هنا!<br>• <strong>قانون D-H في الفاينال (م7، م8):</strong> المطلوب <strong>«الرسمة والجدول»</strong>، والجدول بدون رسم = <strong>صفر</strong> (مع التصحيح التتابعي لو الجدول مطابق لرسمتك)، وكل المتغيرات والأطوال الداخلية لازم تظهر في الجدول.<br>• <strong>السكاشن داخلة في الفاينال (م4، م6)</strong> · <strong>تصحيح السلايد (م2):</strong> خذ الجذرين <code>±0.707</code> · <strong>فخ م5:</strong> الـ LVDT ليس Proximity Sensor.",
      "backup": false
    },
    {
      "id": "exam-map",
      "short": "🔥 Exam Pattern & Traps",
      "title": "1. Past Exams Pattern & Top Exam-Day Traps (2022–2026)",
      "titleAr": "1. خريطة الامتحانات المتكررة وأهم الكمائن ليلة الامتحان",
      "en": "Every exam by Dr. Tarek Khedr follows a very consistent pattern:<br>• <strong>Guaranteed Question 1:</strong> Mixed Fixed (x,y,z) + Moving (n,o,a) transformations → matrices, <code>p<sub>new</sub></code> equation, and <code>F<sub>new</sub></code> equation (appeared in <strong>ALL 6 exams!</strong>).<br>• <strong>Guaranteed D-H Question:</strong> Draw frames + D-H table (3R Articulated in Final 2023 &amp; 2025; SCARA in Final 2022; Planar RRP in Mid 2022).<br>• <strong>High-Frequency Theory:</strong> 7 Robot Components, 4 Programming Modes, Configurations &amp; Workspaces, Closed-Loop Feedback Block Diagram.<br>• <strong>High-Frequency Math:</strong> Matrix Inverse <code>T⁻¹</code>, Camera Equation <code><sup>E</sup>T<sub>obj</sub></code>, Cylindrical/Spherical IK (check quadrant!), Cubic &amp; Via-Point Trajectory Planning.",
      "ar": "<strong>أهم 4 كمائن اوعى تقع فيها في الامتحان:</strong><br>1. في التحويلات المختلطة: الثابت (x,y,z) <strong>شمال</strong>، والمتحرك (n,o,a) <strong>يمين</strong>.<br>2. في <code>T⁻¹</code>: ما تنساش <strong>إشارة السالب</strong> قبل نواتج الضرب القياسي <code>−(p·n), −(p·o), −(p·a)</code>.<br>3. في الأسطواني والكروي: اعمل <strong>فحص الربع (Quadrant Check)</strong>! مثلاً <code>(1, −1, 2)</code> في الربع الرابع <code>α = −45°</code> مش <code>135°</code>!<br>4. في المسار التكعيبي (30°→50° في 4s): أقصى سرعة عند <code>t=2s</code> هي <strong><code>7.5°/s</code></strong> (مش 5.875 زي الورقة اليدوية الغلط!).",
      "backup": false
    },
    {
      "id": "ch1-basics",
      "short": "Ch.1: Basics & Configs",
      "title": "2. Chapter 1: Classifications, 7 Components, DOF, Configs & Specs",
      "titleAr": "2. الفصل الأول: التصنيفات، المكونات الـ 7، التكوينات، والمواصفات",
      "en": "• <strong>Classifications:</strong> JIRA (1 Manual, 2 Fixed Seq, 3 Variable Seq, 4 Playback, 5 NC, 6 Intelligent) | RIA (<strong>Classes 3–6 only</strong>) | AFR (Types A, B, C, D).<br>• <strong>7 Components:</strong> Manipulator (bones), End Effector (hand), Actuators (muscles), Controller (cerebellum), Sensors (eyes/ears), Processor (brain), Software (the book: OS + Robotic + Application).<br>• <strong>DOF:</strong> 3D rigid body = <strong>6 DOF</strong> (3 pos + 3 orient). End effector NOT counted. &gt;6 DOF = redundant (infinite solutions). Human arm = <strong>7 DOF</strong> (3+1+3).<br>• <strong>Specs:</strong> <strong>Repeatability</strong> (random error) is MUCH MORE IMPORTANT than <strong>Precision</strong> (fixed error, correctable).<br>• <strong>Workspace:</strong> Shape depends on <strong>configuration (joints)</strong>; dimensions depend on <strong>link lengths &amp; joint limits</strong>.",
      "ar": "• <strong>أوضاع البرمجة الـ 4:</strong> Physical Setup (مفاتيح حدية) · Lead-Through/Teach (نقطة لنقطة بدون تحكم في المسار البيني) · Continuous Walk-Through (تسجيل المسار بالكامل) · Software Mode (كود وحساسات وشروط).<br>• <strong>التكوينات الـ 5:</strong> Cartesian <code>3P</code> (صندوق) · Cylindrical <code>R2P</code> (أسطوانة مفرغة) · Spherical <code>2RP</code> (كرة مفرغة) · Articulated <code>3R</code> (الأكثر شيوعاً) · SCARA (مفاصل دورانية أفقية متوازية + مفصل رأسي P).",
      "extraHtml": "<div class=\"diagram-box\"><svg viewBox=\"0 0 760 190\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Robot Workspaces\">\n  <style>\n    .t{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s{font:600 11px Inter,sans-serif;fill:#64748b}\n    .sh{fill:#3b82f6;fill-opacity:.16;stroke:#2563eb;stroke-width:2}\n    .sh2{fill:#0d9488;fill-opacity:.16;stroke:#0d9488;stroke-width:2}\n    .dash{stroke:#94a3b8;stroke-width:1.4;stroke-dasharray:4 3;fill:none}\n  </style>\n  <!-- Cartesian -->\n  <g transform=\"translate(20,18)\">\n    <polygon points=\"25,45 115,45 140,22 50,22\" class=\"sh\"/>\n    <rect x=\"25\" y=\"45\" width=\"90\" height=\"75\" class=\"sh\"/>\n    <polygon points=\"115,45 140,22 140,97 115,120\" class=\"sh\"/>\n    <line x1=\"50\" y1=\"22\" x2=\"50\" y2=\"97\" class=\"dash\"/>\n    <line x1=\"25\" y1=\"120\" x2=\"50\" y2=\"97\" class=\"dash\"/>\n    <line x1=\"50\" y1=\"97\" x2=\"140\" y2=\"97\" class=\"dash\"/>\n    <text x=\"82\" y=\"144\" text-anchor=\"middle\" class=\"t\">Cartesian (3P)</text>\n    <text x=\"82\" y=\"160\" text-anchor=\"middle\" class=\"s\">Rectangular Box</text>\n  </g>\n  <!-- Cylindrical -->\n  <g transform=\"translate(205,18)\">\n    <ellipse cx=\"80\" cy=\"36\" rx=\"52\" ry=\"16\" class=\"sh2\"/>\n    <ellipse cx=\"80\" cy=\"36\" rx=\"18\" ry=\"6\" fill=\"var(--surface,#fff)\" stroke=\"#0d9488\" stroke-width=\"1.6\"/>\n    <path d=\"M28,36 L28,108 A52,16 0 0,0 132,108 L132,36\" class=\"sh2\"/>\n    <line x1=\"62\" y1=\"36\" x2=\"62\" y2=\"108\" class=\"dash\"/>\n    <line x1=\"98\" y1=\"36\" x2=\"98\" y2=\"108\" class=\"dash\"/>\n    <text x=\"80\" y=\"144\" text-anchor=\"middle\" class=\"t\">Cylindrical (R2P)</text>\n    <text x=\"80\" y=\"160\" text-anchor=\"middle\" class=\"s\">Hollow Cylinder</text>\n  </g>\n  <!-- Spherical -->\n  <g transform=\"translate(390,18)\">\n    <circle cx=\"80\" cy=\"72\" r=\"52\" class=\"sh\"/>\n    <circle cx=\"80\" cy=\"72\" r=\"20\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/>\n    <ellipse cx=\"80\" cy=\"72\" rx=\"52\" ry=\"15\" class=\"dash\"/>\n    <polygon points=\"80,72 58,120 102,120\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n    <text x=\"80\" y=\"144\" text-anchor=\"middle\" class=\"t\">Spherical (2RP)</text>\n    <text x=\"80\" y=\"160\" text-anchor=\"middle\" class=\"s\">Hollow Sphere</text>\n  </g>\n  <!-- Articulated -->\n  <g transform=\"translate(575,18)\">\n    <path d=\"M80,20 C128,20 142,68 124,104 C112,122 96,120 92,100 L92,76 C92,62 68,62 68,76 L68,100 C64,120 48,122 36,104 C18,68 32,20 80,20 Z\" class=\"sh2\"/>\n    <rect x=\"68\" y=\"96\" width=\"24\" height=\"24\" rx=\"3\" fill=\"#64748b\" fill-opacity=\".35\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n    <text x=\"80\" y=\"144\" text-anchor=\"middle\" class=\"t\">Articulated (3R)</text>\n    <text x=\"80\" y=\"160\" text-anchor=\"middle\" class=\"s\">Complex Dome</text>\n  </g>\n</svg></div>",
      "backup": false
    },
    {
      "id": "ch2-transforms",
      "short": "Ch.2: Matrices & T⁻¹",
      "title": "3. Homogeneous Matrices, Order Rule, Inverse T⁻¹ & Camera Loop",
      "titleAr": "3. مصفوفات التحويل، قاعدة الترتيب، المعكوس T⁻¹، ومعادلة الكاميرا",
      "en": "Rot(x/n) &amp; Rot(z/a) have <code>−Sθ</code> above the diagonal; <strong>Rot(y/o) is reversed</strong> (<code>+Sθ</code> top-right, <code>−Sθ</code> bottom-left)!",
      "ar": "احفظ مصفوفات الدوران الـ 3 وقانون المعكوس وقاعدة الضرب (الثابت شمال والمتحرك يمين):",
      "extraHtml": "<div class=\"diagram-box\"><svg viewBox=\"0 0 740 135\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Fixed Pre-Multiply vs Moving Post-Multiply Order Rule\">\n  <style>\n    .t{font:700 13px Inter,sans-serif;fill:currentColor}\n    .s{font:600 11.5px Inter,sans-serif;fill:#64748b}\n    .fbox{fill:rgba(37,99,235,.13);stroke:#2563eb;stroke-width:2;rx:10}\n    .mbox{fill:rgba(13,148,136,.13);stroke:#0d9488;stroke-width:2;rx:10}\n    .cbox{fill:rgba(124,58,237,.14);stroke:#7c3aed;stroke-width:2;rx:10}\n  </style>\n  <rect x=\"14\" y=\"18\" width=\"248\" height=\"96\" class=\"fbox\"/>\n  <text x=\"138\" y=\"45\" text-anchor=\"middle\" class=\"t\" style=\"fill:#2563eb\">← PRE-MULTIPLY (LEFT)</text>\n  <text x=\"138\" y=\"67\" text-anchor=\"middle\" class=\"t\">Fixed Axes (x, y, z)</text>\n  <text x=\"138\" y=\"88\" text-anchor=\"middle\" class=\"s\">Latest fixed move goes furthest LEFT</text>\n  <text x=\"138\" y=\"104\" text-anchor=\"middle\" class=\"s\">... · T_fixed2 · T_fixed1</text>\n\n  <rect x=\"282\" y=\"34\" width=\"176\" height=\"64\" class=\"cbox\"/>\n  <text x=\"370\" y=\"62\" text-anchor=\"middle\" class=\"t\" style=\"fill:#7c3aed\">Initial Frame B_old</text>\n  <text x=\"370\" y=\"82\" text-anchor=\"middle\" class=\"s\">(Omit if B_old = I)</text>\n\n  <rect x=\"478\" y=\"18\" width=\"248\" height=\"96\" class=\"mbox\"/>\n  <text x=\"602\" y=\"45\" text-anchor=\"middle\" class=\"t\" style=\"fill:#0d9488\">POST-MULTIPLY (RIGHT) →</text>\n  <text x=\"602\" y=\"67\" text-anchor=\"middle\" class=\"t\">Moving Axes (n, o, a)</text>\n  <text x=\"602\" y=\"88\" text-anchor=\"middle\" class=\"s\">Latest moving move goes furthest RIGHT</text>\n  <text x=\"602\" y=\"104\" text-anchor=\"middle\" class=\"s\">T_mov1 · T_mov2 · ...</text>\n</svg></div><div class=\"formula-box\"><div class=\"math-line\">Rot(x/n,θ)=<table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>Cθ</td><td>−Sθ</td><td>0</td></tr><tr><td>0</td><td>Sθ</td><td>Cθ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp; Rot(y/o,θ)=<table class=\"mat\"><tbody><tr><td>Cθ</td><td>0</td><td>Sθ</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>−Sθ</td><td>0</td><td>Cθ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp; Rot(z/a,θ)=<table class=\"mat\"><tbody><tr><td>Cθ</td><td>−Sθ</td><td>0</td><td>0</td></tr><tr><td>Sθ</td><td>Cθ</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table></div><div class=\"math-line\" style=\"margin-top:10px;\">T<sup>−1</sup> = <table class=\"mat\"><tbody><tr><td>n<sub>x</sub></td><td>n<sub>y</sub></td><td>n<sub>z</sub></td><td>−(p·n)</td></tr><tr><td>o<sub>x</sub></td><td>o<sub>y</sub></td><td>o<sub>z</sub></td><td>−(p·o)</td></tr><tr><td>a<sub>x</sub></td><td>a<sub>y</sub></td><td>a<sub>z</sub></td><td>−(p·a)</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;&nbsp;|&nbsp;&nbsp; <b>Camera on Link k:</b> &nbsp; <sup>E</sup>T<sub>obj</sub> = (<sup>H</sup>T<sub>E</sub>)<sup>−1</sup> (<sup>k</sup>T<sub>H</sub>)<sup>−1</sup> · <sup>k</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub></div></div>",
      "backup": false
    },
    {
      "id": "ch2-pos-orient",
      "short": "Ch.2: Cyl/Sph/RPY/Euler",
      "title": "4. Cylindrical, Spherical, RPY & Euler Matrices + Inverse Formulas",
      "titleAr": "4. مصفوفات الأسطواني والكروي و RPY و Euler وحلولها العكسية",
      "en": "• <strong>Cylindrical:</strong> <code>T<sub>cyl</sub> = Trans(0,0,ℓ)·Rot(z,α)·Trans(r,0,0)</code> · Restore: <code>·Rot(a,−α)</code> · IK: <code>ℓ=p<sub>z</sub>, r=√(p<sub>x</sub>²+p<sub>y</sub>²), α=ATAN2(p<sub>y</sub>,p<sub>x</sub>)</code>.<br>• <strong>Spherical:</strong> <code>T<sub>sph</sub> = Rot(z,γ)·Rot(y,β)·Trans(0,0,r)</code> · Restore: <code>·Rot(o,−β)·Rot(a,−γ)</code> · IK: <code>r=√(p<sub>x</sub>²+p<sub>y</sub>²+p<sub>z</sub>²), cos β=p<sub>z</sub>/r, tan γ=p<sub>y</sub>/p<sub>x</sub></code> (element (3,2) is always 0!).<br>• <strong>RPY (a→o→n):</strong> <code>Rot(a,φ<sub>a</sub>)·Rot(o,φ<sub>o</sub>)·Rot(n,φ<sub>n</sub>)</code> · <code>φ<sub>a</sub>=ATAN2(n<sub>y</sub>,n<sub>x</sub>)</code>, <code>φ<sub>o</sub>=ATAN2(−n<sub>z</sub>, n<sub>x</sub>Cφ<sub>a</sub>+n<sub>y</sub>Sφ<sub>a</sub>)</code>.<br>• <strong>Euler (a→o→a):</strong> <code>Rot(a,φ)·Rot(o,θ)·Rot(a,ψ)</code> · <code>φ=ATAN2(a<sub>y</sub>,a<sub>x</sub>)</code>, <code>θ=ATAN2(a<sub>x</sub>Cφ+a<sub>y</sub>Sφ, a<sub>z</sub>)</code>.",
      "ar": "تذكّر: في RPY و Euler الدورانات كلها حول المحاور المتحركة <code>(n, o, a)</code> حتى لا يتغير موقع نقطة الأصل. ولروبوت 6 محاور نضرب مصفوفة الموقع × مصفوفة التوجيه.",
      "extraHtml": "<div class=\"formula-box\"><div class=\"math-line\">T<sub>cyl</sub>=<table class=\"mat\"><tbody><tr><td>Cα</td><td>−Sα</td><td>0</td><td>rCα</td></tr><tr><td>Sα</td><td>Cα</td><td>0</td><td>rSα</td></tr><tr><td>0</td><td>0</td><td>1</td><td>ℓ</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;&nbsp; T<sub>sph</sub>=<table class=\"mat\"><tbody><tr><td>CβCγ</td><td>−Sγ</td><td>SβCγ</td><td>rSβCγ</td></tr><tr><td>CβSγ</td><td>Cγ</td><td>SβSγ</td><td>rSβSγ</td></tr><tr><td>−Sβ</td><td>0</td><td>Cβ</td><td>rCβ</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table></div></div>",
      "backup": false
    },
    {
      "id": "ch2-dh",
      "short": "Ch.2: D-H Table & A_n",
      "title": "5. Denavit–Hartenberg (D-H) 4 Steps, Parameters & Standard Matrix A_{n+1}",
      "titleAr": "5. جدول ومصفوفة دينافيت-هارتنبرج (D-H) والقواعد الأربع",
      "en": "1. Number joints 0 → H. &nbsp; 2. Assign Z along rotation axis (R) or sliding axis (P); Z<sub>H</sub> ∥ prev Z.<br>3. X<sub>n</sub> = common normal from Z<sub>n−1</sub> to Z<sub>n</sub> (Intersecting ⇒ a=0, X⊥plane; Parallel ⇒ along link; X<sub>0</sub> ∥ X<sub>u</sub>).<br>4. Parameters (n → n+1): <strong>θ</strong> (rot Z<sub>n</sub>: X<sub>n</sub>∥X<sub>n+1</sub>, R-var) · <strong>d</strong> (trans Z<sub>n</sub>: X<sub>n</sub>=X<sub>n+1</sub>, P-var) · <strong>a</strong> (trans X<sub>n+1</sub>: O<sub>n</sub>=O<sub>n+1</sub>) · <strong>α</strong> (rot X<sub>n+1</sub>: Z<sub>n</sub>=Z<sub>n+1</sub>).<br><strong>Never move along Y!</strong> Total: <code><sup>0</sup>T<sub>H</sub> = A<sub>1</sub>A<sub>2</sub>…A<sub>n</sub></code>.",
      "ar": "ترتيب المعاملات ثابت دائماً: <code>θ → d → a → α</code>. تأكد دائماً أن عدد المتغيرات في الجدول = عدد درجات الحرية (DOF) وأنه لا توجد أي حركة على محور Y!",
      "extraHtml": "<div class=\"formula-box\"><div class=\"math-line\">A<sub>n+1</sub> = <table class=\"mat\"><tbody><tr><td>Cθ</td><td>−Sθ Cα</td><td>Sθ Sα</td><td>a Cθ</td></tr><tr><td>Sθ</td><td>Cθ Cα</td><td>−Cθ Sα</td><td>a Sθ</td></tr><tr><td>0</td><td>Sα</td><td>Cα</td><td>d</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table></div></div>",
      "backup": false
    },
    {
      "id": "trajectory-control",
      "short": "Trajectory & Control",
      "title": "6. Trajectory Planning (Cubic & Via-Points) + Feedback Loop Diagram",
      "titleAr": "6. تخطيط المسار (المعادلة التكعيبية والنقاط البينية) ودائرة التحكم المغلقة",
      "en": "• <strong>Cubic Polynomial:</strong> <code>θ(t) = c<sub>0</sub> + c<sub>1</sub>t + c<sub>2</sub>t² + c<sub>3</sub>t³</code> · <code>θ̇(t) = c<sub>1</sub> + 2c<sub>2</sub>t + 3c<sub>3</sub>t²</code> · <code>θ̈(t) = 2c<sub>2</sub> + 6c<sub>3</sub>t</code>.<br>• <strong>Rest-to-Rest (θ̇(0)=θ̇(t<sub>f</sub>)=0):</strong> <code>c<sub>0</sub> = θ<sub>i</sub></code>, <code>c<sub>1</sub> = 0</code>, <code>c<sub>2</sub> = 3Δθ/t<sub>f</sub>²</code>, <code>c<sub>3</sub> = −2Δθ/t<sub>f</sub>³</code>, Peak velocity <code>θ̇<sub>max</sub> = 3Δθ/(2t<sub>f</sub>)</code> at <code>t = t<sub>f</sub>/2</code>.<br>• <strong>Via-Point Velocity Rule:</strong> Slopes change sign ⇒ <strong>v = 0</strong>; same sign ⇒ <strong>v = (m<sub>1</sub> + m<sub>2</sub>)/2</strong>.",
      "ar": "• عند التحرك من السكون للسكون: منحنى الزاوية S ناعم، منحنى السرعة قطع مكافئ قمته في منتصف الزمن، ومنحنى التسارع خط مستقيم يبدأ موجباً وينتهي سالباً.<br>• عند النقاط البينية: تغير الإشارة ← السرعة صفر؛ نفس الإشارة ← متوسط الميلين.",
      "extraHtml": "<div class=\"diagram-box\"><svg viewBox=\"0 0 780 215\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Robot Controller Closed-Loop Feedback Block Diagram\">\n  <defs>\n    <marker id=\"arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/>\n    </marker>\n  </defs>\n  <style>\n    .box{fill:var(--surface,#fff);stroke:#2563eb;stroke-width:2;rx:8}\n    .sbox{fill:var(--surface,#fff);stroke:#0d9488;stroke-width:2;rx:8}\n    .lbl{font:700 12px Inter,sans-serif;fill:currentColor}\n    .sub{font:500 10.5px Inter,sans-serif;fill:#64748b}\n    .ln{stroke:#2563eb;stroke-width:2;fill:none;marker-end:url(#arr)}\n  </style>\n  <!-- Input -->\n  <text x=\"14\" y=\"54\" class=\"lbl\">Desired θd</text>\n  <text x=\"14\" y=\"69\" class=\"sub\">(Reference)</text>\n  <line x1=\"88\" y1=\"62\" x2=\"124\" y2=\"62\" class=\"ln\"/>\n  <!-- Comparator -->\n  <circle cx=\"142\" cy=\"62\" r=\"16\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"142\" y=\"67\" text-anchor=\"middle\" class=\"lbl\">Σ</text>\n  <text x=\"116\" y=\"52\" class=\"lbl\">+</text>\n  <text x=\"150\" y=\"92\" class=\"lbl\">−</text>\n  <!-- Error arrow -->\n  <line x1=\"158\" y1=\"62\" x2=\"218\" y2=\"62\" class=\"ln\"/>\n  <text x=\"188\" y=\"52\" text-anchor=\"middle\" class=\"sub\">Error e</text>\n  <!-- Controller -->\n  <rect x=\"220\" y=\"38\" width=\"115\" height=\"48\" class=\"box\"/>\n  <text x=\"277\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Controller</text>\n  <text x=\"277\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Processor / PID)</text>\n  <line x1=\"335\" y1=\"62\" x2=\"373\" y2=\"62\" class=\"ln\"/>\n  <!-- Amplifier -->\n  <rect x=\"375\" y=\"38\" width=\"98\" height=\"48\" class=\"box\"/>\n  <text x=\"424\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Amplifier</text>\n  <text x=\"424\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Power Drive)</text>\n  <line x1=\"473\" y1=\"62\" x2=\"510\" y2=\"62\" class=\"ln\"/>\n  <!-- Actuator -->\n  <rect x=\"512\" y=\"38\" width=\"96\" height=\"48\" class=\"box\"/>\n  <text x=\"560\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Actuator</text>\n  <text x=\"560\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Motor)</text>\n  <line x1=\"608\" y1=\"62\" x2=\"642\" y2=\"62\" class=\"ln\"/>\n  <!-- Plant -->\n  <rect x=\"644\" y=\"38\" width=\"112\" height=\"48\" class=\"box\"/>\n  <text x=\"700\" y=\"59\" text-anchor=\"middle\" class=\"lbl\">Robot Joint</text>\n  <text x=\"700\" y=\"74\" text-anchor=\"middle\" class=\"sub\">(Link + Load)</text>\n  <!-- Output & Feedback Branch -->\n  <line x1=\"756\" y1=\"62\" x2=\"775\" y2=\"62\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"712\" y=\"25\" class=\"lbl\">Actual Output θ</text>\n  <path d=\"M 766 62 L 766 164 L 495 164\" class=\"ln\"/>\n  <!-- Sensor -->\n  <rect x=\"330\" y=\"140\" width=\"162\" height=\"48\" class=\"sbox\"/>\n  <text x=\"411\" y=\"161\" text-anchor=\"middle\" class=\"lbl\">Feedback Sensor</text>\n  <text x=\"411\" y=\"176\" text-anchor=\"middle\" class=\"sub\">Encoder / Tachometer / Pot</text>\n  <!-- Return to comparator -->\n  <path d=\"M 330 164 L 142 164 L 142 80\" class=\"ln\"/>\n  <text x=\"235\" y=\"154\" text-anchor=\"middle\" class=\"sub\">Measured θ (Negative Feedback)</text>\n</svg></div>",
      "backup": false
    },
    {
      "id": "ch9-sensors",
      "short": "Ch.9: Sensors Formulas",
      "title": "7. Chapter 9 Sensors: LVDT, Encoders, Strain Gages, Bridge & Rosettes",
      "titleAr": "7. الفصل التاسع: قوانين الحساسات (LVDT والإنكودر ومقياس الإنفعال وقنطرة ويتستون)",
      "en": "• <strong>LVDT:</strong> 1 primary + 2 series-opposing secondaries; 180° phase flip across null; diode demodulator + RC LPF; <code>f<sub>ex</sub> ≥ 10 f<sub>core,max</sub></code>.<br>• <strong>Absolute Encoder:</strong> Resolution = <code>360° / 2<sup>N</sup></code>; Gray code limits transition error to 1 count; Gray→Binary: <code>B<sub>N−1</sub>=G<sub>N−1</sub></code>, <code>B<sub>i</sub>=B<sub>i+1</sub> ⊕ G<sub>i</sub></code>.<br>• <strong>Incremental Encoder:</strong> Channels A &amp; B 90° apart (+ Index Z); 1X/2X/4X decoding; zero net jitter error; needs homing after power loss.<br>• <strong>Strain Gage:</strong> <code>F = (ΔR/R)/ε = 1 + 2ν + (dρ/ρ)/ε ≈ 2.0</code>, <code>R ≈ 120 Ω</code>, <code>ΔR = R·F·ε</code>.<br>• <strong>Wheatstone Bridge:</strong> Balance <code>R<sub>1</sub>/R<sub>4</sub> = R<sub>2</sub>/R<sub>3</sub></code>; Unbalanced <code>V<sub>out</sub> = V<sub>ex</sub>[R<sub>1</sub>/(R<sub>1</sub>+R<sub>4</sub>) − R<sub>2</sub>/(R<sub>2</sub>+R<sub>3</sub>)]</code>; 3-wire cancels leadwire drift; adjacent dummy gage cancels temperature.<br>• <strong>Stress States:</strong> Uniaxial <code>P = AEε<sub>x</sub></code> · Biaxial <code>σ<sub>x</sub> = E/(1−ν²)·(ε<sub>x</sub>+νε<sub>y</sub>)</code> · Pressure vessel <code>σ<sub>hoop</sub>=pr/t</code>, <code>σ<sub>axial</sub>=pr/(2t)</code> · 45° Rosette uses 3 gages (<code>ε<sub>a</sub>, ε<sub>b</sub>, ε<sub>c</sub></code>).",
      "ar": "ملخص سريع: كود جراي بيغيّر بت واحد بس لكل خطوة؛ الـ Dummy Gage بيتوصل في الفرع المجاور R4 على قطعة غير محمّلة لإلغاء الحرارة؛ والإجهاد المحيطي في الأسطوانة ضعف الإجهاد الطولي.",
      "extraHtml": "<div class=\"diagram-box\"><svg viewBox=\"0 0 700 190\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Wheatstone Bridge and Gray-to-Binary XOR\">\n  <style>\n    .t{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s{font:600 11px Inter,sans-serif;fill:#64748b}\n    .ln{stroke:currentColor;stroke-width:2;fill:none}\n    .acc{stroke:#2563eb;stroke-width:2;fill:rgba(37,99,235,.12)}\n    .teal{stroke:#0d9488;stroke-width:2;fill:rgba(13,148,136,.12)}\n  </style>\n  <!-- Wheatstone Bridge -->\n  <g transform=\"translate(20,10)\">\n    <text x=\"145\" y=\"14\" text-anchor=\"middle\" class=\"t\">Wheatstone Bridge (Quarter / Half Bridge)</text>\n    <polygon points=\"145,32 230,95 145,158 60,95\" class=\"ln\"/>\n    <circle cx=\"145\" cy=\"32\" r=\"4\" fill=\"#2563eb\"/><text x=\"155\" y=\"36\" class=\"s\">+Vex</text>\n    <circle cx=\"145\" cy=\"158\" r=\"4\" fill=\"#2563eb\"/><text x=\"155\" y=\"164\" class=\"s\">GND</text>\n    <circle cx=\"60\" cy=\"95\" r=\"4\" fill=\"#0d9488\"/><text x=\"42\" y=\"99\" class=\"t\">A</text>\n    <circle cx=\"230\" cy=\"95\" r=\"4\" fill=\"#0d9488\"/><text x=\"242\" y=\"99\" class=\"t\">B</text>\n    <line x1=\"64\" y1=\"95\" x2=\"226\" y2=\"95\" stroke=\"#0d9488\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/>\n    <rect x=\"116\" y=\"82\" width=\"58\" height=\"26\" rx=\"6\" class=\"teal\"/>\n    <text x=\"145\" y=\"99\" text-anchor=\"middle\" class=\"t\">V_out</text>\n    <text x=\"86\" y=\"57\" class=\"t\" style=\"fill:#2563eb\">R1 (Active)</text>\n    <text x=\"195\" y=\"57\" class=\"t\">R2</text>\n    <text x=\"72\" y=\"142\" class=\"t\" style=\"fill:#0d9488\">R4 (Dummy/Pot)</text>\n    <text x=\"198\" y=\"142\" class=\"t\">R3</text>\n  </g>\n  <!-- Servo PWM Waveform -->\n  <g transform=\"translate(355,10)\">\n    <text x=\"165\" y=\"14\" text-anchor=\"middle\" class=\"t\">50 Hz Servo PWM Signal (T = 20 ms)</text>\n    <line x1=\"20\" y1=\"65\" x2=\"315\" y2=\"65\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n    <path d=\"M20,65 L40,65 L40,32 L72,32 L72,65 L260,65 L260,32 L292,32 L292,65 L315,65\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\"/>\n    <text x=\"56\" y=\"27\" text-anchor=\"middle\" class=\"s\" style=\"fill:#2563eb\">1.0 ms → 0° (5%)</text>\n    <line x1=\"20\" y1=\"115\" x2=\"315\" y2=\"115\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n    <path d=\"M20,115 L40,115 L40,82 L88,82 L88,115 L260,115 L260,82 L308,82 L308,115 L315,115\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"2.4\"/>\n    <text x=\"70\" y=\"77\" text-anchor=\"middle\" class=\"s\" style=\"fill:#0d9488\">1.5 ms → 90° (7.5%)</text>\n    <line x1=\"20\" y1=\"165\" x2=\"315\" y2=\"165\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n    <path d=\"M20,165 L40,165 L40,132 L104,132 L104,165 L260,165 L260,132 L315,132\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.4\"/>\n    <text x=\"76\" y=\"127\" text-anchor=\"middle\" class=\"s\" style=\"fill:#d97706\">2.0 ms → 180° (10%)</text>\n    <text x=\"168\" y=\"180\" text-anchor=\"middle\" class=\"s\">Period T = 20 ms (Frequency f = 50 Hz)</text>\n  </g>\n</svg></div>",
      "backup": false
    },
    {
      "id": "labs-cheatsheet",
      "short": "Labs 1–9: RPi & Motors",
      "title": "8. Sections & Labs 1–9: Raspberry Pi GPIO, SPI, PWM, Sensors & Motor Drivers",
      "titleAr": "8. ملخص السكاشن والمعامل (1–9): أطراف الراسبيري باي والحساسات والمحركات",
      "en": "• <strong>LED Resistor:</strong> <code>R = (5−3)/0.02 = 100 Ω</code> · Pull-Up (<code>PUD_UP</code>): Pressed = <code>LOW</code>.<br>• <strong>Ultrasonic HC-SR04:</strong> <code>≥10 µs</code> Trig, 40 kHz, <code>Dist(cm) = 0.5 · T · (331 + 0.6·Temp) · 100</code>.<br>• <strong>DHT11:</strong> 40-bit 1-wire (5 bytes incl. checksum); <code>50 µs LOW</code> + <code>26–28 µs HIGH = 0</code> vs <code>70 µs HIGH = 1</code>.<br>• <strong>SPI0 (MCP3208 12-bit 0–4095):</strong> <code>MOSI=GPIO10, MISO=GPIO9, SCLK=GPIO11, CE0=GPIO8</code> · <code>spi.xfer2([6|(ch&gt;&gt;2), ch&lt;&lt;6, 0])</code> → <code>((adc[1]&amp;15)&lt;&lt;8)+adc[2]</code> · <code>V = 3.3 × val / 4095</code>.<br>• <strong>Hardware PWM:</strong> <code>GPIO 12, 18 (PWM0)</code> &amp; <code>GPIO 13, 19 (PWM1)</code> · <code>Duty = t<sub>H</sub>/(t<sub>H</sub>+t<sub>L</sub>)</code>.<br>• <strong>DC Motor / L298N:</strong> Flyback diode protects from Back EMF; L298N <code>IN1,IN2</code> (1,0=Fwd; 0,1=Rev; 0,0/1,1=Stop), PWM on <code>ENA</code>.<br>• <strong>Servo (SG90):</strong> 50 Hz (20 ms): <code>1ms(5%)=0°</code>, <code>1.5ms(7.5%)=90°</code>, <code>2ms(10%)=180°</code> → <code>Duty% = 5 + θ/36</code>. Brown=GND, Red=VCC, Orange=Sig.<br>• <strong>Stepper (Bipolar 4-wire):</strong> Full-step <code>[[1,1,0,0],[0,1,1,0],[0,0,1,1],[1,0,0,1]]</code> (reverse with <code>[::-1]</code>); Open-loop vs Servo Closed-loop.",
      "ar": "كل أطراف وقوانين المعامل الـ 9 في سطور مركزة جاهزة لمراجعة امتحان العملي والشفوي!",
      "backup": false
    },
    {
      "id": "itr-grubler-mobile",
      "short": "🆕 Grübler DoF & Mobile",
      "title": "10. 🆕 Grübler's DoF, Groover Joints (L/O/R/T/V), Task Space & Holonomic",
      "titleAr": "10. 🆕 معادلة جروبلر، مفاصل جروفر، فضاء المهمة والروبوتات الهولونومية",
      "en": "• <strong>Planar Mobility:</strong> <code>M = 3(n − 1) − 2j<sub>p</sub> − j<sub>h</sub></code> (All grounds = <strong>1 link</strong>; <code>k</code> links at 1 overlapping pin = <strong><code>k − 1</code></strong> pin joints; <code>M = 0</code> = Locked Truss).<br>• <strong>General 2D/3D Grübler:</strong> <code>DoF = m(N − 1 − J) + Σf<sub>i</sub></code> (<code>m=3</code> 2D, <code>m=6</code> 3D; R=1, P=1, H=1, C=2, U=2, S=3; Stewart Platform = 6 DOF).<br>• <strong>Groover Joints:</strong> <code>L</code> (parallel slide), <code>O</code> (perpendicular slide), <code>R</code> (rot ⊥ both), <code>T</code> (rot ∥ both), <code>V</code> (rot ∥ in, ⊥ out).<br>• <strong>Spaces &amp; Mobile:</strong> <em>Task Space</em> = task-driven (peg-in-hole ℝ⁵); <em>Workspace</em> = robot-driven (Reachable ⊇ Dexterous); <em>Half-DOF</em> = pneumatic ON/OFF or discrete angles; <em>Holonomic</em> (omni) vs <em>Non-Holonomic</em> (car/diff-drive).",
      "ar": "• <strong>جروبلر المستوية:</strong> <code>M = 3(n−1) − 2j<sub>p</sub> − j<sub>h</sub></code> (كل الأرضي رابط واحد؛ <code>k</code> رابط عند نفس المسمار = <code>k−1</code> مفصل؛ <code>M=0</code> هيكل صلب).<br>• <strong>جروبلر العامة:</strong> <code>m(N−1−J) + Σf<sub>i</sub></code> (<code>m=3</code> ثنائي، <code>m=6</code> ثلاثي).<br>• <strong>فضاء المهمة</strong> يعتمد على المهمة فقط، و<strong>فضاء العمل</strong> يعتمد على تصميم الروبوت فقط؛ والسيارة <strong>Non-Holonomic</strong>.",
      "backup": true
    },
    {
      "id": "itr-sensors-ext",
      "short": "🆕 Extended Sensors",
      "title": "11. 🆕 Extended Sensors (ITR Lecs 4–6): Capacitive, Proximity, Range, IMU & GPS",
      "titleAr": "11. 🆕 ملخص الحساسات المتقدمة: السعوية، القرب، المسافة، الـ IMU وGPS والرؤية",
      "en": "• <strong>Signal Conditioning (4 steps):</strong> Amplification, Filtering, Range Changing, ADC (built-in = <em>Smart Sensor</em>).<br>• <strong>Capacitive &amp; Pressure:</strong> <code>C = ε<sub>0</sub>ε<sub>r</sub>A/d</code>; plate-separation non-linearity fixed by <strong>Push–Pull AC Bridge</strong> (<code>±0.01%</code>); Gripper Force <code>F = P × A</code>; Hooke's Law <code>σ = E·ε</code>.<br>• <strong>Proximity 4-Way:</strong> <em>Capacitive</em> (metals + non-metals), <em>Eddy Current</em> (conductive non-magnetic: Cu/Ag), <em>Inductive</em> (metals, best ferrous), <em>Reed Switch</em> (magnetic field in inert glass).<br>• <strong>Range 4-Way:</strong> <em>IR</em> (10 cm–1 m, color-sensitive, softness-immune), <em>Ultrasonic</em> (5 cm–3 m, color-immune, softness-sensitive, <code>D=0.5Tv</code>), <em>Hybrid</em> (1–255 cm), <em>LiDAR</em> (<code>D=CT/2</code>, <code>C=0.3 m/ns</code>, single point).<br>• <strong>IMU / GPS / Vision:</strong> Gyro = <code>°/s</code>; Accel = subtract <strong>gravity</strong>; 9-DoF adds <strong>Magnetometer</strong>; GPS = 24+ sats, ≥4 needed, 3–15 m absolute, <strong>outdoors only</strong>; Stereo camera = depth map (<strong>correspondence search</strong>).",
      "ar": "• <strong>تكييف الإشارة:</strong> تكبير + ترشيح + تغيير مدى + ADC. <strong>قوة القابض:</strong> <code>F = P × A</code>.<br>• <strong>القرب:</strong> السعوي (الكل)، التيارات الدوامية (نحاس/فضة)، الحثي (حديدية)، القصبي (مغناطيس).<br>• <strong>المسافة:</strong> IR حساس للون، الألتراسونيك حساس للنعومة، والليدار <code>D = 0.3×T / 2</code>.<br>• <strong>GPS</strong> خارجي فقط ويحتاج 4 أقمار (بلا Drift)؛ والـ <strong>IMU</strong> يعاني من Drift ويجب طرح الجاذبية من التسارع.",
      "backup": true
    },
    {
      "id": "itr-actuators-motors",
      "short": "🆕 Actuators & Flyback",
      "title": "12. 🆕 Actuators (Hyd/Pneu/Elec), H-Bridge States, BJT Flyback & Servo",
      "titleAr": "12. 🆕 ملخص المشغلات، حالات H-Bridge، دايود الحماية (+0.7V) والسيرفو",
      "en": "• <strong>Actuators:</strong> <em>Hydraulic</em> (<code>F = p×A</code>, highest power/weight, no gears, messy leaks) · <em>Electric</em> (highest precision, clean, needs gearbox) · <em>Pneumatic</em> (very fast, compliant/compressible air, Single-Acting [1 port+spring] vs Double-Acting [2 ports]).<br>• <strong>H-Bridge 4 States:</strong> All OFF = Coast | S1+S4 = Forward | S2+S3 = Reverse | S2+S4 = <strong>Dynamic Brake</strong> | Same-side S1+S2 = <strong>Short Circuit!</strong><br>• <strong>Inductive Kickback:</strong> Without diode <code>V<sub>C</sub> = V<sub>DD</sub> + V<sub>RM</sub></code> (burns NPN); WITH freewheeling diode (<code>1N4004</code> on <code>D880</code>) <strong><code>V<sub>C</sub> = V<sub>DD</sub> + 0.7 V</code></strong>!<br>• <strong>Servo Wires:</strong> Brown/Red/Orange <strong>OR</strong> Black(GND)/Red(+5V)/Yellow(Signal). RPi 100 Hz: <code>duty = angle/10 + 2.5</code>.",
      "ar": "• <strong>الهيدروليكي:</strong> أعلى قدرة للوزن (<code>F=pA</code>)، <strong>الكهربي:</strong> أعلى دقة ويحتاج تروس، <strong>الهوائي:</strong> الأسرع لكنه منخفض الصلابة.<br>• <strong>الارتداد الحثي:</strong> بدون دايود <code>V<sub>C</sub>=V<sub>DD</sub>+V<sub>RM</sub></code> (تلف)؛ مع الدايود <code>V<sub>C</sub>=V<sub>DD</sub>+0.7V</code>.<br>• <strong>فرملة H-Bridge:</strong> تشغيل المفتاحين السفليين معاً (S2+S4).",
      "backup": true
    },
    {
      "id": "itr-gears-stepper",
      "short": "🆕 Gears, Stepper & Encoder",
      "title": "13. 🆕 Gears, Stepper 4 Drive Modes & Motor–Encoder–Gearbox Pipeline",
      "titleAr": "13. 🆕 قوانين التروس، طرق قيادة الستيبر الـ 4، ومعادلات الموتور والإنكودر",
      "en": "• <strong>Gear Ratio:</strong> <code>P<sub>m</sub> = ω·T</code> | <code>GR = n<sub>out</sub>/n<sub>in</sub> = d<sub>out</sub>/d<sub>in</sub> = ω<sub>in</sub>/ω<sub>out</sub> = T<sub>out</sub>/T<sub>in</sub></code>.<br>• <strong>Idler:</strong> Cancels out of GR (same dir) | <strong>Compound:</strong> Same shaft = same RPM/dir; <code>GR = (n<sub>2</sub>/n<sub>1</sub>)(n<sub>4</sub>/n<sub>3</sub>)...</code>.<br>• <strong>Stepper Modes:</strong> Wave (1-phase, 4 steps, low power) · Full-Step (2-phase, 4 steps, high torque) · <strong>Half-Step (1–2 phase, 8 steps, 2× resolution)</strong> · Micro-stepping (sine currents). Error (3–5%) is <strong>NON-CUMULATIVE</strong>!<br>• <strong>Motor+Encoder+Gearbox:</strong> <code>C = πd</code> → <code>N<sub>w</sub> = D/C</code> (or <code>θ/360°</code>) → <code>N<sub>m</sub> = N<sub>w</sub>×GR</code> → <code>Pulses = N<sub>m</sub>×PPR</code> → <code>T[s] = (N<sub>m</sub>/RPM)×60</code>. Always check <code>RPM<sub>req</sub> ≤ RPM<sub>max</sub></code>!",
      "ar": "• <strong>التروس:</strong> <code>GR = n<sub>out</sub>/n<sub>in</sub> = ω<sub>in</sub>/ω<sub>out</sub> = T<sub>out</sub>/T<sub>in</sub></code>؛ الترس الوسيط يُختصر، والمركب يضرب المراحل.<br>• <strong>الستيبر:</strong> Half-Step يضاعف الدقة (8 خطوات)، وخطأ الخطوة (3–5%) <strong>غير تراكمي</strong>.<br>• <strong>الإنكودر:</strong> المحيط ← لفات العجلة ← ×GR لفات الموتور ← ×PPR عدد النبضات ← الزمن بالثواني.",
      "backup": true
    }
  ],
  "extraMcqs": [
    {
      "id": "xm-01",
      "unit": "Lec 1: Intro & Scope",
      "category": "recording",
      "kind": "tf",
      "tag": "🎙️ Lec 1 Trap",
      "q": "True or False: If two rigid robot links are permanently welded together at a 90° angle, they count as 2 links and 1 joint.",
      "qAr": "صح أم خطأ: إذا تم لحام لينكين صلبين معاً لحاماً دائماً بزاوية 90°، فإنهما يُحسبان كلينكين ومفصل واحد.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! A joint exists ONLY if it allows relative motion. Two welded links become ONE single link with 0 joints (Lec 1, 09:10).",
      "expAr": "خطأ! المفصل يشترط السماح بحركة نسبية؛ اللينكان الملحومان يصبحان لينكاً واحداً فقط بدون مفصل.",
      "backup": false
    },
    {
      "id": "xm-02",
      "unit": "Lec 1: Intro & Scope",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 1 Scope",
      "q": "Which joint types and robot branch are the EXCLUSIVE focus of this introductory Robotics course?",
      "qAr": "ما نوع الروبوتات وأنواع المفاصل التي يركز عليها هذا المنهج حصرياً؟",
      "options": [
        "Mobile robots with Spherical (S) and Rotary (R) joints",
        "Fixed Manipulators with Prismatic (P) and Rotary (R) joints only",
        "Humanoid robots with all 6 joint types",
        "Fixed Manipulators with Spherical (S) joints only"
      ],
      "correct": 1,
      "expEn": "Dr. Tarek explicitly scoped the course to Fixed Manipulators and ONLY Prismatic (P) & Rotary (R) joints; Spherical joints are avoided due to control complexity.",
      "expAr": "حدد الدكتور نطاق المادة حصرياً في Fixed Manipulators ومفاصل Prismatic (P) و Rotary (R) فقط.",
      "backup": false
    },
    {
      "id": "xm-03",
      "unit": "Lec 1: Intro & Scope",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 1 Trap",
      "q": "According to the American (RIA) definition of a robot, which Japanese (JIRA) classes are EXCLUDED?",
      "qAr": "وفقاً للتعريف الأمريكي (RIA) للروبوت، أي فئات من التصنيف الياباني (JIRA) تُستبعد ولا تُعتبر روبوتات؟",
      "options": [
        "Classes 5 & 6 (NC and Intelligent)",
        "Class 1 (Manual) only",
        "Classes 1 (Manual) and 2 (Fixed Sequence)",
        "Classes 1, 2, and 3"
      ],
      "correct": 2,
      "expEn": "RIA requires robots to be reprogrammable/easily programmed, excluding JIRA Classes 1 & 2 (only Classes 3–6 qualify; Lec 1, 24:37).",
      "expAr": "التعريف الأمريكي يشترط سهولة إعادة البرمجة فيستبعد الفئتين 1 و2 (يشمل 3 إلى 6 فقط).",
      "backup": false
    },
    {
      "id": "xm-04",
      "unit": "Lec 1: Intro & Scope",
      "category": "recording",
      "kind": "tf",
      "tag": "🎙️ Lec 1 Trap",
      "q": "True or False: When writing a robot's configuration (such as 3R or R2P), you must include the End-Effector / Hand as the final joint.",
      "qAr": "صح أم خطأ: عند كتابة تكوين الروبوت (Configuration مثل 3R أو R2P)، يجب تضمين الـ Hand كآخر مفصل.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Dr. Tarek stressed at 41:03 & 42:03: Configuration describes the manipulator body from Base upward EXCLUDING the Hand.",
      "expAr": "خطأ! التكوين يصف جسم الروبوت من القاعدة مع استبعاد الـ Hand تماماً.",
      "backup": false
    },
    {
      "id": "xm-05",
      "unit": "Lec 1: Intro & Scope",
      "category": "recording",
      "kind": "tf",
      "tag": "🎙️ Lec 1 Trap",
      "q": "True or False: Two robots with the exact same configuration notation (e.g., both 3R) must have the exact same physical shape and workspace.",
      "qAr": "صح أم خطأ: أي روبوتين لهما نفس رمز التكوين (مثل 3R) يكون لهما بالضرورة نفس الشكل الهندسي بالضبط.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Configuration gives only joint count and types in order (a preliminary mental picture), NOT full joint-axis orientations or geometry.",
      "expAr": "خطأ! التكوين يعطي تصوراً مبدئياً فقط (عدد ونوع المفاصل بالترتيب)، وممكن روبوتين بشكلين مختلفين يكون كلاهما 3R.",
      "backup": false
    },
    {
      "id": "xm-06",
      "unit": "Lec 1: Intro & Scope",
      "category": "recording",
      "kind": "tf",
      "tag": "🎙️ Lec 1 Trap",
      "q": "True or False: A fixed manipulator MUST be mounted at the World Reference Frame origin (0, 0, 0).",
      "qAr": "صح أم خطأ: يشترط تثبيت الروبوت عند نقطة الأصل (0, 0, 0) للـ World Reference Frame.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! It can be mounted anywhere in the room as long as its base pose relative to the World Origin is known (Lec 1, 46:44).",
      "expAr": "خطأ! يمكن تثبيته في أي مكان طالما موقعه معروف بالنسبة لنقطة الأصل.",
      "backup": false
    },
    {
      "id": "xm-07",
      "unit": "Lec 1: Intro & Scope",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Past Exam Concept",
      "q": "Which programming mode is REQUIRED when a robot must cut a curved contour or spray-paint a specific path between points A, B, and C?",
      "qAr": "ما طريقة البرمجة المطلوبة عندما يجب أن يقص الروبوت مساراً منحنياً محدداً أو يدهن خطاً بين النقاط A وB وC؟",
      "options": [
        "Lead-Through (Point-to-Point)",
        "Continuous Walk-Through",
        "Physical Setup only",
        "Fixed Sequence"
      ],
      "correct": 1,
      "expEn": "Continuous Walk-Through records every intermediate point along the path; Lead-Through only cares about discrete endpoints.",
      "expAr": "Continuous Walk-Through يسجل كل النقاط البينية على المسار (عكس Lead-Through الذي يهتم بالنقاط النهائية فقط).",
      "backup": false
    },
    {
      "id": "xm-08",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 2 Trap",
      "q": "What makes the definition 'Payload is the maximum weight a robot can carry' INCOMPLETE/WRONG according to Dr. Tarek?",
      "qAr": "ما الشرط الناقص الذي يجعل تعريف الـ Payload بأنه «أكبر وزن يحمله الروبوت» خاطئاً؟",
      "options": [
        "It omits the weight of the robot base",
        "It omits 'while still remaining able to perform its intended tasks'",
        "It must be specified in Newtons only",
        "It applies only to mobile robots"
      ],
      "correct": 1,
      "expEn": "Repeated twice in Lec 2 (01:00–02:20): Payload MUST include the condition that the robot remains able to perform its intended tasks!",
      "expAr": "كررها الدكتور مرتين: لازم تضيف «مع بقاء الروبوت قادراً على تنفيذ المهام بتاعته»!",
      "backup": false
    },
    {
      "id": "xm-09",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 2 Trap",
      "q": "Which exact pairing determines a robot's Workspace SHAPE vs. Workspace DIMENSIONS (Reach)?",
      "qAr": "ما المعاملان الدقيقان اللذان يحددان شكل الـ Workspace مقابل أبعاده (Reach)؟",
      "options": [
        "Shape = Link lengths; Dimensions = Joint types",
        "Shape = Joint types; Dimensions = Link lengths",
        "Shape = Payload; Dimensions = Repeatability",
        "Both depend only on the end-effector"
      ],
      "correct": 1,
      "expEn": "Repeated 5+ times in Lec 2: Joint TYPES determine Workspace SHAPE, while Link LENGTHS determine Workspace DIMENSIONS / Reach!",
      "expAr": "أكد عليها الدكتور 5+ مرات: نوع المفاصل يحدد الشكل، وأطوال اللينكات تحدد الأبعاد والـ Reach!",
      "backup": false
    },
    {
      "id": "xm-10",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 2 Trap",
      "q": "When can a robot's Accuracy error be compensated/fixed in software?",
      "qAr": "متى يمكن معالجة وتعويض خطأ الـ Accuracy برمجياً؟",
      "options": [
        "Whenever Accuracy is High and Repeatability is Low",
        "ONLY when Repeatability is High (consistent systematic offset)",
        "Always, regardless of Repeatability",
        "Never — accuracy errors are strictly hardware failures"
      ],
      "correct": 1,
      "expEn": "If Repeatability is HIGH (e.g., always −1 cm off), you add +1 cm offset in software. Low repeatability (random scatter) cannot be fixed.",
      "expAr": "فقط لما تكون الـ Repeatability عالية (الخطأ ثابت وبيتكرر فنضيف Offset)؛ أما الخطأ العشوائي فلا يُعالج.",
      "backup": false
    },
    {
      "id": "xm-11",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Slide Errata Fix",
      "q": "A unit vector is given as q = [0.5, 0.5, qz, 0]ᵀ. What are ALL mathematically valid values of qz (as corrected live by Dr. Tarek)?",
      "qAr": "متجه وحدة q = [0.5, 0.5, qz, 0]ᵀ — ما جميع القيم الصحيحة لـ qz (التي صححها الدكتور على السلايد)؟",
      "options": [
        "+0.707 only",
        "−0.707 only",
        "±0.707 (both positive and negative)",
        "±0.5"
      ],
      "correct": 2,
      "expEn": "0.5² + 0.5² + qz² = 1 ⇒ qz² = 0.5 ⇒ qz = ±0.707! Dr. Tarek explicitly warned the slide was wrong to drop the minus root (Lec 2, 53:40).",
      "expAr": "الجذر التربيعي لـ 0.5 يعطي حلين ±0.707، والدكتور نبّه صراحة أن الاكتفاء بالموجب فقط خطأ!",
      "backup": false
    },
    {
      "id": "xm-12",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 2 Concept",
      "q": "In a 4×1 homogeneous vector v = [9, 12, 36, 3]ᵀ, what is the original unscaled vector (w = 1)?",
      "qAr": "في المتجه المتجانس v = [9, 12, 36, 3]ᵀ، ما هو المتجه الأصلي غير المُكبَّر (عند w = 1)؟",
      "options": [
        "[27, 36, 108, 1]ᵀ",
        "[3, 4, 12, 1]ᵀ",
        "[3, 4, 12, 0]ᵀ",
        "[9, 12, 36, 1]ᵀ"
      ],
      "correct": 1,
      "expEn": "Divide the top 3 components by scale factor w = 3 → [3, 4, 12] and set w = 1 for the true original vector.",
      "expAr": "نقسم المركبات الثلاث على معامل التكبير w = 3 فنحصل على [3, 4, 12] ونضع w = 1.",
      "backup": false
    },
    {
      "id": "xm-13",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 2 Exam Rule",
      "q": "What is the MAXIMUM number of unknown entries that can be solved in the 3×3 orientation block of a 4×4 frame matrix?",
      "qAr": "ما أقصى عدد من المجاهيل يمكن إيجاده في مصفوفة التوجيه 3×3 داخل مصفوفة الـ Frame 4×4؟",
      "options": [
        "3 unknowns",
        "6 unknowns",
        "9 unknowns",
        "12 unknowns"
      ],
      "correct": 1,
      "expEn": "The 3×3 orientation submatrix obeys 6 nonlinear constraints (3 unit-length + 3 mutual orthogonality) ⇒ at most 6 unknowns (>6 unsolvable).",
      "expAr": "تحكمها 6 معادلات غير خطية (3 طول وحدة + 3 تعامد) ← أقصى عدد مجاهيل هو 6 مجاهيل فقط.",
      "backup": false
    },
    {
      "id": "xm-14",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "recording",
      "kind": "tf",
      "tag": "🎙️ Lec 2 Trap",
      "q": "True or False: When solving the 6 nonlinear frame constraints, a branch that yields an imaginary/complex value (e.g. nx² = −1) is accepted as a theoretical orientation.",
      "qAr": "صح أم خطأ: عند حل معادلات الـ Frame الـ 6، يُقبل الفرع الذي يعطي قيمة تخيلية (Complex) كحل نظري للتوجيه.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Any branch yielding complex numbers is REJECTED because vector components represent real physical lengths/projections (Lec 2, 77:30).",
      "expAr": "خطأ! يُرفض أي فرع يعطي أرقاماً تخيلية لأن مركبات المتجهات أطوال وإسقاطات حقيقية.",
      "backup": false
    },
    {
      "id": "xm-15",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 3 HW Trap",
      "q": "A planar R–P–P robot has a rotary base and two perpendicular horizontal prismatic joints of strokes L₁ and L₂ (no vertical joint). What is its workspace?",
      "qAr": "روبوت مستوي R–P–P بمفصل قاعدة دوراني ومفصلين خطيين أفقيين متعامدين L1 وL2 (بدون مفصل رأسي) — ما شكل الـ Workspace؟",
      "options": [
        "Hollow cylinder of radius L₁ + L₂",
        "2D annulus (CD-disc) with outer radius √(L₁² + L₂²)",
        "2D annulus (CD-disc) with outer radius L₁ + L₂",
        "Hollow sphere of radius √(L₁² + L₂²)"
      ],
      "correct": 1,
      "expEn": "Solved in Lec 3 (93:12–95:16): No vertical joint ⇒ 2D CD-disc shape, and perpendicular prismatics form a right triangle so max radius = √(L₁² + L₂²)!",
      "expAr": "لا يوجد مفصل رأسي ← شكل 2D (سي دي)، والمفصلان المتعامدان يصنعان مثلثاً قائماً فنصف القطر الخارجي √(L₁² + L₂²)!",
      "backup": false
    },
    {
      "id": "xm-16",
      "unit": "Lec 3: Transformations & Inverse",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 3 Rule",
      "q": "Which principal rotation matrix is the ONLY one that flips the signs of ±sin θ on the anti-diagonal (+sin top-right, −sin bottom-left)?",
      "qAr": "أي مصفوفة دوران رئيسية هي الوحيدة التي تعكس إشارات ±sin θ في القطر العكسي (+sin فوق يمين و−sin تحت شمال)؟",
      "options": [
        "Rot(x, θ) / Rot(n, θ)",
        "Rot(y, θ) / Rot(o, θ)",
        "Rot(z, θ) / Rot(a, θ)",
        "All three have identical sign patterns"
      ],
      "correct": 1,
      "expEn": "ONLY Rot(y, θ) and its moving-frame counterpart Rot(o, θ) flip the sine signs (Lec 3, 23:51).",
      "expAr": "فقط الدوران حول محور Y (أو o المتحرك) هو الذي يعكس إشارتي ±sin θ.",
      "backup": false
    },
    {
      "id": "xm-17",
      "unit": "Lec 3: Transformations & Inverse",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Final 2026 Q2 Format",
      "q": "A frame F and attached point p undergo: T₁=Rot(n,90°), T₂=Trans_xyz(1,2,3), T₃=Trans_noa(6,5,4), T₄=Rot(Z,90°), T₅=Rot(o,90°). What is the correct equation for p_new?",
      "qAr": "في مسألة فاينال 2026 (Q2): T1=Rot(n) و T2=Trans(xyz) و T3=Trans(noa) و T4=Rot(Z) و T5=Rot(o) — ما المعادلة الصحيحة للنقطة p_new؟",
      "options": [
        "p_new = T₄ · T₂ · p_old · T₁ · T₃ · T₅",
        "p_new = T₄ · T₂ · T₁ · T₃ · T₅ · p_old",
        "p_new = T₁ · T₂ · T₃ · T₄ · T₅ · p_old",
        "p_new = T₅ · T₃ · T₁ · T₂ · T₄ · p_old"
      ],
      "correct": 1,
      "expEn": "Pre (fixed): T₂, T₄ (go left in reverse: T₄ T₂). Post (moving): T₁, T₃, T₅ (go right in order). For a POINT, put T₁ in the middle and multiply p_old on the right!",
      "expAr": "التحويلات الثابتة (T₂, T₄) تذهب يساراً بالترتيب العكسي، والمتحركة (T₁, T₃, T₅) يميناً؛ وللنقطة نضع T_total كلها يسار p_old!",
      "backup": false
    },
    {
      "id": "xm-18",
      "unit": "Lec 3: Transformations & Inverse",
      "category": "recording",
      "kind": "tf",
      "tag": "🎙️ Lec 3 Trap",
      "q": "True or False: For mixed fixed and moving transformations on a Point p (4×1), you write Q_old in the middle just like a Frame: Pre · p_old · Post.",
      "qAr": "صح أم خطأ: في التحويلات المختلطة على نقطة p (4×1)، نضع p_old في المنتصف مثل الـ Frame تماماً: Pre · p_old · Post.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! (4×1)·(4×4) is dimensionally IMPOSSIBLE! Build T_total with T₁ in the middle first, then p_new = T_total · p_old (Lec 3, 52:41).",
      "expAr": "خطأ! ضرب (4×1)×(4×4) مستحيل رياضياً؛ نبني T_total بوضع T₁ في المنتصف ثم نضربها يسار p_old.",
      "backup": false
    },
    {
      "id": "xm-19",
      "unit": "Lec 3: Transformations & Inverse",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 3 Self-Check",
      "q": "Point p = [2, 3, 4, 1]ᵀ is rotated +90° about the X-axis. Without even computing, which coordinate MUST remain unchanged?",
      "qAr": "النقطة p = [2, 3, 4, 1]ᵀ دارت بزاوية +90° حول محور X — أي إحداثي يجب أن يبقى ثابتاً تماماً للتأكد من صحة حلك؟",
      "options": [
        "p_x = 2",
        "p_y = 3",
        "p_z = 4",
        "All three coordinates change"
      ],
      "correct": 0,
      "expEn": "Rotating around X leaves p_x = 2 unchanged! Exact result: [2, −4, 3, 1]ᵀ (Lec 3, 29:03).",
      "expAr": "الدوران حول محور X يترك إحداثي X = 2 ثابتاً تماماً؛ والنتيجة [2, −4, 3, 1]ᵀ.",
      "backup": false
    },
    {
      "id": "xm-20",
      "unit": "Lec 3: Transformations & Inverse",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 3 Trap",
      "q": "In the fast closed-form inverse T⁻¹ of a 4×4 homogeneous matrix T = [n o a p; 0 0 0 1], what is the 4th column?",
      "qAr": "في المعكوس السريع T⁻¹ لمصفوفة تحويل متجانس 4×4، ما عناصر العمود الرابع؟",
      "options": [
        "[n·p, o·p, a·p, 1]ᵀ",
        "[−(n·p), −(o·p), −(a·p), 1]ᵀ",
        "[−p_x, −p_y, −p_z, 1]ᵀ",
        "[0, 0, 0, 1]ᵀ"
      ],
      "correct": 1,
      "expEn": "Dr. Tarek warned strongly (70:26): «أوعى تنسى إشارة السالب!» — Top-left is Rᵀ, 4th column is [−(n·p), −(o·p), −(a·p), 1]ᵀ.",
      "expAr": "الجزء العلوي الأيسر هو مدور Rᵀ والعمود الرابع [−(n·p), −(o·p), −(a·p), 1]ᵀ — لا تنسَ إشارة السالب!",
      "backup": false
    },
    {
      "id": "xm-21",
      "unit": "Lec 3: Transformations & Inverse",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Final 2026 Q3-A",
      "q": "From ³T_H · ᴴT_E · ᴱT_obj = ³T_cam · ᶜᵃᵐT_obj, what is the exact isolated formula for ᴱT_obj?",
      "qAr": "من معادلة الكاميرا على اللينك الثالث (فاينال 2026 Q3-A)، ما الصيغة الصحيحة لمعادلة ᴱT_obj؟",
      "options": [
        "(³T_H)⁻¹ · (ᴴT_E)⁻¹ · ³T_cam · ᶜᵃᵐT_obj",
        "(ᴴT_E)⁻¹ · (³T_H)⁻¹ · ³T_cam · ᶜᵃᵐT_obj",
        "³T_cam · ᶜᵃᵐT_obj · (ᴴT_E)⁻¹ · (³T_H)⁻¹",
        "(ᴴT_E)⁻¹ · ³T_cam · ᶜᵃᵐT_obj · (³T_H)⁻¹"
      ],
      "correct": 1,
      "expEn": "Peel from the outer left edge first: left-multiply by (³T_H)⁻¹, then left-multiply by (ᴴT_E)⁻¹. Chain check: E→H, H→3, 3→cam, cam→obj = E→obj!",
      "expAr": "نفك من الطرف الأيسر أولاً بـ (³T_H)⁻¹ ثم (ᴴT_E)⁻¹، وبفحص السلسلة: E→H→3→cam→obj = E→obj!",
      "backup": false
    },
    {
      "id": "xm-22",
      "unit": "Lec 3: Transformations & Inverse",
      "category": "recording",
      "kind": "tf",
      "tag": "🎙️ Lec 3 & 4 Exam Policy",
      "q": "True or False: In exams, Dr. Tarek requires students to manually multiply out a chain of 5 or 6 (4×4) matrices numerically.",
      "qAr": "صح أم خطأ: في الامتحان يطلب د. طارق ضرب سلسلة من 5 أو 6 مصفوفات 4×4 يدوياً بالأرقام.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Confirmed in both Lec 3 (58:24) & Lec 4 (45:35, 53:17): write each individual 4×4 matrix + the correctly ordered symbolic equation, then STOP!",
      "expAr": "خطأ! أكد الدكتور في محاضرة 3 و4: اكتب كل مصفوفة لوحدها والمعادلة الرمزية بالترتيب الصح وقف بدون ضرب يدوي!",
      "backup": false
    },
    {
      "id": "xm-23",
      "unit": "Lec 3: Transformations & Inverse",
      "category": "recording",
      "kind": "tf",
      "tag": "🎙️ Lec 3 Rule",
      "q": "True or False: Matrix multiplication is associative ((T₁T₂)T₃ = T₁(T₂T₃)) AND commutative (T₁T₂ = T₂T₁).",
      "qAr": "صح أم خطأ: ضرب المصفوفات يحقق خاصية الدمج (Associative) وخاصية الإبدال (Commutative) معاً.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Associative = YES, Commutative = NO (T₁T₂ ≠ T₂T₁; never swap matrix positions! Lec 4, 45:55).",
      "expAr": "خطأ! يحقق الدمج نعم، لكنه غير إبدالي إطلاقاً (T₁T₂ ≠ T₂T₁).",
      "backup": false
    },
    {
      "id": "xm-24",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 4 Exam Policy",
      "q": "Which set of matrices did Dr. Tarek explicitly confirm are GIVEN in the exam (do NOT rote-memorize)?",
      "qAr": "ما المصفوفات التي أكد د. طارق صراحةً أنها تكون معطاة (GIVEN) في الامتحان ولا تحتاج للحفظ؟",
      "options": [
        "Only Rot(x), Rot(y), Rot(z)",
        "Spherical (T_sph), RPY, and Euler matrices",
        "Only the Cartesian identity matrix",
        "None — every matrix must be memorized"
      ],
      "correct": 1,
      "expEn": "Confirmed at 22:38, 36:05 & 38:54 (and proven on Final 2026 Q4!): T_sph, RPY, and Euler matrices are GIVEN — focus on understanding and solving IK with them!",
      "expAr": "أكد الدكتور في م4 (وثبت في فاينال 2026 Q4) أن مصفوفات Spherical و RPY و Euler معطاة Given!",
      "backup": false
    },
    {
      "id": "xm-25",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 4 Trap",
      "q": "After moving a Cylindrical robot to a target via T_cyl(r, α, l), how do you restore its hand orientation to Identity I WITHOUT moving off the target?",
      "qAr": "بعد وصول الروبوت الأسطواني للهدف، كيف نُعيد توجيه اليد لمصفوفة الوحدة I بدون أن تتحرك من نقطة الهدف؟",
      "options": [
        "Pre-multiply by Rot(z, −α)",
        "Post-multiply by Rot(a, −α)",
        "Pre-multiply by Rot(a, −α)",
        "Multiply by Trans(0, 0, −l)"
      ],
      "correct": 1,
      "expEn": "Post-multiply by Rot(a, −α) about the moving local axis 'a' to rotate in place! Rotating about fixed Z swings the hand away from the target (Lec 4, 11:17).",
      "expAr": "بالضرب من اليمين (Post) في Rot(a, −α) حول المحور المتحرك فتدور اليد في مكانها!",
      "backup": false
    },
    {
      "id": "xm-26",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 4 IK Trap",
      "q": "For a Cylindrical robot reaching (3, −4, 7) with r > 0, in which quadrant does α lie?",
      "qAr": "لروبوت أسطواني يصل للنقطة (3, −4, 7) مع r > 0، في أي ربع تقع الزاوية α؟",
      "options": [
        "Quadrant 1",
        "Quadrant 2",
        "Quadrant 3",
        "Quadrant 4"
      ],
      "correct": 3,
      "expEn": "r cos α = 3 > 0 (Q1, Q4) and r sin α = −4 < 0 (Q3, Q4) ⇒ intersection is Quadrant 4 (α = −53.13° or 306.87°).",
      "expAr": "cos α موجبة (الربع 1 أو 4) و sin α سالبة (الربع 3 أو 4) ← الربع الرابع!",
      "backup": false
    },
    {
      "id": "xm-27",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "recording",
      "kind": "tf",
      "tag": "🎙️ Lec 4 Trap",
      "q": "True or False: In Spherical IK (e.g., target (3, 4, 7)), you can immediately discard the Q3 branch of γ as soon as you see x = 3 > 0.",
      "qAr": "صح أم خطأ: في الحل العكسي للروبوت الكروي (Spherical IK)، يمكن حذف فرع الربع الثالث لـ γ فوراً بمجرد رؤية x = 3 موجبة.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Because r·sin(β)·cos(γ) = 3 contains TWO unknown trig terms, both γ∈Q1 (β∈Q1) AND γ∈Q3 (β∈Q4) produce valid physical solutions (r > 0)!",
      "expAr": "خطأ! لأن المعادلة فيها دالتين مجهولتين sinβ و cosγ؛ يجب حل الفرعين معاً وكلاهما يعطي حلاً فيزيائياً صحيحاً!",
      "backup": false
    },
    {
      "id": "xm-28",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 4 Concept",
      "q": "What is the exact moving-frame rotation order for RPY vs. Euler angles?",
      "qAr": "ما الترتيب الصحيح للدورانات حول المحاور المتحركة لكل من RPY و Euler؟",
      "options": [
        "RPY: n → o → a  |  Euler: a → o → n",
        "RPY: a → o → n  |  Euler: a → o → a",
        "RPY: x → y → z  |  Euler: z → y → z",
        "RPY: o → a → n  |  Euler: n → o → n"
      ],
      "correct": 1,
      "expEn": "RPY uses reverse moving-frame order a → o → n (post-multiplied); Euler uses a → o → a (Lec 4, 34:32 & 38:05).",
      "expAr": "RPY بالترتيب المعكوس a → o → n، و Euler بالترتيب a → o → a (كلاهما ضرب Post).",
      "backup": false
    },
    {
      "id": "xm-29",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 4 Concept",
      "q": "Why is the 4th column of T_RPY always [0, 0, 0, 1]ᵀ?",
      "qAr": "لماذا العمود الرابع في مصفوفة RPY يساوي دائماً [0, 0, 0, 1]ᵀ؟",
      "options": [
        "Because RPY only translates along Z",
        "Because all 3 rotations occur around the hand's local moving axes (rotating in place with zero translation)",
        "Because RPY is a 3×3 matrix",
        "Because position is unknown"
      ],
      "correct": 1,
      "expEn": "Praised student question in Lec 4 (36:26): rotating about local axes (n, o, a) turns the hand in place without shifting its origin.",
      "expAr": "لأن الدورانات الثلاثة حول المحاور المحلية (n, o, a) تدير اليد في مكانها دون أي إزاحة لنقطة الأصل.",
      "backup": false
    },
    {
      "id": "xm-30",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 4 Trap",
      "q": "A Cartesian robot starts at (2, 3, 4) and is commanded to reach (5, 6, 7). What joint displacements must it execute?",
      "qAr": "روبوت ديكارتي يبدأ عند النقطة (2, 3, 4) ويُطلب منه الوصول إلى (5, 6, 7) — ما الإزاحات المطلوبة؟",
      "options": [
        "(5, 6, 7)",
        "(7, 9, 11)",
        "(3, 3, 3)",
        "(−3, −3, −3)"
      ],
      "correct": 2,
      "expEn": "When starting away from origin, Cartesian IK displacements equal target − current = (5−2, 6−3, 7−4) = (3, 3, 3) (Lec 4, 06:04).",
      "expAr": "عندما لا يبدأ من الأصل: الإزاحة المطلوبة = الهدف − الموقع الحالي = (3, 3, 3).",
      "backup": false
    },
    {
      "id": "xm-31",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "🎙️ Lec 5 Trap",
      "q": "Under what target condition does a Through-Beam optical proximity sensor FAIL, and when does a Retro-Reflective sensor FAIL?",
      "qAr": "متى يفشل حساس Through-Beam ومتى يفشل حساس Retro-Reflective؟",
      "options": [
        "Through-Beam fails on black objects; Retro-Reflective fails on transparent objects",
        "Through-Beam fails on transparent objects; Retro-Reflective fails on reflective objects",
        "Both fail only on metallic objects",
        "Neither sensor is affected by surface properties"
      ],
      "correct": 1,
      "expEn": "Asked directly in Lec 5 (07:10 & 08:33): transparent objects let the through-beam pass straight through; reflective objects bounce the retro-reflective beam back like a reflector!",
      "expAr": "Through-Beam يفشل مع الشفاف (يمرر الضوء)، وRetro-Reflective يفشل مع العاكس (يعكس الضوء مثل العاكس).",
      "backup": false
    },
    {
      "id": "xm-32",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "tf",
      "tag": "🎙️ Lec 5 Classic Trap",
      "q": "True or False: An LVDT (Linear Variable Differential Transformer) is classified as a Proximity Sensor.",
      "qAr": "صح أم خطأ: يُصنَّف حساس الـ LVDT كحساس تقارب (Proximity Sensor).",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! («لأ طبعاً، ده اتربط!» — Lec 5, 25:10). Proximity means strictly NON-CONTACT, whereas an LVDT core rod must be mechanically attached to the moving joint!",
      "expAr": "خطأ! حساس التقارب يعمل بدون تلامس، أما قلب الـ LVDT فيكون مربوطاً ميكانيكياً بالمفصل.",
      "backup": false
    },
    {
      "id": "xm-33",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "🎙️ Lec 5 Concept",
      "q": "What circuit is added to an LVDT's raw AC sinusoidal output to produce a smooth, unidirectional DC voltage proportional to linear displacement?",
      "qAr": "ما الدائرة التي تُضاف لخرج الـ LVDT المتردد (AC) لتحويله إلى جهد مستمر (DC) يتناسب مع الإزاحة؟",
      "options": [
        "An inverter and stepper driver",
        "A bridge rectifier and low-pass filter",
        "A potentiometer and XOR gate",
        "An H-bridge only"
      ],
      "correct": 1,
      "expEn": "Covered in Lec 5 (23:33–24:25): Bridge rectifier + filter circuit converts raw AC sine wave into steady proportional DC.",
      "expAr": "قنطرة توحيد (Bridge Rectifier) + فلتر (Filter) لتحويل الجهد المتردد إلى DC مستقر.",
      "backup": false
    },
    {
      "id": "xm-34",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "📡 Ch. 9 Encoders",
      "q": "Why is Gray code preferred over Natural Binary in Absolute Optical Encoders?",
      "qAr": "لماذا يُفضَّل كود Gray على الكود الثنائي العادي (Natural Binary) في الـ Absolute Optical Encoder؟",
      "options": [
        "Gray code requires fewer tracks on the disk",
        "Only 1 bit changes between any two adjacent positions, limiting transition error to 1 count",
        "Gray code works without any light source",
        "Gray code measures linear motion directly"
      ],
      "correct": 1,
      "expEn": "Natural Binary can flip all N bits simultaneously (e.g. 0111↔1000), causing huge glitches; Gray code flips strictly 1 bit per step.",
      "expAr": "كود Gray يغير بت واحداً فقط بين أي موضعين متجاورين فيحصر خطأ الانتقال في خطوة واحدة فقط.",
      "backup": false
    },
    {
      "id": "xm-35",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "📡 Ch. 9 Encoders",
      "q": "An incremental encoder has 500 slots and 2 quadrature channels (A & B). What is its resolution in 4X decoding mode?",
      "qAr": "إنكودر تزايدي به 500 فتحة وقناتين A وB — ما دقته الزاوية في وضع 4X؟",
      "options": [
        "0.72°",
        "0.36°",
        "0.18°",
        "1.44°"
      ],
      "correct": 2,
      "expEn": "4X counts all rising & falling edges of A and B: 4 × 500 = 2000 counts/rev ⇒ 360° / 2000 = 0.18°.",
      "expAr": "في وضع 4X يكون عدد النبضات 4 × 500 = 2000 ← الدقة = 360° / 2000 = 0.18°.",
      "backup": false
    },
    {
      "id": "xm-36",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "🎙️ Lec 6 Scope",
      "q": "According to Dr. Tarek's explicit Lec 6 clarification, which formulas in Ch. 9 Part 2 (Strain Gages) are emphasized vs. read-only?",
      "qAr": "حسب توضيح د. طارق الصريح في المحاضرة 6، ما المعادلتان الأساسيتان المطلوبتان مقارنةً بباقي استنتاجات الفصل 9؟",
      "options": [
        "All Eqs. 9.3–9.36 must be derived from memory",
        "Only R = ρL/A and Wheatstone balance R₁/R₂ = R₃/R₄ are emphasized; complex derivations (Eqs. 9.3–9.36) are read-only",
        "Only rosette principal stress equations are required",
        "No equations at all are in the slides"
      ],
      "correct": 1,
      "expEn": "Verbatim Lec 6 (31:31): «اقروها لكن مش للاستنتاج، للعلم مش أكتر» — focus on R = ρL/A, Wheatstone balance, and practical sensor concepts!",
      "expAr": "صرّح الدكتور في م6 أن الاستنتاجات المعقدة للعلم فقط، والأساسي هو R = ρL/A واتزان قنطرة ويتستون وفهم الفكرة.",
      "backup": false
    },
    {
      "id": "xm-37",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "🎙️ Lec 6 Concept",
      "q": "Why is a foil Strain Gage patterned in a zigzag grid, and how many arms of a Wheatstone bridge does ONE zigzag gage occupy?",
      "qAr": "لماذا يُصنع الـ Strain Gage على شكل Zigzag، وكم ذراعاً يشغل في قنطرة ويتستون؟",
      "options": [
        "To reduce resistance; occupies all 4 arms",
        "To amplify tiny micrometer elongation N×; occupies 1 single arm",
        "To cancel temperature automatically; occupies 2 arms",
        "To measure rotation only; occupies 3 arms"
      ],
      "correct": 1,
      "expEn": "Folding into N lines multiplies ΔL by N× (amplifies ΔR), and the entire zigzag pattern acts as ONE single resistor (1 bridge arm; Lec 6, 04:22 & 10:50).",
      "expAr": "لتكبير الاستطالة الميكرومترية N ضعف، ويمثل الـ Zigzag بأكمله مقاومة واحدة (ذراعاً واحداً) في القنطرة.",
      "backup": false
    },
    {
      "id": "xm-38",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "🎙️ Lec 6 Concept",
      "q": "What is the exact purpose of the variable resistor (R₄) in a Strain Gage Wheatstone bridge?",
      "qAr": "ما الوظيفة الأساسية للمقاومة المتغيرة (R4) في قنطرة ويتستون الخاصة بالـ Strain Gage؟",
      "options": [
        "To increase excitation voltage",
        "To zero/balance the bridge (V_AB = 0) before applying mechanical load",
        "To convert AC to DC",
        "To measure temperature directly"
      ],
      "correct": 1,
      "expEn": "R₄ adjusts the bridge to exact zero balance (V_AB = 0) at zero load, absorbing baseline wire/gage tolerances (Lec 6, 13:26).",
      "expAr": "لضبط وضع الصفر والاتزان (V_AB = 0) قبل التحميل الميكانيكي.",
      "backup": false
    },
    {
      "id": "xm-39",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "🎙️ Lec 6 Trap",
      "q": "To cancel thermal drift inside the strain gage itself, how are the Active and Dummy (Passive) gages mounted physically and wired electrically?",
      "qAr": "لإلغاء التغير الحراري في مقياس الانفعال نفسه، كيف يُركَّب ويُوصَّل مقياسا Active و Dummy؟",
      "options": [
        "Physically parallel to each other; wired in opposite bridge arms",
        "Physically at the same temperature with Dummy rotated 90° (or unloaded); wired in 2 adjacent bridge arms",
        "Physically in different rooms; wired in series",
        "Only 1 gage with 2 wires is needed"
      ],
      "correct": 1,
      "expEn": "Same temperature + 2 adjacent arms + Dummy physically rotated 90° (passive direction, or unloaded block) so temperature cancels while strain unbalances the bridge (Lec 6, 27:56).",
      "expAr": "نفس المكان والحرارة، متوصلين في فرعين متجاورين، والـ Dummy مركب فيزيائياً عمودياً بزاوية 90° (أو غير محمّل) لإلغاء الحرارة فقط.",
      "backup": false
    },
    {
      "id": "xm-40",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "tf",
      "tag": "🎙️ Lec 6 Scope",
      "q": "True or False: In Dr. Tarek's ACE 322 lectures (Lecs 5–6), the Sensors module continues after Strain Gages to cover piezoelectric accelerometers and vision cameras.",
      "qAr": "صح أم خطأ: في محاضرات د. طارق (ACE 322)، يستمر جزء الحساسات بعد الـ Strain Gages ليشمل حساسات التسارع والـ Piezoelectric والكاميرات.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE for Dr. Tarek's ACE 322 lectures! At Lec 6 (35:47), Dr. Tarek declared «بكده أنهينا جزء الـ Sensors» right after Strain Gages. (Note: Dr. Emad's ITR syllabus in the `new` folder DOES cover IMU/Cameras — saved separately under Backup Module 2!)",
      "expAr": "خطأ بالنسبة لمحاضرات د. طارق (ACE 322) التي انتهت عند الـ Strain Gages! (بينما منهج د. عماد ITR في مجلد New يشمل الـ IMU والكاميرات — محفوظة كاحتياطي في قسم Backup).",
      "backup": false
    },
    {
      "id": "xm-41",
      "unit": "Lec 7–8: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 7 Grading Rule",
      "q": "According to Dr. Tarek's strict D-H exam grading rule, what mark does a student receive if they write a correct D-H table WITHOUT drawing the joint numbers, Z-axes, and X-axes on the robot?",
      "qAr": "حسب قاعدة تصحيح د. طارق الصارمة في D-H، ما الدرجة التي يحصل عليها طالب كتب الجدول صحيحاً لكنه لم يرسم أرقام المفاصل ومحاور Z وX؟",
      "options": [
        "Full marks",
        "Half marks",
        "ZERO (صفر)",
        "Only 1 mark deducted"
      ],
      "correct": 2,
      "expEn": "Verbatim Lec 7 (59:56): «لو ما عملش الرسمة وكتب الجدول ياخد كام؟ صفر! الجدول جاي من الرسم!» (And if you draw axes with 1 mistake, follow-through grading still awards table marks if table matches YOUR drawing!)",
      "expAr": "ياخد صفر فوراً! لأن الجدول ناتج من الرسم (مع ميزة التصحيح التتابعي لو جدولك مطابق لرسمتك).",
      "backup": false
    },
    {
      "id": "xm-42",
      "unit": "Lec 7–8: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 8 Final Q&A",
      "q": "When asked directly at the end of Lecture 8 what a Final Exam D-H question asks for (A-matrices vs. drawing & table), what did Dr. Tarek answer?",
      "qAr": "عندما سُئل د. طارق في نهاية المحاضرة 8 عمّا يُطلب في سؤال D-H في الفاينال، بماذا أجاب؟",
      "options": [
        "Multiply all 6 A-matrices numerically",
        "The coordinate frame drawing and the D-H parameters table («الرسمة والجدول»)",
        "Inverse kinematics only",
        "Trajectory polynomials"
      ],
      "correct": 1,
      "expEn": "At Lec 8 (43:58–44:08), Dr. Tarek answered directly: «الرسمة والجدول» (Frame Drawing & D-H Table)!",
      "expAr": "أجاب د. طارق مباشرة في الدقيقة 44:06: «الرسمة والجدول»!",
      "backup": false
    },
    {
      "id": "xm-43",
      "unit": "Lec 7–8: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 7 Rule",
      "q": "In Standard D-H (Rot_z(θ)·Trans_z(d)·Trans_x(a)·Rot_x(α)), which parameters act on Z vs. X, and how are A₁, A₂, ... combined?",
      "qAr": "في طريقة D-H القياسية، أي المعاملات على محور Z وأيها على X، وكيف تُضرب المصفوفات A₁, A₂, ...؟",
      "options": [
        "θ, a on Z; d, α on X — Pre-multiplied",
        "θ, d on Z; a, α on X — Post-multiplied (Moving frames)",
        "θ, d on Z; a, α on X — Pre-multiplied (Fixed frames)",
        "d, a on Y; θ, α on Z — Post-multiplied"
      ],
      "correct": 1,
      "expEn": "First two (θ, d) are about/along Z; last two (a, α) are along/about X; and because joint frames move with their links, all matrices are POST-multiplied! (Lec 7, 35:51–38:45).",
      "expAr": "أول معاملين (θ, d) على Z وآخر معاملين (a, α) على X، وبما أن محاور المفاصل متحركة فالضرب دائماً Post-multiply!",
      "backup": false
    },
    {
      "id": "xm-44",
      "unit": "Lec 7–8: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 7 Self-Check",
      "q": "After completing a D-H table for a robot with 3 joints and internal link lengths a₁, d₃, you notice that 'a₁' never appeared anywhere in your table. What does this guarantee?",
      "qAr": "بعد إنهاء جدول D-H لروبوت به طول داخلي a₁، لاحظت أن الرمز a₁ لم يظهر في أي خانة بالجدول — ماذا يعني ذلك؟",
      "options": [
        "a₁ simply cancelled out and the table is fine",
        "Your D-H solution is GUARANTEED WRONG — recheck your frames and table",
        "a₁ must be placed in column α",
        "It means the robot has 0 DOF"
      ],
      "correct": 1,
      "expEn": "Doctor's Completeness Self-Check (Lec 7, 33:52 & Lec 8, 17:15): EVERY internal link constant and DOF variable MUST appear in the table!",
      "expAr": "حسب اختبار التأكد الفوري للدكتور: غياب أي طول داخلي أو متغير مفصل من الجدول يعني أن حلك خطأ بنسبة 100%!",
      "backup": false
    },
    {
      "id": "xm-45",
      "unit": "Lec 7–8: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 7 Geometric Case",
      "q": "When consecutive Z-axes (Z_{i−1} and Z_i) are SKEW (neither parallel nor intersecting), how many common normals X_i exist?",
      "qAr": "عندما يكون محوران متتاليان (Z_{i−1} و Z_i) متخالفين (Skew)، كم عدد الأعمدة المشتركة X_i بينهما؟",
      "options": [
        "Zero",
        "Exactly ONE unique shortest common normal",
        "Infinitely many",
        "Two perpendicular normals"
      ],
      "correct": 1,
      "expEn": "Skew lines have exactly ONE unique common normal (the shortest segment between them; Lec 7, 16:37).",
      "expAr": "المستقيمان المتخالفان لهما قاطع عمودي مشترك واحد وحيد (أقصر مسافة بينهما).",
      "backup": false
    },
    {
      "id": "xm-46",
      "unit": "Lec 7–8: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 8 Video 1",
      "q": "In Dr. Tarek's Lecture 8 Video 1 & 2 solution for Pr. 2.19 (4-DOF RRPR SCARA), why is d = 2d₂ in Row 1→2?",
      "qAr": "في حل د. طارق لمسألة Pr. 2.19 (SCARA 4-DOF) بفيديو المحاضرة 8، لماذا كانت قيمة d في الصف 1→2 تساوي 2d₂؟",
      "options": [
        "Because Link 2 sits inside a clevis/forked slot of Link 1",
        "Because Link 2 is stacked on top of Link 1, separating their midlines vertically by d₂ + d₂ = 2d₂",
        "Because d₂ is the radius of the base",
        "Because the quill rotates 180°"
      ],
      "correct": 1,
      "expEn": "Video 1 (00:04–01:26): Stacked/overlapping links have vertically offset midlines (d₂ + d₂ = 2d₂), unlike a clevis/forked joint (d = 0)!",
      "expAr": "لأن اللينك 2 متراكب فوق اللينك 1 فتكون المسافة الرأسية بين خطي منتصفيهما d₂ + d₂ = 2d₂!",
      "backup": false
    },
    {
      "id": "xm-47",
      "unit": "Lec 7–8: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 8 Trap",
      "q": "In Pr. 2.19 (4-DOF RRPR SCARA), why is θ = 0° (NOT θ₃) in Row 2→3 (between prismatic Joint 2 and rotary Joint 3)?",
      "qAr": "في مسألة Pr. 2.19 (SCARA 4-DOF)، لماذا قيمة θ في الصف 2→3 تساوي 0° وليست θ₃؟",
      "options": [
        "Because Joint 3 is welded",
        "Because a joint only moves what is AFTER it — Joint 3 rotates x_H (Row 3→H), while prismatic Joint 2 keeps x₂ ∥ x₃ FOREVER",
        "Because x₂ and x₃ are perpendicular",
        "Because α = 180° cancels θ₃"
      ],
      "correct": 1,
      "expEn": "Crucial Lec 8 rule (31:31–32:00): A joint moves ONLY everything AFTER it! Joint 2 is prismatic ⇒ x₂ ∥ x₃ forever (θ = 0°); Joint 3's θ₃ appears in Row 3→H!",
      "expAr": "قاعدة د. طارق: المفصل يحرك ما بعده فقط! المفصل 2 خطي لذا x₂ ∥ x₃ دائماً (θ=0)، وتظهر θ₃ في الصف 3→H!",
      "backup": false
    },
    {
      "id": "xm-48",
      "unit": "Lec 7–8: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 8 Trap",
      "q": "In Pr. 2.19 Row 0→1, a student answered θ = −90° because x₀ and x₁ looked perpendicular in the 2D drawing. What is the correct entry and why?",
      "qAr": "في الصف 0→1 بمسألة Pr. 2.19 أجاب طالب θ = −90° لأن x₀ وx₁ بديا متعامدين في الرسم — ما الإجابة الصحيحة ولماذا؟",
      "options": [
        "−90° is correct because the picture shows 90°",
        "θ₀ (variable), because the 2D picture is just a frozen snapshot of a moving 3D rotary joint",
        "+90° constant",
        "0° constant"
      ],
      "correct": 1,
      "expEn": "Dr. Tarek warned (Lec 8, 34:43): «اوعى الرسمة تخدعك — دي لقطة لحظية 3D!» For any rotary joint, write its variable θ₀!",
      "expAr": "الإجابة θ₀ (متغير) لأن الرسمة مجرد لقطة لحظية لمفصل دوراني متحرك في الفراغ ثلاثي الأبعاد!",
      "backup": false
    },
    {
      "id": "xm-49",
      "unit": "Lec 7–8: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 8 Concept",
      "q": "Why do base dimensions l₁, l₂, l₃ (in Pr. 2.18) and d₁ (in Pr. 2.19) NOT appear inside the 0→H D-H table?",
      "qAr": "لماذا لم تظهر أبعاد القاعدة l₁, l₂, l₃ (في Pr. 2.18) و d₁ (في Pr. 2.19) داخل جدول D-H من 0 إلى H؟",
      "options": [
        "They are neglected as manufacturing tolerances",
        "They are external Universe-to-Base offsets represented in ^U T_0, outside ^0 T_H",
        "They are omitted by mistake",
        "D-H cannot represent vertical heights"
      ],
      "correct": 1,
      "expEn": "Explained at Lec 8 (18:08–19:20): external offsets between Universe and Joint 0 live in ^U T_0, and ^U T_H = ^U T_0 · ^0 T_H.",
      "expAr": "لأنها إزاحات خارجية بين إطار الـ Universe والقاعدة 0 فتُوضع في مصفوفة ^U T_0 خارج الجدول.",
      "backup": false
    },
    {
      "id": "xm-50",
      "unit": "Lec 7–8: D-H & Final",
      "category": "recording",
      "kind": "tf",
      "tag": "🎙️ Lec 8 Scope",
      "q": "True or False: In Standard D-H, +180° and −180° for α produce the exact same transformation matrix.",
      "qAr": "صح أم خطأ: في طريقة D-H، الزاويتان +180° و −180° للمعامل α تعطيان نفس المصفوفة تماماً.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 0,
      "expEn": "TRUE! cos(±180°) = −1 and sin(±180°) = 0 (confirmed by Dr. Tarek at Lec 8, 40:06: «الـ 180 هي السالب 180»).",
      "expAr": "صح! لأن cos(±180°)=−1 و sin(±180°)=0 فكلاهما متطابقان تماماً.",
      "backup": false
    },
    {
      "id": "xm-51",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "tf",
      "tag": "🎙️ Lec 4 & 6 Warning",
      "q": "True or False: Sections and Raspberry Pi Lab material are excluded from the written Midterm and Final exams.",
      "qAr": "صح أم خطأ: محتوى السكاشن ومعامل الراسبيري باي غير داخل في امتحانات الميدتيرم والفاينال.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! Dr. Tarek explicitly confirmed in BOTH Lec 4 (46:55) & Lec 6 (37:26) that Sections & Labs ARE included in Midterm and Final exams!",
      "expAr": "خطأ! أكد الدكتور صراحةً في المحاضرة 4 والمحاضرة 6 أن السكاشن داخلة في الميدتيرم والفاينال!",
      "backup": false
    },
    {
      "id": "xm-52",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔧 Lab 2–3 GPIO",
      "q": "A button is wired between GPIO 17 and GND using internal pull-up (GPIO.PUD_UP). What value does GPIO.input(17) return while the button is PRESSED?",
      "qAr": "زر موصل بين GPIO 17 و GND مع تفعيل مقاومة الرفع الداخلية PUD_UP — ماذا تعيد GPIO.input(17) أثناء الضغط على الزر؟",
      "options": [
        "GPIO.HIGH (1)",
        "GPIO.LOW (0)",
        "3.3 (float)",
        "Random floating value"
      ],
      "correct": 1,
      "expEn": "With PUD_UP, unpressed = HIGH (pulled to 3.3V) and pressed shorts the pin to GND = LOW (0)!",
      "expAr": "مع PUD_UP يكون الطرف HIGH قبل الضغط، وعند الضغط يتصل بالأرضي فيقرأ LOW (0)!",
      "backup": false
    },
    {
      "id": "xm-53",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔧 Lab 4 Ultrasonic",
      "q": "What is the minimum Trig HIGH pulse duration and ultrasonic frequency of the HC-SR04 sensor, and what unit-conversion factor was missing in the Lab 4 slides?",
      "qAr": "ما مدة نبضة Trig وتردد حساس HC-SR04، وما معامل التحويل الذي نُسي في سلايدز المعمل الرابع؟",
      "options": [
        "1 ms, 20 kHz, missing ÷100",
        "10 µs, 40 kHz, missing ×100 (meters to cm)",
        "100 µs, 50 Hz, missing ×2",
        "10 µs, 40 kHz, missing ÷2"
      ],
      "correct": 1,
      "expEn": "HC-SR04 takes a ≥10 µs Trig pulse, emits 40 kHz bursts, and distance(cm) = 0.5 · T · (331 + 0.6·Temp) · 100!",
      "expAr": "نبضة 10 ميكروثانية وتردد 40 كيلوهرتز، والسلايدز نسيت الضرب في ×100 لتحويل المتر إلى سنتيمتر.",
      "backup": false
    },
    {
      "id": "xm-54",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔧 Lab 4 DHT11",
      "q": "In the DHT11 40-bit 1-wire protocol, how does the receiver distinguish a logic '0' bit from a logic '1' bit?",
      "qAr": "في بروتوكول السلك الواحد لحساس DHT11 (40 بت)، كيف يفرق المستقبل بين البت 0 والبت 1؟",
      "options": [
        "By voltage amplitude (1.5V vs 3.3V)",
        "After 50 µs LOW: 26–28 µs HIGH = 0, whereas 70 µs HIGH = 1",
        "By SPI clock polarity",
        "By PWM frequency (50 Hz vs 100 Hz)"
      ],
      "correct": 1,
      "expEn": "Every DHT11 bit begins with 50 µs LOW; a short 26–28 µs HIGH pulse means '0', and a long ~70 µs HIGH pulse means '1'.",
      "expAr": "بعد 50 ميكروثانية LOW، مدة 26–28 ميكروثانية HIGH تعني 0، ومدة 70 ميكروثانية HIGH تعني 1.",
      "backup": false
    },
    {
      "id": "xm-55",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔧 Lab 5 SPI/MCP3208",
      "q": "What are the Raspberry Pi SPI0 BCM pins (MOSI, MISO, SCLK, CE0) and the digital output range of the 12-bit MCP3208 ADC?",
      "qAr": "ما أرقام أطراف SPI0 (BCM) على الراسبيري باي، وما المدى الرقمي لمحول MCP3208 (12 بت)؟",
      "options": [
        "MOSI=10, MISO=9, SCLK=11, CE0=8  |  Range 0–4095",
        "MOSI=12, MISO=13, SCLK=18, CE0=19  |  Range 0–1023",
        "MOSI=2, MISO=3, SCLK=4, CE0=5  |  Range 0–4095",
        "MOSI=10, MISO=9, SCLK=11, CE0=8  |  Range 0–255"
      ],
      "correct": 0,
      "expEn": "SPI0: MOSI=GPIO10, MISO=GPIO9, SCLK=GPIO11, CE0=GPIO8. 12-bit MCP3208 outputs 0 to 2¹²−1 = 4095 (mask lower 4 bits: (adc[1]&15)<<8 + adc[2]).",
      "expAr": "أطراف SPI0 هي 10 و9 و11 و8، والمحول 12 بت يعطي مدى من 0 إلى 4095.",
      "backup": false
    },
    {
      "id": "xm-56",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔧 Lab 6 PWM",
      "q": "Which 4 BCM pins on Raspberry Pi 4 support Hardware PWM?",
      "qAr": "ما أطراف الـ BCM الأربعة التي تدعم Hardware PWM على Raspberry Pi 4؟",
      "options": [
        "GPIO 2, 3, 4, 17",
        "GPIO 8, 9, 10, 11",
        "GPIO 12, 18 (PWM0) and GPIO 13, 19 (PWM1)",
        "GPIO 20, 21, 22, 23"
      ],
      "correct": 2,
      "expEn": "Hardware PWM channels on RPi 4 are PWM0 (GPIO 12, 18) and PWM1 (GPIO 13, 19).",
      "expAr": "أطراف الـ Hardware PWM هي GPIO 12 و18 (PWM0) و GPIO 13 و19 (PWM1).",
      "backup": false
    },
    {
      "id": "xm-57",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔧 Lab 7 DC Motor",
      "q": "In an L298N H-Bridge motor driver, which pin controls motor SPEED via PWM, and what protects the circuit from inductive Back EMF?",
      "qAr": "في درايفر L298N لموتور الـ DC، أي طرف يتحكم في سرعة الموتور بالـ PWM، وما العنصر الذي يحمي الدائرة من الـ Back EMF؟",
      "options": [
        "IN1 controls speed; Zener diode protects Back EMF",
        "ENA controls speed via PWM; Flyback (freewheeling) diode protects Back EMF",
        "GND controls speed; potentiometer protects Back EMF",
        "VCC controls speed; pull-up resistor protects Back EMF"
      ],
      "correct": 1,
      "expEn": "IN1/IN2 set direction (1,0=Fwd; 0,1=Rev; 0,0 or 1,1=Stop), ENA receives PWM for speed, and Flyback diodes dissipate inductive Back EMF safely.",
      "expAr": "السرعة عبر PWM على طرف ENA، والحماية من الـ Back EMF عبر الـ Flyback Diode.",
      "backup": false
    },
    {
      "id": "xm-58",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔧 Lab 8 Servo",
      "q": "Using SG90 Servo parameters (50 Hz, Duty% = 5 + θ/36), what Duty Cycle moves the servo to θ = 90° and θ = 180°?",
      "qAr": "باستخدام قانون السيرفو SG90 (تردد 50 Hz و Duty% = 5 + θ/36)، ما الـ Duty Cycle للزاويتين 90° و 180°؟",
      "options": [
        "90° → 5%,  180° → 10%",
        "90° → 7.5% (1.5 ms),  180° → 10% (2.0 ms)",
        "90° → 50%,  180° → 100%",
        "90° → 2.5%,  180° → 5%"
      ],
      "correct": 1,
      "expEn": "At 50 Hz (T = 20 ms): 0° = 1.0 ms (5%), 90° = 1.5 ms (7.5%), 180° = 2.0 ms (10%).",
      "expAr": "عند 50 Hz: الزاوية 0°=5%، و90°=7.5% (1.5ms)، و180°=10% (2.0ms).",
      "backup": false
    },
    {
      "id": "xm-59",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔧 Lab 9 Stepper",
      "q": "How many full steps are needed to rotate a 1.8°/step Bipolar Stepper Motor by 90°, and how do you reverse its direction in Python?",
      "qAr": "كم خطوة كاملة يحتاجها Stepper Motor بزاوية خطوة 1.8° ليدور 90°، وكيف نعكس اتجاهه في بايثون؟",
      "options": [
        "200 steps; multiply duty cycle by −1",
        "50 steps; reverse the excitation sequence list (seq[::-1])",
        "100 steps; swap Brown and Orange wires",
        "90 steps; set ENA = LOW"
      ],
      "correct": 1,
      "expEn": "90° / 1.8° = 50 full steps (200 steps/rev). Reversing direction simply runs the 4-step sequence backward: seq[::-1]!",
      "expAr": "90° / 1.8° = 50 خطوة كاملة، وعكس الاتجاه بعكس ترتيب مصفوفة الخطوات seq[::-1].",
      "backup": false
    },
    {
      "id": "xm-60",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "tf",
      "tag": "🔧 Lab 8–9 Compare",
      "q": "True or False: A standard Bipolar Stepper Motor runs in closed-loop control with an internal feedback potentiometer, whereas an SG90 Servo runs open-loop.",
      "qAr": "صح أم خطأ: يعمل الـ Stepper Motor العادي بنظام تحكم مغلق (Closed-Loop) بمقاومة متغيرة داخلية، بينما يعمل الـ SG90 Servo بنظام مفتوح (Open-Loop).",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE — it's the exact opposite! Standard SG90 Servo is CLOSED-LOOP (internal potentiometer), while a standard Stepper Motor is OPEN-LOOP (no built-in feedback).",
      "expAr": "خطأ — العكس تماماً! السيرفو SG90 نظام مغلق (Closed-Loop) به Potentiometer داخلي، أما الـ Stepper فمفتوح الدائرة (Open-Loop).",
      "backup": false
    },
    {
      "id": "qz1-01",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Quiz 1 Official (Ch. 1)",
      "q": "[Quiz 1 · Q1] According to the Japanese Industrial Robot Association (JIRA), which class of robot is capable of understanding and responding to changes in its environment?",
      "qAr": "[كويز 1 الرسمي · س1] وفقاً لتصنيف JIRA الياباني، أي فئة من الروبوتات قادرة على فهم التغيرات في بيئتها والاستجابة لها؟",
      "options": [
        "Class 1: Manual-Handling Device",
        "Class 2: Fixed Sequence Robot",
        "Class 4: Playback Robot",
        "Class 6: Intelligent Robot"
      ],
      "correct": 3,
      "expEn": "Official Quiz 1 Key: Class 6 — Intelligent Robot understands its environment and adapts its actions when conditions change.",
      "expAr": "إجابة كويز 1 الرسمية: الفئة السادسة (Class 6: Intelligent Robot).",
      "backup": false
    },
    {
      "id": "qz1-02",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Quiz 1 Official (Ch. 1)",
      "q": "[Quiz 1 · Q2] What is the primary function of actuators in a robotic system?",
      "qAr": "[كويز 1 الرسمي · س2] ما الوظيفة الأساسية للمشغلات (Actuators) في النظام الروبوتي؟",
      "options": [
        "Store the operating system programs",
        "Move the joints based on control signals from the controller",
        "Sense temperature and light in the room",
        "Convert AC mains power to USB 5V"
      ],
      "correct": 1,
      "expEn": "Official Quiz 1 Key: Actuators (the 'muscles') move the robot's joints based on control signals from the controller.",
      "expAr": "إجابة كويز 1 الرسمية: تحريك المفاصل بناءً على إشارات التحكم القادمة من المتحكم.",
      "backup": false
    },
    {
      "id": "qz1-03",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Quiz 1 Official (Ch. 1)",
      "q": "[Quiz 1 · Q3] What defines a Mobile Robot?",
      "qAr": "[كويز 1 الرسمي · س3] ما الذي يعرّف الروبوت المتنقل (Mobile Robot)؟",
      "options": [
        "A robot permanently bolted to a factory floor",
        "A robot capable of moving around in its environment",
        "A robot controlled strictly by a human joystick",
        "A robot with zero actuators"
      ],
      "correct": 1,
      "expEn": "Official Quiz 1 Key: A mobile robot is capable of moving around in its environment (not fixed to one base location).",
      "expAr": "إجابة كويز 1 الرسمية: روبوت قادر على التحرك والتنقل داخل بيئته.",
      "backup": false
    },
    {
      "id": "qz1-04",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Quiz 1 Official (Ch. 1)",
      "q": "[Quiz 1 · Q4] What does the term \"Robotics\" refer to?",
      "qAr": "[كويز 1 الرسمي · س4] إلى ماذا يشير مصطلح علم الروبوتات (Robotics)؟",
      "options": [
        "Only writing Python code for Raspberry Pi",
        "The art, knowledge, and science of designing, applying, and using robots",
        "Only welding metal parts in car factories",
        "A Czech word meaning forced labor"
      ],
      "correct": 1,
      "expEn": "Official Quiz 1 Key: Robotics = the art, knowledge, and science of designing, applying, and using robots (note: 'Robota' is the Czech word, not 'Robotics').",
      "expAr": "إجابة كويز 1 الرسمية: الفن والمعرفة والعلم الخاص بتصميم وتطبيق واستخدام الروبوتات.",
      "backup": false
    },
    {
      "id": "qz1-05",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Quiz 1 Official (Ch. 1)",
      "q": "[Quiz 1 · Q5] According to the Association Française de Robotique (AFR), which robot type gathers information from its environment and adapts its behavior?",
      "qAr": "[كويز 1 الرسمي · س5] وفقاً لتصنيف AFR الفرنسي، أي نوع يجمع معلومات من بيئته ويكيّف سلوكه بناءً عليها؟",
      "options": [
        "Type A",
        "Type B",
        "Type C",
        "Type D"
      ],
      "correct": 3,
      "expEn": "Official Quiz 1 Key: AFR Type D — Same as Type C (programmable servo) PLUS the ability to acquire information from its environment and adapt.",
      "expAr": "إجابة كويز 1 الرسمية: النوع D (Type D) هو الروبوت القادر على جمع المعلومات من بيئته والتكيف معها.",
      "backup": false
    },
    {
      "id": "qz1-06",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Quiz 1 Official (Ch. 1)",
      "q": "[Quiz 1 · Q6] Which of the following is a common use of industrial robots in the automotive industry?",
      "qAr": "[كويز 1 الرسمي · س6] أي مما يلي يُعد استخداماً شائعاً للروبوتات في صناعة السيارات؟",
      "options": [
        "Welding parts during car assembly",
        "Designing vehicle insurance policies",
        "Driving test cars on highways without sensors",
        "Selling cars in showrooms"
      ],
      "correct": 0,
      "expEn": "Official Quiz 1 Key: Welding parts (spot & arc welding) during car assembly is one of the primary industrial uses of robots.",
      "expAr": "إجابة كويز 1 الرسمية: لحام الأجزاء أثناء تجميع السيارات.",
      "backup": false
    },
    {
      "id": "qz1-07",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Quiz 1 Official (Ch. 1)",
      "q": "[Quiz 1 · Q7] Which robot component physically moves the joints according to control signals?",
      "qAr": "[كويز 1 الرسمي · س7] أي مكون في الروبوت يحرك المفاصل فعلياً وفقاً لإشارات التحكم؟",
      "options": [
        "Sensors",
        "Software",
        "Actuators",
        "Power Cable"
      ],
      "correct": 2,
      "expEn": "Official Quiz 1 Key: Actuators physically drive and move the robot's joints.",
      "expAr": "إجابة كويز 1 الرسمية: المشغلات (Actuators).",
      "backup": false
    },
    {
      "id": "qz1-08",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Quiz 1 Official (Ch. 1)",
      "q": "[Quiz 1 · Q8] What is the function of the End Effector on a robotic manipulator?",
      "qAr": "[كويز 1 الرسمي · س8] ما وظيفة الأداة الطرفية (End Effector) في الذراع الروبوتي؟",
      "options": [
        "Powers the controller circuit",
        "Performs the actual task at the robot's final point (e.g., gripping, welding, painting)",
        "Compiles the operating system",
        "Anchors the base to the ground"
      ],
      "correct": 1,
      "expEn": "Official Quiz 1 Key: The End Effector (EOAT) performs the work task at the robot's final point (gripping, welding, spraying, etc.).",
      "expAr": "إجابة كويز 1 الرسمية: تنفيذ المهمة المطلوبة عند الطرف النهائي للروبوت (كالإمساك أو اللحام).",
      "backup": false
    },
    {
      "id": "qz1-09",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Quiz 1 Official (Ch. 1)",
      "q": "[Quiz 1 · Q9] Which of the following is NOT a typical core component of a robot?",
      "qAr": "[كويز 1 الرسمي · س9] أي مما يلي ليس من المكونات الأساسية للروبوت؟",
      "options": [
        "Manipulator",
        "Actuators",
        "Human operator",
        "Controller"
      ],
      "correct": 2,
      "expEn": "Official Quiz 1 Key: A human operator is NOT a component of the robot itself (the 7 core components are Manipulator, End Effector, Actuators, Sensors, Controller, Processor, Software).",
      "expAr": "إجابة كويز 1 الرسمية: المشغّل البشري (Human operator) ليس من مكونات الروبوت.",
      "backup": false
    },
    {
      "id": "qz1-10",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "📝 Quiz 1 Official (Ch. 1)",
      "q": "[Quiz 1 · Q10] What is the primary role of the Processor in a robotic system?",
      "qAr": "[كويز 1 الرسمي · س10] ما الدور الأساسي للمعالج (Processor) في الروبوت؟",
      "options": [
        "Physically grips heavy workpieces",
        "Calculates necessary movements and sends control instructions",
        "Provides hydraulic oil pressure",
        "Replaces all mechanical links"
      ],
      "correct": 1,
      "expEn": "Official Quiz 1 Key: The Processor (the 'brain') calculates the required joint motions and sends control instructions to the controller.",
      "expAr": "إجابة كويز 1 الرسمية: حساب الحركات اللازمة وإرسال تعليمات التحكم.",
      "backup": false
    },
    {
      "id": "itr-mcq-01",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 1",
      "q": "According to Isaac Asimov's Three Laws of Robotics, what takes the HIGHEST priority if two laws conflict?",
      "qAr": "وفقاً لقوانين أسيموف الثلاثة للروبوتات، أي قانون له الأولوية القصوى عند التعارض؟",
      "options": [
        "Law 3: Protect the robot's own existence",
        "Law 2: Obey all human orders unconditionally",
        "Law 1: Do not injure a human or allow a human to come to harm",
        "All three have equal priority"
      ],
      "correct": 2,
      "expEn": "Law 1 overrides Law 2, and both Law 1 & Law 2 override Law 3 (self-protection).",
      "expAr": "القانون الأول (عدم إيذاء الإنسان) يعلو على الثاني والثالث.",
      "backup": true
    },
    {
      "id": "itr-mcq-02",
      "unit": "Lec 1: Intro, Components & Configs",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 Holonomic",
      "q": "Why is a standard four-wheeled car (or differential-drive mobile robot) classified as NON-HOLONOMIC?",
      "qAr": "لماذا تُصنّف السيارة العادية (أو الروبوت التفاضلي) كنظام غير هولونومي (Non-Holonomic)؟",
      "options": [
        "Because it has zero degrees of freedom",
        "Because kinematic wheel constraints prevent it from moving instantaneously sideways in any direction",
        "Because it has no mass or inertia",
        "Because it flies in the air"
      ],
      "correct": 1,
      "expEn": "Non-holonomic systems cannot move instantaneously in arbitrary directions (e.g., cannot slide directly sideways when parallel parking).",
      "expAr": "الأنظمة غير الهولونومية لا تستطيع التحرك جانبياً لحظياً بسبب القيود الحركية للعجلات.",
      "backup": true
    },
    {
      "id": "itr-mcq-03",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 Task Space",
      "q": "What is the Task Space dimension of inserting a cylindrical peg into a round hole (where rotation around the peg's own axis does not matter)?",
      "qAr": "ما بُعد فضاء المهمة (Task Space) لإدخال مسمار أسطواني في ثقب دائري (حيث لا يهم الدوران حول محور المسمار نفسه)؟",
      "options": [
        "ℝ²",
        "ℝ³",
        "ℝ⁵",
        "ℝ⁶"
      ],
      "correct": 2,
      "expEn": "Lect 3 p. 15: Peg-in-hole requires 3 positions + 2 tilt orientations = ℝ⁵ (independent of the robot's design!).",
      "expAr": "3 إحداثيات موقع + زاويتا ميل فقط = ℝ⁵ (لأن الدوران حول محور المسمار لا يؤثر).",
      "backup": true
    },
    {
      "id": "itr-mcq-04",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 Half-DOF",
      "q": "Which of the following is an example of a Half-DOF (½ DOF) joint according to `Lect 3`?",
      "qAr": "أي مما يلي يُعد مثالاً على نصف درجة حرية (½ DOF) وفقاً للمحاضرة 3؟",
      "options": [
        "A continuous servo motor rotating 0°–360° smoothly",
        "A pneumatic cylinder that can only be fully extended (ON) or fully retracted (OFF), or a joint limited to discrete angles 0°, 30°, 60°, 90°",
        "A 3-DOF spherical shoulder joint",
        "A locked rigid link"
      ],
      "correct": 1,
      "expEn": "Lect 3 pp. 13–14 defines two Half-DOF cases: binary ON/OFF actuators (pneumatic) or discrete fixed-step positions.",
      "expAr": "نصف درجة الحرية يحدث في مشغل ON/OFF فقط (كالهوائي) أو مفصل بزوايا متقطعة ثابتة.",
      "backup": true
    },
    {
      "id": "itr-mcq-05",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "itr-backup",
      "kind": "tf",
      "tag": "🆕 Workspace",
      "q": "True or False: The Dexterous Workspace is ALWAYS a subset of (or equal to) the Reachable Workspace.",
      "qAr": "صح أم خطأ: فضاء العمل الماهر (Dexterous Workspace) دائماً جزء من فضاء العمل المتاح (Reachable Workspace).",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 0,
      "expEn": "TRUE! Reachable points need at least 1 orientation, whereas Dexterous points must be reachable with ALL arbitrary orientations.",
      "expAr": "صح! لأن النقطة الماهرة يجب الوصول إليها بجميع الاتجاهات الممكنة.",
      "backup": true
    },
    {
      "id": "itr-mcq-06",
      "unit": "Lec 9 (ITR): Joints & Grübler DoF",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 2",
      "q": "A belt or rope that deforms slightly without affecting motion transmission is classified as what type of link?",
      "qAr": "السير أو الحبل الذي يتشوه جزئياً بدون التأثير على نقل الحركة يُصنّف كأي نوع من الروابط؟",
      "options": [
        "Rigid link",
        "Flexible link",
        "Fluid link",
        "Ternary link"
      ],
      "correct": 1,
      "expEn": "Lect 2 pp. 8–9: Belts/ropes = Flexible links; hydraulic oil = Fluid link; crank/rod = Rigid link.",
      "expAr": "رابط مرن (Flexible link).",
      "backup": true
    },
    {
      "id": "itr-mcq-07",
      "unit": "Lec 9 (ITR): Joints & Grübler DoF",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 Sheet 1",
      "q": "When counting links n in Planar Grübler's formula M = 3(n−1) − 2j_p − j_h, how are 3 separate ground/frame symbols on a diagram counted?",
      "qAr": "عند عدّ الروابط n في معادلة جروبلر، كيف تُحسب 3 رموز تثبيت أرضي (Ground) مرسومة في أماكن مختلفة؟",
      "options": [
        "As 3 separate links",
        "As 1 single ground link",
        "As 0 links",
        "As 3 joints"
      ],
      "correct": 1,
      "expEn": "All ground/frame supports are rigidly connected to Earth and ALWAYS count together as ONE single link!",
      "expAr": "تُحسب جميع نقاط التثبيت الأرضي معاً كرابط واحد فقط (1 link)!",
      "backup": true
    },
    {
      "id": "itr-mcq-08",
      "unit": "Lec 9 (ITR): Joints & Grübler DoF",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 Sheet 1",
      "q": "In Sheet 1 Q6, an 8-link planar mechanism has 1 slider, 6 ordinary pin joints, and 1 overlapping coaxial pin A connecting 3 links. What is its DoF?",
      "qAr": "في شيت 1 س6: ميكانيزم من 8 روابط به منزلق واحد و6 مسامير عادية ومسمار مشترك A يربط 3 روابط. ما درجة حريته؟",
      "options": [
        "M = 1",
        "M = 3",
        "M = 5",
        "M = 0"
      ],
      "correct": 1,
      "expEn": "Pin A counts as (3−1)=2 joints ⇒ j_p = 1 + 6 + 2 = 9 ⇒ M = 3(8−1) − 2(9) = 21 − 18 = 3 DoF.",
      "expAr": "المسمار A يُحسب بمفصلين ⇐ j_p = 9 ⇐ M = 3(7) − 2(9) = 3.",
      "backup": true
    },
    {
      "id": "itr-mcq-09",
      "unit": "Lec 10 (ITR): Extended Sensors",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 4",
      "q": "What is a \"Smart Sensor\" as defined in `ITR Lecture 4`?",
      "qAr": "ما تعريف الحساس الذكي (Smart Sensor) في المحاضرة 4؟",
      "options": [
        "Any sensor connected to Wi-Fi",
        "A sensor combined with its signal conditioning circuitry in the same package",
        "A mechanical limit switch",
        "A sensor that uses no electricity"
      ],
      "correct": 1,
      "expEn": "ITR Lec 4 Slide 16: Smart Sensors integrate the sensing element and signal conditioning (amplification, filtering, range change, ADC) in one package.",
      "expAr": "حساس مدمجة بداخله دائرة تكييف الإشارة (Signal Conditioning) في نفس الوحدة.",
      "backup": true
    },
    {
      "id": "itr-mcq-10",
      "unit": "Lec 10 (ITR): Extended Sensors",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 4",
      "q": "Why is a Full-Bridge (4 strain gauges) specifically used over a Half-Bridge in `ITR Lecture 4`?",
      "qAr": "لماذا تُستخدم قنطرة ويتستون الكاملة (Full-Bridge بـ 4 مقاييس) بدلاً من قنطرة النصف؟",
      "options": [
        "To lower output voltage",
        "To compensate for non-linearity in a half bridge (while preserving thermal compensation)",
        "To eliminate the need for power supply",
        "Because bonded gauges cannot work in half bridges"
      ],
      "correct": 1,
      "expEn": "ITR Lec 4 Slide 31: Half-bridge cancels surrounding temperature; Full-bridge explicitly compensates the remaining non-linearity.",
      "expAr": "لتعويض عدم الخطية (Non-linearity) الموجودة في قنطرة النصف مع استمرار تعويض الحرارة.",
      "backup": true
    },
    {
      "id": "itr-mcq-11",
      "unit": "Lec 10 (ITR): Extended Sensors",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 5",
      "q": "In a Capacitive Displacement Sensor, what happens if the applied supply voltage V_s exceeds the capacitor's rated voltage (V_s > V_capacitor)?",
      "qAr": "في الحساس السعوي، ماذا يحدث إذا تجاوز جهد المصدر الجهد المقنن للمكثف (V_s > V_capacitor)؟",
      "options": [
        "Resolution doubles safely",
        "The capacitor gets damaged / explodes",
        "It becomes an inductive sensor",
        "Nothing happens"
      ],
      "correct": 1,
      "expEn": "Esraa Qashwa Lec 5 p. 4: Supply voltage must match rated voltage; exceeding V_capacitor causes dielectric breakdown / explosion.",
      "expAr": "يتلف المكثف أو ينفجر (ملاحظة محاضرة 5).",
      "backup": true
    },
    {
      "id": "itr-mcq-12",
      "unit": "Lec 10 (ITR): Extended Sensors",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 5",
      "q": "Which proximity sensor can detect BOTH metallic AND non-metallic targets (such as liquids, plastic, and glass)?",
      "qAr": "أي حساس قرب يستطيع اكتشاف المعادن وغير المعادن معاً (كالسوائل والبلاستيك والزجاج)؟",
      "options": [
        "Inductive Proximity Sensor",
        "Capacitive Proximity Sensor",
        "Eddy Current Sensor",
        "Reed Switch"
      ],
      "correct": 1,
      "expEn": "Capacitive proximity sensors respond to dielectric changes from metals AND non-metals (liquids, glass, plastic).",
      "expAr": "حساس القرب السعوي (Capacitive Proximity Sensor).",
      "backup": true
    },
    {
      "id": "itr-mcq-13",
      "unit": "Lec 10 (ITR): Extended Sensors",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 5",
      "q": "A Reed Switch consists of two flat ferromagnetic reeds sealed in an inert glass capsule. What actuates it, and what is a classic application?",
      "qAr": "يتكون المفتاح القصبي (Reed Switch) من شريحتين مغناطيسيتين داخل أنبوب زجاجي خامل. ما الذي يشغله وما أشهر تطبيقاته؟",
      "options": [
        "Ultrasonic sound; distance mapping",
        "A magnetic field; fuel/liquid level sensing, forklift pistons, and elevator door interlocks",
        "Visible light; line following",
        "Air pressure; pneumatic gripping"
      ],
      "correct": 1,
      "expEn": "ITR Lec 5 Slide 27 & Esraa p. 8: Actuated by a magnetic field (rated 1A–230V AC/DC); used in fuel tanks, forklift pistons, and elevator doors.",
      "expAr": "يعمل بالمجال المغناطيسي ويُستخدم في قياس مستوى السوائل، مكابس الرافعات، وأبواب المصاعد.",
      "backup": true
    },
    {
      "id": "itr-mcq-14",
      "unit": "Lec 10 (ITR): Extended Sensors",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 Sheet 4",
      "q": "A robotic gripper pressure sensor reads P = 50 kPa across contact area A = 10 cm². What gripping force F is being applied?",
      "qAr": "حساس ضغط في قابض روبوت يقرأ 50 kPa على مساحة تلامس 10 cm². ما قوة القبض المطبقة؟",
      "options": [
        "5 N",
        "50 N",
        "500 N",
        "0.5 N"
      ],
      "correct": 1,
      "expEn": "F = P × A = 50,000 Pa × (10 × 10⁻⁴ m²) = 50,000 × 0.001 = 50 N (ITR Lec 5 Slide 18).",
      "expAr": "F = 50,000 × 0.001 = 50 نيوتن.",
      "backup": true
    },
    {
      "id": "itr-mcq-15",
      "unit": "Lec 10 (ITR): Extended Sensors",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 6",
      "q": "Why does the Modern Robotics Hybrid Range Sensor (45-2008) combine BOTH Ultrasonic (5–255 cm) and Optical (1–7 cm) elements?",
      "qAr": "لماذا يجمع حساس المدى الهجين (Modern Robotics 45-2008) بين الألتراسونيك (5–255 cm) والبصري (1–7 cm) معاً؟",
      "options": [
        "To measure temperature",
        "To cover the ultrasonic blind zone below 5 cm, giving full 1–255 cm coverage",
        "To replace GPS satellites",
        "To measure angular velocity"
      ],
      "correct": 1,
      "expEn": "Ultrasonic sensors are inaccurate below ~5 cm, so the short-range optical sensor covers 1–7 cm!",
      "expAr": "لتغطية المنطقة العمياء للألتراسونيك أقل من 5 سم فيعطي مدى متكاملاً من 1 إلى 255 سم.",
      "backup": true
    },
    {
      "id": "itr-mcq-16",
      "unit": "Lec 10 (ITR): Extended Sensors",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 6",
      "q": "What is the minimum number of GPS satellites required for a fix, and what is GPS's major advantage over an IMU?",
      "qAr": "ما أقل عدد من أقمار GPS اللازمة لتحديد الموقع، وما ميزته الكبرى مقارنة بالـ IMU؟",
      "options": [
        "2 satellites; works best underground",
        "At least 4 satellites; provides ABSOLUTE position with NO cumulative drift (outdoors only)",
        "1 satellite; millimeter precision",
        "24 satellites simultaneously; measures tilt"
      ],
      "correct": 1,
      "expEn": "GPS requires ≥4 satellites (24+ constellation, 20,190 km altitude), gives 3–15 m ABSOLUTE positioning (no drift), and works outdoors only (note Slide 29 typo!).",
      "expAr": "يحتاج 4 أقمار على الأقل ويعطي موقعاً مطلقاً بدون خطأ تراكمي (Drift) لكنه يعمل خارج المباني فقط.",
      "backup": true
    },
    {
      "id": "itr-mcq-17",
      "unit": "Lec 10 (ITR): Extended Sensors",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 6",
      "q": "What is the core algorithmic challenge of extracting depth from a Stereo Camera (two cameras at known positions)?",
      "qAr": "ما التحدي الأساسي عند استخراج خريطة العمق من الكاميرا المجسمة (Stereo Camera)؟",
      "options": [
        "Signal conditioning",
        "The Correspondence Search Problem (matching identical pixels across both images)",
        "Magnetic interference",
        "Air compressibility"
      ],
      "correct": 1,
      "expEn": "Lect 6 Slide 31: Stereo vision recovers depth via triangulation, but matching corresponding features between left & right images (Correspondence Search) is its primary challenge.",
      "expAr": "مشكلة البحث عن التطابق (Correspondence Search) لمطابقة نفس النقطة بين الصورتين اليمنى واليسرى.",
      "backup": true
    },
    {
      "id": "itr-mcq-18",
      "unit": "Lec 10 (ITR): Extended Sensors",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 Sheet 4",
      "q": "A rotary potentiometer (300° range, 5 V supply) outputs V_out = 2 V. What is the shaft angle θ?",
      "qAr": "مقاومة دوارة مداها 300° وجهدها 5V أعطت خرجاً 2V. ما قيمة زاوية العمود θ؟",
      "options": [
        "60°",
        "90°",
        "120°",
        "150°"
      ],
      "correct": 2,
      "expEn": "θ = (2 / 5) × 300° = 0.40 × 300° = 120° (Sheet 4 Q8 Official Key).",
      "expAr": "θ = (2/5) × 300° = 120° (40% من المدى).",
      "backup": true
    },
    {
      "id": "itr-mcq-19",
      "unit": "Lec 11 (ITR): Actuators & Motor Circuits",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 7",
      "q": "Which actuator type typically REQUIRES reduction gears because motors spin fast with relatively low raw torque?",
      "qAr": "أي نوع من المشغلات يحتاج عادةً إلى تروس تخفيض (Reduction Gears) لأن سرعته عالية وعزمه الابتدائي منخفض؟",
      "options": [
        "Hydraulic actuators",
        "Electric actuators",
        "Pneumatic cylinders",
        "Gravity actuators"
      ],
      "correct": 1,
      "expEn": "ITR Lec 7: Electric motors need gearboxes to trade high RPM for torque; hydraulic cylinders directly produce huge force (F=pA) without reduction gears.",
      "expAr": "المشغلات الكهربية (Electric actuators) تحتاج عادةً لتروس تخفيض، بخلاف الهيدروليكية.",
      "backup": true
    },
    {
      "id": "itr-mcq-20",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🆕 Motor Circuits",
      "q": "How many freewheeling (flyback) diodes are required to protect a 4-transistor H-Bridge driving a DC motor?",
      "qAr": "كم دايود حماية (Freewheeling Diode) يلزم لحماية قنطرة H-Bridge مكونة من 4 ترانزستورات؟",
      "options": [
        "1 diode",
        "2 diodes",
        "4 diodes (D1–D4, one across each transistor)",
        "0 diodes"
      ],
      "correct": 2,
      "expEn": "Motor_Connections.pdf: Each of the 4 H-bridge transistors needs an anti-parallel freewheeling diode (D1–D4) to clamp bidirectional inductive kickback.",
      "expAr": "4 دايودات حماية (D1–D4) — دايود واحد موازٍ لكل ترانزستور.",
      "backup": false
    },
    {
      "id": "itr-mcq-21",
      "unit": "Lec 11 (ITR): Actuators & Motor Circuits",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 8",
      "q": "In the `lect 8` Arduino UNO + L298N speed-control sketch, how is the 10-bit potentiometer reading (`0..1023`) converted to an 8-bit PWM value for `analogWrite()`?",
      "qAr": "في كود Arduino + L298N في المحاضرة 8، كيف تُحوَّل قراءة المقاومة المتغيرة (0..1023) إلى قيمة PWM (0..255)؟",
      "options": [
        "GPIO.PWM(10, 1023)",
        "map(potVal, 0, 1023, 0, 255)",
        "digitalRead(potVal) * 255",
        "Servo.attach(1023)"
      ],
      "correct": 1,
      "expEn": "Arduino uses map(potVal, 0, 1023, 0, 255) before passing the scaled byte to analogWrite(enA, pwmVal).",
      "expAr": "باستخدام دالة <code>map(potVal, 0, 1023, 0, 255)</code> ثم تمريرها لـ <code>analogWrite()</code>.",
      "backup": true
    },
    {
      "id": "itr-mcq-22",
      "unit": "Lec 11 (ITR): Actuators & Motor Circuits",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 8",
      "q": "Which of the following is a DISADVANTAGE of DC Servo Motors (`lect 8`)?",
      "qAr": "أي مما يلي يُعد من عيوب محركات السيرفو (DC Servo Motors) في المحاضرة 8؟",
      "options": [
        "High efficiency up to 90%",
        "High torque-to-inertia ratio",
        "Requires feedback loop tuning, is more expensive, and becomes unpredictable if feedback fails",
        "Quiet operation at high speed"
      ],
      "correct": 2,
      "expEn": "Lect 8 lists 6 servo disadvantages: needs tuning, unpredictable if feedback breaks, costly/complex, peak torque ~1% duty, overload damage, brush wear.",
      "expAr": "يحتاج ضبط لحلقة التغذية الراجعة، أغلى سعراً، ويفقد السيطرة إذا تعطل حساس التغذية الراجعة.",
      "backup": true
    },
    {
      "id": "itr-mcq-23",
      "unit": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 9",
      "q": "Which gear type consists of Sun, Planet, and Ring gears to deliver very high torque in a compact coaxial package?",
      "qAr": "أي نوع من التروس يتكون من ترس شمس (Sun) وكواكب (Planet) وحلقة (Ring) لإعطاء عزم عالٍ في حجم صغير؟",
      "options": [
        "Spur Gear",
        "Bevel Gear",
        "Planetary Gear",
        "Worm Gear"
      ],
      "correct": 2,
      "expEn": "Planetary gears (Sun + Planets + Ring) provide high torque density and compact inline reduction.",
      "expAr": "التروس الكوكبية (Planetary Gear).",
      "backup": true
    },
    {
      "id": "itr-mcq-24",
      "unit": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 9",
      "q": "A 10:1 reduction gearbox is attached to a robotic arm motor spinning at 5000 RPM with 20 Nm torque. What are the output speed and torque (ideal)?",
      "qAr": "جيربوكس تخفيض 10:1 متصل بموتور سرعته 5000 RPM وعزمه 20 Nm. ما السرعة والعزم عند الخرج (مثالياً)؟",
      "options": [
        "50,000 RPM and 2 Nm",
        "500 RPM and 200 Nm",
        "500 RPM and 20 Nm",
        "5000 RPM and 200 Nm"
      ],
      "correct": 1,
      "expEn": "Lect 9 Slides 14–15: ω_out = 5000 / 10 = 500 RPM; T_out = 20 × 10 = 200 Nm (power P_m = ω·T conserved).",
      "expAr": "السرعة تنقسم على 10 (500 RPM) والعزم يُضرب في 10 (200 Nm).",
      "backup": true
    },
    {
      "id": "itr-mcq-25",
      "unit": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 ITR Lec 10",
      "q": "Which stepper driving mode uses sine/cosine-scaled coil currents to minimize mechanical stress, eliminate resonance, and maximize smoothness?",
      "qAr": "أي طريقة لقيادة محرك الستيبر تستخدم تيارات جيبية متدرجة لتقليل الإجهاد الميكانيكي والرنين وتحقيق أعلى نعومة؟",
      "options": [
        "Wave Drive (1-phase)",
        "Full-Step (2-phase)",
        "Half-Step (1–2 phase)",
        "Micro-Stepping"
      ],
      "correct": 3,
      "expEn": "Micro-stepping divides each full step into fine sub-steps using sinusoidal current profiles.",
      "expAr": "التخطية الدقيقة (Micro-Stepping).",
      "backup": true
    },
    {
      "id": "itr-mcq-26",
      "unit": "Lec 12 (ITR): Gears, Stepper & Encoder Math",
      "category": "itr-backup",
      "kind": "mcq",
      "tag": "🆕 Sheet 5",
      "q": "In Sheet 5 Q8, a robot requires 190.99 wheel RPM through a 30:1 gearbox, demanding 5,730 motor RPM from a 3,000 RPM motor. What is the correct engineering conclusion?",
      "qAr": "في شيت 5 س8: الروبوت يحتاج 5,730 RPM من موتور أقصى سرعته 3,000 RPM. ما الاستنتاج الهندسي الصحيح؟",
      "options": [
        "Increase the gear ratio to 60:1",
        "The design is INFEASIBLE as given — must lower gear ratio (GR ≤ 15.71:1), use a larger wheel, or reduce target speed to ≤ 0.524 m/s",
        "Replace the encoder with 1000 PPR to make the motor spin faster",
        "Add an idler gear to double motor RPM"
      ],
      "correct": 1,
      "expEn": "Changing encoder PPR or adding an idler never changes motor RPM! You must lower GR (≤15.71:1), increase wheel diameter, or accept v_max = 0.524 m/s.",
      "expAr": "التصميم غير ممكن بالمواصفات الحالية — يجب تقليل نسبة الجيربوكس (≤15.71:1) أو تكبير العجلة أو خفض السرعة المستهدفة.",
      "backup": true
    },
    {
      "id": "itr-mcq-27",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🆕 sec 1.pdf",
      "q": "According to the USB comparison table in `sec 1.pdf`, how do USB 2.0 (Black) and USB 3.0 (Blue) differ in transfer rate and direction?",
      "qAr": "وفقاً لجدول المقارنة في `sec 1.pdf`، كيف يختلف USB 2.0 (الأسود) عن USB 3.0 (الأزرق)؟",
      "options": [
        "USB 2.0: 480 Mbps (1-way); USB 3.0: 4,800 Mbps (Bi-directional)",
        "USB 2.0: 4,800 Mbps; USB 3.0: 480 Mbps",
        "Both are 480 Mbps half-duplex",
        "USB 3.0 was released in 2000 with 4 lines"
      ],
      "correct": 0,
      "expEn": "sec 1.pdf Slide 13: USB 2.0 (2000) = 480 Mbps, 1-way, 4 lines; USB 3.0 (2008) = 4,800 Mbps (10×), bi-directional, 8 lines (slide).",
      "expAr": "USB 2.0 سرعته 480 Mbps واتجاه واحد (2000)، بينما USB 3.0 سرعته 4,800 Mbps وثنائي الاتجاه (2008).",
      "backup": false
    },
    {
      "id": "itr-mcq-28",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🆕 sec 6.pdf",
      "q": "On an MCP3208 12-bit ADC (`sec 6.pdf` Slide 17), receiving Byte1 = `0x0B` (11) and Byte2 = `0xF0` (240) decodes to what 12-bit integer?",
      "qAr": "في شريحة MCP3208 (`sec 6.pdf` سلايد 17)، استقبال Byte1 = `0x0B` وByte2 = `0xF0` يعطي أي رقم عشري من 12 بت؟",
      "options": [
        "2748 (0xABC)",
        "3056 (0xBF0)",
        "4095 (0xFFF)",
        "1024 (0x400)"
      ],
      "correct": 1,
      "expEn": "((0x0B & 15) << 8) + 0xF0 = 11 × 256 + 240 = 2816 + 240 = 3056 (0xBF0) → 2.463 V at V_ref = 3.3V.",
      "expAr": "11 × 256 + 240 = 3056 (ويعادل 0xBF0، أي 2.463 فولت عند 3.3V).",
      "backup": false
    },
    {
      "id": "itr-mcq-29",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🆕 sec 2 & 3",
      "q": "In `sec 2.pdf` Code 2B and `PWM_Task.pdf`, what exact Python bugs will crash the slide scripts if typed verbatim?",
      "qAr": "في أكواد `sec 2.pdf` و`PWM_Task.pdf`، ما الأخطاء البرمجية التي ستوقف الكود فوراً لو كُتبت كما هي في السلايد؟",
      "options": [
        "GPIO.setmode(GPIO.BCM)",
        "`except keyboard.Interrupt:` (lowercase k + extra dot) AND calling `time.sleep(0.2)` after `from time import sleep` (NameError)",
        "Using 1000 Hz frequency on GPIO 18",
        "Calling GPIO.cleanup()"
      ],
      "correct": 1,
      "expEn": "sec 2.pdf Slide 25 literally wrote `except keyboard.Interrupt:`, and PWM_Task.pdf imported `from time import sleep` then called `time.sleep(0.2)` → NameError!",
      "expAr": "سلايد 25 كتب <code>except keyboard.Interrupt:</code> بنقطة وحرف صغير، وملف PWM استدعى <code>time.sleep</code> بدون استيراد <code>time</code>.",
      "backup": false
    },
    {
      "id": "itr-mcq-30",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🆕 sec 3.pdf",
      "q": "In the standalone BC547 circuit on `sec 3.pdf` Slide 12 (9V battery, LDR on TOP from +9V to Base, 100kΩ pot to GND, 390Ω + LED on Collector), when does the LED turn ON?",
      "qAr": "في دائرة ترانزستور BC547 بسلايد 12 في `sec 3.pdf` (الـ LDR بالأعلى مع +9V ومقاومة 100kΩ للأرضي)، متى يضيء الـ LED؟",
      "options": [
        "Only in complete darkness",
        "When LIGHT hits the LDR (R_LDR drops → Base voltage rises → BC547 turns ON)",
        "Only when battery is removed",
        "Never, because BC547 is a diode"
      ],
      "correct": 1,
      "expEn": "Because the LDR is on the TOP leg to +9V, bright light reduces R_LDR, raising V_Base above 0.7V to turn Q1 (BC547) ON — a light-activated circuit!",
      "expAr": "لأن الـ LDR متصل بالأعلى مع +9V، فزيادة الضوء تقلل مقاومته فترفع جهد القاعدة فيعمل الترانزستور ويضيء الـ LED!",
      "backup": false
    }
  ],
  "unimatePlaylist": {
    "titleEn": "Fast-Track Menoufia Univ. Playlist (Unimate Community · 4 Videos · 2h 22m)",
    "titleAr": "⭐ بلايليست شرح جامعة المنوفية (Unimate Community) — نفس كتاب ومنهج د. طارق (4 فيديوهات · ساعتين و22 دقيقة)",
    "url": "https://www.youtube.com/playlist?list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
    "items": [
      {
        "label": "Ch. 1 · الفصل الأول",
        "duration": "27:20",
        "lec": "Lec 1–2",
        "url": "https://www.youtube.com/watch?v=XIbzgvifkz8&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP"
      },
      {
        "label": "Ch. 2 · الفصل الثاني",
        "duration": "44:41",
        "lec": "Lec 2–4 & 7–8",
        "url": "https://www.youtube.com/watch?v=ERnWEfiwSeM&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP"
      },
      {
        "label": "Ch. 9 Part 1 · الحساسات 1",
        "duration": "47:40",
        "lec": "Lec 5",
        "url": "https://www.youtube.com/watch?v=n2zyzzD_ZQs&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP"
      },
      {
        "label": "Ch. 9 Part 2 · الحساسات 2",
        "duration": "22:21",
        "lec": "Lec 6",
        "url": "https://www.youtube.com/watch?v=EEkgMYkzD4U&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP"
      }
    ]
  },
  "extras": [
    {
      "id": "lec9",
      "kind": "extra",
      "badge": "Backup 1 · 📦 ITR Extra",
      "shortTitle": "Backup 1 (ITR): Joints & Grübler DoF",
      "shortTitleAr": "احتياطي 1 (ITR): المفاصل ومعادلة جروبلر",
      "title": "Backup Module 1 (ITR — Dr. Emad): Mechanisms, Joint Taxonomies & Grübler's DoF",
      "titleAr": "وحدة احتياطية 1 (منهج ITR — غير مشروح عند د. طارق): الميكانيزمات والمفاصل ومعادلة جروبلر",
      "summary": "Rigid bodies, Binary/Ternary/Quaternary & Rigid/Flexible/Fluid links, Groover's 5 industrial joints (L, O, R, T, V), 6 spatial joints (R, P, H, C, U, S), Planar & 3D Grübler's DoF formulas, overlapping joint rule (k−1), locked trusses (M=0), and 17 worked examples including the Stewart Platform.",
      "summaryAr": "تعريف الجسم الصلب، تصنيف الروابط، مفاصل جروفر الـ 5 (L, O, R, T, V)، المفاصل الفراغية الـ 6، معادلة جروبلر الثنائية والثلاثية الأبعاد، قاعدة المفصل المشترك (k−1)، الهياكل المقفلة (M=0)، و17 مثالاً محلولاً بما فيها منصة ستيوارت.",
      "tags": [
        "Grubler",
        "Mobility",
        "DoF",
        "Links",
        "Groover",
        "Overlapping Joint",
        "Truss",
        "Stewart Platform",
        "Sheet 1"
      ],
      "sources": [
        "new/Lect 2 Robotic Manipulator.pdf",
        "new/ITR - Lecture 4.pdf (pp. 2–6)",
        "new/ITR - DoF Sheet.pdf",
        "new/Robotics lec 2.pdf",
        "new/Robitcs L(1-4) By Fatma Kasem.pdf",
        "new/المذكرة(4).pdf"
      ],
      "blocks": [
        {
          "title": "1. Manipulator Anatomy, Rigid Bodies & Link Classifications",
          "titleAr": "1. تشريح الذراع الآلي، الأجسام الصلبة وتصنيفات الروابط (Links)",
          "en": "Every robot manipulator follows the physical chain <code>Ground → Base → Links → Joints → End Effector</code>. A <strong>Rigid Body</strong> has zero or negligible deformation under load (distance between any two points stays constant regardless of shape: block, bar, disc/wheel). A <strong>Planar Mechanism</strong> has &gt;1 moving link and &gt;1 joint moving in parallel planes.",
          "ar": "يتكون الذراع من: <code>الأرضي → القاعدة → الروابط → المفاصل → الأداة الطرفية</code>. و<strong>الجسم الصلب (Rigid Body)</strong> لا يتشوه تحت القوى (المسافة بين أي نقطتين عليه ثابتة). و<strong>الميكانيزم المستوي</strong> تتحرك جميع روابطه في مستويات متوازية.",
          "points": [
            {
              "head": "🔗 Links Classified by Number of Nodes (Attachment Points)",
              "en": "• <strong>Binary Link:</strong> 2 nodes (connects 2 joints).<br>• <strong>Ternary Link:</strong> 3 nodes (triangular plate connecting 3 joints).<br>• <strong>Quaternary Link:</strong> 4 nodes (connects 4 joints).",
              "ar": "• <strong>رابط ثنائي (Binary):</strong> نقطتا اتصال · <strong>ثلاثي (Ternary):</strong> 3 نقاط اتصال · <strong>رباعي (Quaternary):</strong> 4 نقاط اتصال."
            },
            {
              "head": "🧱 Links Classified by Material / Connection Type",
              "en": "• <strong>Rigid Link:</strong> No deformation while transmitting motion (crank, connecting rod, cam, valve).<br>• <strong>Flexible Link:</strong> Partially deforms without disrupting motion transmission (belts, ropes, chains).<br>• <strong>Fluid Link:</strong> Fluid in a closed container transmitting motion via pressure only (hydraulic brakes, jacks, presses).",
              "ar": "• <strong>رابط صلب (Rigid):</strong> لا يتشوه أثناء نقل الحركة (ذراع التوصيل، الكامة).<br>• <strong>رابط مرن (Flexible):</strong> يتشوه جزئياً بدون تعطيل الحركة (السيور والحبال).<br>• <strong>رابط مائع (Fluid):</strong> سائل محصور ينقل الحركة بالضغط (الفرامل والمكابس الهيدروليكية)."
            }
          ]
        },
        {
          "title": "2. Joint Taxonomies: Full vs. Half, Groover's 5 Industrial Joints & 6 Spatial Joints",
          "titleAr": "2. تصنيفات المفاصل: الكامل مقابل النصف، مفاصل جروفر الـ 5، والمفاصل الفراغية الـ 6",
          "en": "Each joint connects an input link and output link, permitting specific DOFs while restricting others:<br>• <strong>Full / Primary Joint (<code>j<sub>p</sub></code>, 1 DOF in 2D):</strong> <strong>Revolute (R)</strong> (pin/hinge rotation) or <strong>Prismatic (P)</strong> (linear sliding piston).<br>• <strong>Half / Higher-Order Joint (<code>j<sub>h</sub></code>, 2 DOF in 2D):</strong> Permits <strong>both rotation AND sliding simultaneously</strong> (e.g., cam-follower, gear tooth mesh, rolling+sliding wheel).",
          "ar": "• <strong>المفصل الكامل (Full / Primary <code>j<sub>p</sub></code>):</strong> يسمح بدرجة حرية واحدة (دوراني R أو انزلاقي P).<br>• <strong>المفصل النصفي (Half / Higher-Order <code>j<sub>h</sub></code>):</strong> يسمح بـ <strong>درجتي حرية معاً (دوران + انزلاق)</strong> مثل الكامة أو الترس أو عجلة تدور وتنزلق.",
          "table": {
            "headers": [
              "Groover Symbol",
              "Joint Name · النوع",
              "Motion · الحركة",
              "Axis / Link Geometry · علاقة المحاور"
            ],
            "rows": [
              [
                "<strong>L</strong>",
                "Linear (خطي)",
                "Translational (sliding)",
                "Input &amp; output link axes are <strong>parallel</strong> (متوازيان)"
              ],
              [
                "<strong>O</strong>",
                "Orthogonal (متعامد)",
                "Translational (sliding)",
                "Input &amp; output links are <strong>perpendicular</strong> (متعامدان)"
              ],
              [
                "<strong>R</strong>",
                "Rotational (دوراني)",
                "Rotary",
                "Rotation axis is <strong>perpendicular</strong> to both input &amp; output link axes"
              ],
              [
                "<strong>T</strong>",
                "Twisting (التوائي)",
                "Rotary",
                "Rotation axis is <strong>parallel</strong> to both input &amp; output link axes"
              ],
              [
                "<strong>V</strong>",
                "Revolving (دوار)",
                "Rotary",
                "Input axis <strong>parallel</strong> to rotation axis; output axis <strong>perpendicular</strong>"
              ]
            ]
          },
          "points": [
            {
              "head": "📐 6 Standard Spatial/Planar Joint Types & Their DOF (fᵢ)",
              "en": "• <strong>Revolute (R):</strong> <code>f = 1</code> (1 rotation) · <strong>Prismatic (P):</strong> <code>f = 1</code> (1 translation) · <strong>Helical / Screw (H):</strong> <code>f = 1</code> (coupled rotation + translation)<br>• <strong>Cylindrical (C):</strong> <code>f = 2</code> (independent rotation + translation on same axis) · <strong>Universal (U):</strong> <code>f = 2</code> (2 orthogonal rotations) · <strong>Spherical / Ball (S):</strong> <code>f = 3</code> (3 rotations).",
              "ar": "• <strong>1 DOF:</strong> دوراني R، انزلاقي P، حلزوني H.<br>• <strong>2 DOF:</strong> أسطواني C (دوران + انزلاق مستقلان)، كاردان/شامل U (دورانان متعامدان).<br>• <strong>3 DOF:</strong> كروي S (3 دورانات مثل مفصل الكتف)."
            }
          ],
          "callout": {
            "type": "warn",
            "title": "⚠️ Slide Typo Flag (`Lect 2` p. 16 & Fatma Kasem p. 7)",
            "en": "<code>Lect 2</code> p. 16 accidentally prints <code>(T)</code> beside Orthogonal and leaves Twisting blank <code>()</code>! Verified correct Groover symbols from <code>Lect 3</code> pp. 4–7 are <strong><code>L, O, R, T, V</code></strong>: Cartesian = <code>L-O-O</code>, Cylindrical = <code>T-L-O</code>, Polar/Spherical = <code>T-R-L</code>, Articulated = <code>T-R-R</code>.",
            "ar": "<strong>تنبيه خطأ طباعي في السلايد:</strong> سلايد 16 في المحاضرة 2 كتب <code>(T)</code> بجانب Orthogonal بالخطأ؛ الرموز الصحيحة المؤكدة في المحاضرة 3 هي: <code>L, O, R, T, V</code> (الديكارتي <code>L-O-O</code>، الأسطواني <code>T-L-O</code>، القطبي <code>T-R-L</code>، المفصلي <code>T-R-R</code>)."
          }
        },
        {
          "title": "3. Planar Mobility & General 2D/3D Grübler's Formulas + Two Critical Rules",
          "titleAr": "3. معادلتا درجات الحرية (جروبلر المستوية والفراغية) وقاعدتا الامتحان الذهبيتان",
          "en": "<strong>Mobility / DOF (M):</strong> The number of independent inputs (<strong>actuators</strong>) required to uniquely position every link relative to ground. Most closed machine linkages have <code>M = 1</code>.",
          "ar": "<strong>درجة الحرية (Mobility / DoF):</strong> عدد المدخلات المستقلة (أي <strong>عدد المشغلات Actuators</strong>) اللازمة لتحديد وضع جميع الروابط بدقة بالنسبة للأرضي.",
          "formulas": [
            {
              "label": "Planar Gruebler–Kutzbach Mobility Equation (2D — Lect 2 & Sheet 1)",
              "html": "M = 3(n − 1) − 2j<sub>p</sub> − j<sub>h</sub>",
              "ar": "حيث <code>n</code> = العدد الكلي للروابط (<strong>كل رموز الأرضي تُحسب رابطاً واحداً فقط!</strong>)، <code>j<sub>p</sub></code> = عدد المفاصل الكاملة (1 DOF)، <code>j<sub>h</sub></code> = عدد المفاصل النصفية (2 DOF)."
            },
            {
              "label": "General 2D & 3D Grübler's Formula (ITR Lec 4 pp. 2–6)",
              "html": "DoF = m(N − 1 − J) + Σ<sub>i=1..J</sub> f<sub>i</sub> &nbsp;&nbsp;(m = 3 planar 2D, &nbsp;m = 6 spatial 3D)",
              "ar": "الصيغة العامة: <code>m = 3</code> للميكانيزم المستوي (2D) و<code>m = 6</code> للفراغي (3D)، و<code>N</code> عدد الروابط شاملاً الأرضي، و<code>J</code> عدد المفاصل، و<code>f<sub>i</sub></code> درجات حرية كل مفصل."
            }
          ],
          "points": [
            {
              "head": "🔒 Rule 1 — Locked Mechanism / Rigid Structure / Truss (M = 0)",
              "en": "If <code>M = 0</code> (or negative), zero independent motions exist — the assembly is a <strong>locked rigid structure (truss / الجمالون)</strong>, e.g., a 3-bar triangle (<code>3(3−1)−2(3)=0</code>) or 5-link A-frame (<code>3(5−1)−2(6)=0</code>).",
              "ar": "إذا كانت <code>M = 0</code> فالميكانيزم <strong>مغلق لا يتحرك (هيكل صلب / Truss)</strong> مثل المثلث الثلاثي أو هيكل حرف A."
            },
            {
              "head": "🎯 Rule 2 — Overlapping / Compound Pin Joint Rule (🔥 FAVORITE EXAM TRAP!)",
              "en": "A single joint connects exactly <strong>2 links</strong>. Whenever <strong><code>k</code> links</strong> meet at one shared coaxial pin, it MUST be counted as <strong><code>(k − 1)</code> primary pin joints!</strong> Example: <strong>3 links</strong> at Pin A = <code>3 − 1 = 2</code> revolute joints (used in <code>Lect 2</code> p. 31 &amp; <code>Sheet 1</code> #6).",
              "ar": "<strong>فخ امتحان مشهور جداً:</strong> المفصل الواحد يربط رابطين فقط! لو تقابل <strong><code>k</code> رابط</strong> عند نفس المسمار (Pin مشترك)، يُحسب كـ <strong><code>(k − 1)</code> مفصل</strong>! مثال: 3 روابط عند نقطة A = <strong>مفصلين (2)</strong>."
            }
          ]
        },
        {
          "title": "4. Master Table of All 17 Worked DoF & Mechanism Problems (Lect 2, Lec 4, Sheet 1 & Notes)",
          "titleAr": "4. الجدول الشامل لجميع المسائل الـ 17 المحلولة على معادلة جروبلر ودرجات الحرية",
          "en": "Every single mechanism solved across <code>Lect 2</code>, <code>ITR Lec 4</code>, <code>Sheet 1</code>, <code>Robotics lec 2</code>, and <code>Fatma Kasem</code> summarized for fast exam checking.",
          "ar": "ملخص سريع لكل مسائل درجات الحرية المحلولة في المحاضرات والشيت والمذكرات للمراجعة الفورية قبل الامتحان.",
          "table": {
            "headers": [
              "Mechanism · الميكانيزم",
              "Source",
              "Parameters",
              "Result (DoF / Actuators)"
            ],
            "rows": [
              [
                "4-Bar Linkage",
                "Lect 2 p.20",
                "n=4, j<sub>p</sub>=4",
                "3(3)−2(4) = <strong>1</strong>"
              ],
              [
                "Slider-Crank (Standard &amp; Inverted)",
                "Lec 2/4, Sh.1 #3",
                "n=4, j<sub>p</sub>=3R+1P=4",
                "3(3)−2(4) = <strong>1</strong> (1 actuator)"
              ],
              [
                "4R Open-Chain Planar Arm",
                "Lect 2, Sh.1 #4",
                "n=5, j<sub>p</sub>=4",
                "3(4)−2(4) = <strong>4</strong> (4 actuators)"
              ],
              [
                "4R Arm + Waist Base (planar count)",
                "Lect 2 p.22",
                "n=6, j<sub>p</sub>=5",
                "3(5)−2(5) = <strong>5</strong>"
              ],
              [
                "6-Bar Closed Loop w/ Ternary Plate",
                "Lect 2, Sh.1 #5",
                "n=6, j<sub>p</sub>=7",
                "3(5)−2(7) = <strong>1</strong> <em>(Sheet #5 mislabels \"Redundant\"!)</em>"
              ],
              [
                "Triple Pendulum (3 links + ground)",
                "Lect 2 p.25",
                "n=4, j<sub>p</sub>=3",
                "3(3)−2(3) = <strong>3</strong>"
              ],
              [
                "6-Bar Mechanism w/ 2 Sliders",
                "Lect 2 p.27",
                "n=6, j<sub>p</sub>=5R+2P=7",
                "3(5)−2(7) = <strong>1</strong>"
              ],
              [
                "3-Bar Triangle Truss / 5-Link A-Frame",
                "Lect 2, Lec 2 notes",
                "(n=3,j=3) / (n=5,j=6)",
                "<strong>M = 0</strong> (Locked Structure / Truss)"
              ],
              [
                "5-Bar Closed Linkage",
                "Robotics lec 2 p.4",
                "n=5, j<sub>p</sub>=5",
                "3(4)−2(5) = <strong>2</strong>"
              ],
              [
                "<strong>Rolling/Sliding Wheel (Half-Joint)</strong>",
                "ITR Lec 4 p.4, Notes",
                "n=4, j<sub>p</sub>=3, <strong>j<sub>h</sub>=1</strong>",
                "3(3)−2(3)−1 = <strong>2</strong> (Grübler: 3(4−1−4)+5=2)"
              ],
              [
                "<strong>3-Leg Platform w/ Overlapping Pin A</strong>",
                "Lect 2 p.31, Sh.1 #6",
                "n=8, <strong>j<sub>p</sub>=9</strong> (3 links @ A = 2 pins)",
                "3(7)−2(9) = <strong>3</strong> (3 actuators)"
              ],
              [
                "5-Axis Serial Arm / 2-DOF Jaw Gripper",
                "Lect 2, Sh.1 #1–2",
                "5R / 1R+1P",
                "<strong>5 DOF (5 act.)</strong> / <strong>2 DOF (2 act.)</strong>"
              ],
              [
                "<strong>3D Stewart–Gough Platform</strong>",
                "ITR Lec 4 pp.5–6",
                "m=6, N=14, J=18 (6P+6U+6S)",
                "6(14−1−18) + (6+12+18) = −30+36 = <strong>6 DOF</strong>"
              ]
            ]
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "27:20",
          "title": "⭐ Chapter One Robotics (27:20) — Unimate Community · جامعة المنوفية",
          "url": "https://www.youtube.com/watch?v=XIbzgvifkz8&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
          "note": "مراجعة سريعة بالعربي لأساسيات الروبوت ودرجات الحرية والمفاصل."
        },
        {
          "lang": "EN",
          "title": "Everything About Degrees of Freedom of a Robot — Mecharithm (Lesson 3)",
          "url": "https://www.youtube.com/watch?v=ah7Wm0FHKvI",
          "note": "Clear visual walkthrough of Grübler's mobility formula, links, joints, and 2D/3D DoF examples."
        },
        {
          "lang": "EN",
          "title": "Types of Robot Configuration: Cartesian, Cylindrical, Spherical, Articulated & SCARA — Shubham Kola",
          "url": "https://www.youtube.com/watch?v=a4ca04wG-cA",
          "note": "Visualizes joint types (L, O, R, T, V) and how they form industrial robot arms."
        }
      ],
      "quiz": [
        {
          "q": "In Planar Grübler's Mobility equation M = 3(n − 1) − 2j_p − j_h, if 3 links meet at a single coaxial pin joint A, how many primary joints does Pin A contribute?",
          "qAr": "في معادلة جروبلر المستوية، إذا التقى 3 روابط عند مسمار واحد مشترك A، فكم مفصلاً أولياً يُحسب عند النقطة A؟",
          "options": [
            "1 primary joint",
            "2 primary joints (k − 1 = 3 − 1)",
            "3 primary joints",
            "0 joints"
          ],
          "correct": 1,
          "expEn": "An overlapping pin connecting k links counts as (k − 1) primary pin joints, so 3 links = 2 joints!",
          "expAr": "المفصل المشترك بين k رابط يُحسب كـ (k − 1) مفصل أولي، إذن 3 روابط = مفصلين (2)."
        },
        {
          "q": "What is the Mobility (DoF) of a planar mechanism with n = 4 links, 3 full joints (j_p = 3), and 1 half-joint / rolling-sliding wheel (j_h = 1)?",
          "qAr": "ما درجة الحرية (DoF) لميكانيزم مستوي به n=4 روابط و3 مفاصل كاملة ومفصل نصفي واحد (j_h=1)؟",
          "options": [
            "M = 1",
            "M = 2",
            "M = 3",
            "M = 0 (Truss)"
          ],
          "correct": 1,
          "expEn": "M = 3(4 − 1) − 2(3) − 1 = 9 − 6 − 1 = 2 DOF (requires 2 independent inputs).",
          "expAr": "بالتعويض: M = 3(4−1) − 2(3) − 1 = 9 − 6 − 1 = 2."
        },
        {
          "q": "Using 3D Grübler's Formula (m = 6), what is the DoF of a Stewart–Gough Platform with N = 14 links and J = 18 joints (6 Prismatic f=1, 6 Universal f=2, 6 Spherical f=3)?",
          "qAr": "باستخدام معادلة جروبلر الفراغية (m=6)، ما درجة حرية منصة Stewart–Gough (N=14, J=18: 6P+6U+6S)؟",
          "options": [
            "3 DOF",
            "4 DOF",
            "6 DOF",
            "12 DOF"
          ],
          "correct": 2,
          "expEn": "DoF = 6(14 − 1 − 18) + (6×1 + 6×2 + 6×3) = −30 + 36 = 6 DOF.",
          "expAr": "DoF = 6(−5) + (6+12+18) = −30 + 36 = 6 درجات حرية."
        },
        {
          "q": "In Groover's 5 industrial robot joint types (L, O, R, T, V), which rotary joint has its axis of rotation PARALLEL to both the input and output link axes?",
          "qAr": "في تصنيف جروفر للمفاصل الخمسة (L, O, R, T, V)، أي مفصل دوراني يكون محور دورانه موازياً لمحوري رابط الدخل ورابط الخرج معاً؟",
          "options": [
            "Rotational joint (R)",
            "Twisting joint (T)",
            "Revolving joint (V)",
            "Orthogonal joint (O)"
          ],
          "correct": 1,
          "expEn": "Twisting (T) has its rotation axis parallel to both input and output links; R is perpendicular to both; V has input parallel and output perpendicular.",
          "expAr": "المفصل الالتوائي Twisting (T) محوره موازٍ لكلا الرابطين (بينما R عمودي عليهما، وV موازٍ للدخل وعمودي على الخرج)."
        },
        {
          "q": "What does a mobility calculation result of M = 0 indicate?",
          "qAr": "ماذا يعني الحصول على نتيجة M = 0 عند حساب درجات الحرية؟",
          "options": [
            "A redundant robot arm",
            "A 1-actuator slider-crank",
            "A locked rigid structure / truss (cannot move)",
            "A spherical 3-DOF joint"
          ],
          "correct": 2,
          "expEn": "M = 0 means zero independent motions exist — the links form a rigid locked structure (truss), such as a 3-bar triangle.",
          "expAr": "M = 0 تعني هيكلاً صلباً مغلقاً لا يتحرك (Truss / الجمالون) مثل المثلث الثلاثي."
        },
        {
          "q": "How many degrees of freedom (f_i) do Cylindrical (C), Universal (U), and Spherical (S) joints provide respectively?",
          "qAr": "كم درجة حرية يعطي كل من المفصل الأسطواني (C) والشامل (U) والكروي (S) على الترتيب؟",
          "options": [
            "1, 1, 2",
            "2, 2, 3",
            "1, 2, 3",
            "2, 3, 3"
          ],
          "correct": 1,
          "expEn": "Cylindrical C = 2 (1 rot + 1 slide), Universal U = 2 (2 orthogonal rots), Spherical S = 3 (3 rots).",
          "expAr": "الأسطواني C = 2، الشامل U = 2، الكروي S = 3."
        }
      ],
      "backup": true
    },
    {
      "id": "lec10",
      "kind": "extra",
      "badge": "Backup 2 · 📦 ITR Extra",
      "shortTitle": "Backup 2 (ITR): Extended Sensors",
      "shortTitleAr": "احتياطي 2 (ITR): الحساسات المتقدمة والـ IMU",
      "title": "Backup Module 2 (ITR — Dr. Emad): Extended Sensors (Capacitive, Proximity, LiDAR, IMU, GPS & Vision)",
      "titleAr": "وحدة احتياطية 2 (منهج ITR — غير مشروح عند د. طارق): الحساسات السعوية والقرب والليدار والـ IMU والكاميرات",
      "summary": "Complete Dr. Emad Sensors 1–3 syllabus (ITR Lecs 4–6 + Esraa Qashwa notes): Perception–Action loop, Signal Conditioning & Smart Sensors, Unbonded/Semiconductor strain gauges & Hooke's Law, Capacitive AC Push-Pull bridge, Pressure F=PA, 4 Proximity sensors, 4 Distance sensors (IR/Ultrasonic/Hybrid/LiDAR/2D-3D Scanners), Gyro/Accel/IMU, GPS/IPS & Monocular/Stereo Vision.",
      "summaryAr": "تغطية كاملة لثلاث محاضرات الحساسات في منهج ITR الجديد وملاحظات إسراء قشوة: تكييف الإشارة، الحساسات السعوية وقنطرة AC، حساس الضغط F=PA، مقارنة حساسات القرب الـ 4، حساسات المسافة (IR/Ultrasonic/LiDAR)، الجيروسكوب والتسارع والـ IMU، وGPS/IPS والكاميرات.",
      "tags": [
        "Signal Conditioning",
        "Smart Sensors",
        "Capacitive",
        "Inductive",
        "Eddy Current",
        "Reed Switch",
        "IR",
        "Ultrasonic",
        "LiDAR",
        "IMU",
        "Gyroscope",
        "Accelerometer",
        "GPS",
        "IPS",
        "Stereo Camera"
      ],
      "sources": [
        "new/ITR - Lecture 4.pdf",
        "new/ITR - Lecture 5.pdf",
        "new/Lect 6 Robot Sensors 3.pdf",
        "new/Robotics_lec_5 By Esraa Qashwa.pdf",
        "new/Sensors 1–3.ppsx",
        "new/Sheet 4"
      ],
      "blocks": [
        {
          "title": "1. Perception–Action Loop, Taxonomies, Signal Conditioning, Smart Sensors & Strain/Hooke's Law",
          "titleAr": "1. حلقة الإدراك والفعل، تصنيفات الحساسات، تكييف الإشارة، الحساسات الذكية وقانون هوك",
          "en": "Maps human perception (Eyes → Brain → Arm) to robots: <strong>Sense (Cameras/Sensors) → Plan (Computer) → Act (Robot Arm)</strong>. Note Dr. Emad's nuance: <strong>Transducer</strong> is the collective umbrella for BOTH <strong>Input Transducers (Sensors)</strong> and <strong>Output Transducers (Actuators)</strong> (e.g., Microphone → Amp → Loudspeaker).",
          "ar": "تربط بين الإدراك والفعل في الروبوت: <strong>حساسات (إدراك) → كمبيوتر (تخطيط) → ذراع (فعل)</strong>. و<strong>محوّل الطاقة (Transducer)</strong> مصطلح شامل يضم كلاً من الحساسات (دخل) والمشغلات (خرج).",
          "points": [
            {
              "head": "🧭 Sensor Taxonomies & Key Distinctions (`ITR Lec 4`)",
              "en": "• <strong>By Function &amp; Contact:</strong> <em>Static Sensors</em> (Force, Position, Velocity, Accel) vs. <em>Environmental</em> → <strong>Contact</strong> (Force, Temp, pH) vs. <strong>Non-Contact</strong> (Vision, Optical, Range, Chemical).<br>• <strong>Analog vs. Digital:</strong> Analog = continuous in time &amp; amplitude; Digital = binary High/Low sent <em>serial</em> (bit-by-bit) or <em>parallel</em>.<br>• <strong>Displacement vs. Position vs. Proximity:</strong> <em>Displacement</em> = amount moved; <em>Position</em> = location relative to reference; <em>Proximity</em> = binary ON/OFF within critical distance.<br>• <strong>4-Category Selection Map:</strong> Position (Pot, Encoder, LVDT) · <strong>Speed</strong> (Tacho-generator, Slotted optocoupler, Doppler) · Force (Strain gauge, <strong>Load cells</strong>) · <strong>Temperature</strong> (Thermocouple, RTD).",
              "ar": "• <strong>التلامسية مقابل غير التلامسية:</strong> تلامسية (القوة، الحرارة، pH) وغير تلامسية (الرؤية، البصري، المسافة، الكيميائي).<br>• <strong>الإزاحة مقابل الموضع مقابل القرب:</strong> الإزاحة تقيس مقدار الحركة، الموضع يحدد المكان بالنسبة لمرجع، والقرب يعطي ON/OFF داخل مسافة حرجة.<br>• <strong>أمثلة إضافية:</strong> السرعة (Tacho-generator, Doppler)، القوة (Load cells)، الحرارة (Thermocouple, RTD)."
            },
            {
              "head": "⚙️ Signal Conditioning (4 Steps) & Smart Sensors (`ITR Lec 4` Slide 16)",
              "en": "Chain: <code>Analog Sensor → Signal Conditioning Circuit → Digital Controller</code>.<br><strong>4 Core Operations:</strong> (1) <strong>Amplification</strong> (التكبير), (2) <strong>Filtering</strong> (الترشيح), (3) <strong>Range Changing</strong> (تغيير المدى), (4) <strong>ADC</strong> (التحويل الرقمي).<br><strong>Smart Sensor:</strong> A sensor packaged together with its signal conditioning circuitry in a single unit.",
              "ar": "<strong>تكييف الإشارة (Signal Conditioning):</strong> 4 خطوات بين الحساس التناظري والمتحكم الرقمي: (1) التكبير، (2) الترشيح من الضوضاء، (3) تعديل المدى، (4) التحويل التناظري-الرقمي ADC. و<strong>الحساس الذكي (Smart Sensor)</strong> يدمج دائرة تكييف الإشارة داخل نفس الجسم."
            },
            {
              "head": "📏 Potentiometer, Unbonded/Semiconductor Strain Gauges & Bridge Roles",
              "en": "• <strong>Potentiometer:</strong> <code>V<sub>o</sub> = (r/R)·V<sub>s</sub></code>; <strong>Disadvantages:</strong> slow dynamic performance, low resolution, sensitive to vibration &amp; noise.<br>• <strong>Strain Gauge Types:</strong> Metallic <strong>Bonded</strong> (cemented on paper/Bakelite/Teflon; strain analysis), Metallic <strong>Unbonded</strong> (stretched wire, 1 end fixed/1 movable; transducer-only for tiny ~<code>50 µm</code> motions, less robust), and <strong>Semiconductor</strong> (much higher temperature sensitivity).<br>• <strong>Bridge Progression:</strong> Quarter (temp-sensitive) → Half (cancels ambient temperature) → <strong>Full-Bridge</strong> (4 gauges: explicitly compensates <strong>half-bridge non-linearity</strong>). Typical specs: linearity error ~<code>1% FSD</code>, range <code>1–30 mm</code>.",
              "ar": "• <strong>عيوب الـ Potentiometer:</strong> بطء الأداء الديناميكي، دقة منخفضة، وحساسية للاهتزاز والضوضاء.<br>• <strong>مقاييس الانفعال الجديدة:</strong> <strong>Unbonded</strong> (سلك مشدود لحركات دقيقة ~<code>50 µm</code> داخل المحولات فقط، أقل متانة) و<strong>Semiconductor</strong> (حساسية عالية جداً للحرارة).<br>• <strong>Full-Bridge:</strong> تُستخدم خصيصاً لتعويض <strong>اللاخطية (Non-linearity)</strong> في قنطرة النصف."
            }
          ],
          "formulas": [
            {
              "label": "Strain Gauge & Hooke's Law Worked Examples (ITR Lec 4–5 & Esraa p.1)",
              "html": "ΔR / R = G · ε &nbsp;&nbsp;|&nbsp;&nbsp; σ = E · ε<br><small>Ex 1: R=100Ω, G=2.0, ε=0.001 ⇒ ΔR = <strong>0.2 Ω</strong><br>Ex 2 (Steel Beam): R<sub>0</sub>=120Ω, R<sub>f</sub>=120.12Ω, G=2.1, E=210 GPa ⇒ ε = 4.76×10<sup>−4</sup> ⇒ σ ≈ <strong>100 MPa</strong><br>Ex 3 (Robotic Arm): ε = 500 µε, E = 210 GPa ⇒ σ = <strong>105 MPa</strong></small>",
              "ar": "قانون مقياس الانفعال + قانون هوك للإجهاد (<code>σ = E · ε</code>) مع الـ 3 أمثلة المحلولة في المحاضرة 4 و5."
            }
          ]
        },
        {
          "title": "2. Capacitive Displacement Sensors, AC Push–Pull Linearization & Pressure Force Sensors (`ITR Lec 5`)",
          "titleAr": "2. الحساسات السعوية (Capacitive) وقنطرة AC الخطية، وحساس الضغط كحساس قوة",
          "en": "Capacitive sensors (contact/non-contact analog) measure linear displacement, velocity, or force via capacitance changes between two plates separated by a dielectric.",
          "ar": "الحساسات السعوية تقيس الإزاحة أو القوة عن طريق تغير السعة الكهربية بين لوحين بينهما عازل.",
          "formulas": [
            {
              "label": "Capacitive Sensor Equations & Gripper Pressure-to-Force (ITR Lec 5)",
              "html": "C = <span class=\"frac\"><span class=\"num\">ε<sub>0</sub> ε<sub>r</sub> A</span><span class=\"den\">d</span></span> &nbsp;&nbsp;|&nbsp;&nbsp; Plate Separation (Non-Linear): <span class=\"frac\"><span class=\"num\">ΔC</span><span class=\"den\">C</span></span> = <span class=\"frac\"><span class=\"num\">x / d</span><span class=\"den\">1 + (x / d)</span></span> &nbsp;&nbsp;|&nbsp;&nbsp; F = P × A",
              "ar": "تغيير المساحة <code>A</code> يعطي علاقة <strong>خطية</strong>، بينما تغيير المسافة <code>d</code> يعطي علاقة <strong>غير خطية</strong> نُصلحها بقنطرة <strong>Push-Pull AC Bridge</strong>! وحساس الضغط يحسب القوة: <code>F = P × A</code>."
            }
          ],
          "points": [
            {
              "head": "⚡ 3 Capacitive Modes, Push–Pull AC Bridge & Voltage Safety Rule (`Esraa` pp. 3–5)",
              "en": "1) <strong>Variable Overlapping Area (A):</strong> Linear (<code>C ∝ A</code>), easy calibration.<br>2) <strong>Moving Dielectric (ε<sub>r</sub>):</strong> Sliding dielectric alters effective permittivity.<br>3) <strong>Plate Separation (d):</strong> <strong>NON-LINEAR!</strong> Linearized using a <strong>Push–Pull Displacement Sensor</strong> (<code>C<sub>1</sub>, C<sub>2</sub></code> in 2 arms of an <strong>AC Bridge</strong> → <code>V<sub>out</sub> = 0</code> at center, linearly proportional to <code>x</code> under displacement).<br>• <strong>Specs &amp; Safety:</strong> Range = few mm to hundreds of mm; non-linearity &amp; hysteresis = <strong><code>±0.01%</code></strong>; <strong>Safety Rule:</strong> If applied <code>V<sub>s</sub> &gt; V<sub>capacitor</sub></code>, the capacitor is damaged/explodes! Flexible PDMS/PVDF capacitive E-skin is used for robot hands &amp; biosignals.",
              "ar": "• <strong>أنواع السعوية الـ 3:</strong> تغيير المساحة (خطي)، تحريك العازل، وتغيير المسافة <code>d</code> (غير خطي ويُعالج بـ <strong>Push-Pull AC Bridge</strong>).<br>• <strong>الدقة والأمان:</strong> اللاخطية والهسترة <code>±0.01%</code> فقط، ويجب أن يكون <code>V<sub>s</sub> = V<sub>capacitor</sub></code> وإلا ينفجر المكثف (ملاحظة إسراء ص4)."
            },
            {
              "head": "🤏 Pressure Sensor as Gripper Force Sensor (`ITR Lec 5` Slides 15–18)",
              "en": "When contact area <code>A</code> is known, pressure <code>P</code> directly gives gripping force <code>F = P × A</code> (prevents robotic grippers from crushing fragile objects).<br><strong>Worked Example:</strong> <code>P = 50 kPa = 50,000 Pa</code>, <code>A = 10 cm² = 0.001 m²</code> ⇒ <strong><code>F = 50 N</code></strong>.",
              "ar": "في قابض الروبوت (Gripper)، معرفة مساحة التلامس تحول الضغط إلى قوة <code>F = P × A</code> لمنع تهشيم الأجسام الهشة. مثال: <code>50 kPa × 10 cm² = 50 N</code>."
            }
          ]
        },
        {
          "title": "3. Four Non-Contact Proximity Sensors Comparison (`ITR Lec 5` Slides 19–27 & Esraa pp. 6–8)",
          "titleAr": "3. مقارنة شاملة بين حساسات القرب غير التلامسية الـ 4 (سؤال امتحان مضمون!)",
          "en": "Existing <code>lec5</code> covered Photoelectric proximity only. Dr. Emad's <code>ITR Lec 5</code> adds 4 industrial non-contact proximity families plus NO/NC logic (<strong>NO:</strong> <code>0</code> idle → <code>1</code> detected; <strong>NC:</strong> <code>1</code> idle → <code>0</code> detected).",
          "ar": "مقارنة ذهبية بين الأنواع الأربعة لحساسات القرب غير التلامسية في منهج د. عماد (مع منطق <strong>NO</strong>: 0 عادي و1 عند الاكتشاف، و<strong>NC</strong>: 1 عادي و0 عند الاكتشاف).",
          "table": {
            "headers": [
              "Proximity Sensor",
              "Operating Principle · مبدأ العمل",
              "Targets Detected · الأجسام المكتشفة",
              "Key Specs / Applications"
            ],
            "rows": [
              [
                "<strong>Capacitive Proximity</strong><br>(سعوي)",
                "Single capacitor probe; target acts as 2nd plate or alters dielectric &amp; electric flux.",
                "<strong>BOTH Metals AND Non-metals</strong> (liquids, plastic, glass, milk cartons).",
                "Non-contact digital; sees through non-metallic containers."
              ],
              [
                "<strong>Eddy Current</strong><br>(تيارات دوامية)",
                "AC coil induces eddy currents in conductive target → opposing field changes <strong>coil impedance</strong>.",
                "<strong>Non-magnetic Conductive materials</strong> (e.g., <strong>Copper, Silver</strong> — Esraa p.6).",
                "Inexpensive, small, high reliability &amp; high sensitivity to tiny displacements."
              ],
              [
                "<strong>Inductive Proximity</strong><br>(حثي)",
                "Coil on core; nearby metal changes inductance → <code>Oscillator → Schmitt Trigger → Output</code>.",
                "<strong>Metals ONLY</strong> — best with <strong>ferrous metals (الحديدية)</strong>.",
                "Industrial CNC, assembly lines, material handling."
              ],
              [
                "<strong>Reed Switch</strong><br>(المفتاح القصبي)",
                "Two flat <strong>ferromagnetic reeds</strong> sealed in inert gas glass capsule pulled together by a <strong>magnetic field</strong>.",
                "<strong>Magnetic field / permanent magnet</strong> attached to moving part.",
                "Rated <code>1A – 230V AC/DC</code> (NO or 3-pin NO/NC); fuel-tank level, forklift piston, <strong>elevator door interlock</strong>."
              ]
            ]
          }
        },
        {
          "title": "4. Distance / Range Sensors: IR, Ultrasonic, Hybrid, LiDAR & 2D/3D Laser Scanners (`Lect 6`)",
          "titleAr": "4. حساسات المسافة والمدى: IR، الألتراسونيك، الحساس الهجين، الليدار وماسحات الليزر 2D/3D",
          "en": "Complete comparison and worked ToF calculations from <code>Lect 6 Robot Sensors 3.pdf</code>.",
          "ar": "مقارنة شاملة وقوانين ومسائل زمن الرحلة (Time-of-Flight) من المحاضرة السادسة.",
          "table": {
            "headers": [
              "Range Sensor",
              "Principle &amp; Formula",
              "Range &amp; Beam",
              "Pros / Cons &amp; Robotics Role"
            ],
            "rows": [
              [
                "<strong>Infrared (IR)</strong>",
                "Reflected IR LED light intensity (closer = stronger).",
                "<strong>10 cm – 1 m</strong><br>Wide cone",
                "<strong>Immune to softness</strong>; <strong>sensitive to color &amp; transparency</strong>. Black/white <strong>Line Following</strong>."
              ],
              [
                "<strong>Ultrasonic</strong>",
                "Sound echo ToF:<br><code>D = 0.5 × T × 343</code>",
                "<strong>5 cm – 3 m</strong><br>Wide cone",
                "<strong>Immune to color &amp; transparency</strong>; <strong>sensitive to soft surfaces</strong>; slower. Obstacle avoidance."
              ],
              [
                "<strong>Hybrid Range</strong><br>(Modern Robotics 45-2008)",
                "Ultrasonic (5–255 cm) + Optical (1–7 cm).",
                "<strong>1 cm – 255 cm</strong>",
                "Solves ultrasonic blind zone (&lt;5 cm)!"
              ],
              [
                "<strong>LiDAR</strong>",
                "Laser pulse ToF:<br><code>D = (C × T) / 2</code><br><code>C = 0.3 m/ns</code>",
                "<strong>Few m to &gt;200 m</strong><br><strong>Single point</strong> (no cone)",
                "Very fast, long range, <strong>expensive</strong>, struggles at very close range."
              ],
              [
                "<strong>2D / 3D Laser Scanners</strong>",
                "Sweeping laser (2D SICK) or laser line + 2 cameras → <strong>Point Cloud</strong> (3D).",
                "3D: up to <strong>750,000 pts/s</strong>, <code>±0.0005\"</code>",
                "2D: <strong>SLAM</strong>, AGVs, mapping. 3D: non-contact free-form geometry."
              ]
            ]
          },
          "formulas": [
            {
              "label": "Worked Range Examples (`Lect 6` Slides 8 & 15)",
              "html": "Ultrasonic (T = 0.025 s): D = 0.5 × 0.025 × 343 = <strong>4.2875 m</strong><br>LiDAR (T = 8 ns, c = 0.3 m/ns): D<sub>round-trip</sub> = 8 × 0.3 = 2.4 m ⇒ D<sub>one-way</sub> = <strong>1.2 m</strong>",
              "ar": "مثال الألتراسونيك (0.025 ثانية → <strong>4.2875 متر</strong>) ومثال الليدار (8 نانوثانية × 0.3 / 2 → <strong>1.2 متر</strong>)."
            }
          ]
        },
        {
          "title": "5. Inertial (Gyroscope, Accelerometer, IMU), Localization (GPS vs. IPS), Vision & Collision (`Lect 6`)",
          "titleAr": "5. الحساسات القصورية (الجيروسكوب والتسارع والـ IMU)، تحديد الموقع (GPS/IPS)، الرؤية والتصادم",
          "en": "Internal motion tracking, outdoor/indoor localization, computer vision cameras, and bumper collision switches.",
          "ar": "حساسات الحركة الداخلية وتحديد الموقع الخارجي والداخلي وكاميرات الرؤية وحساس التصادم.",
          "points": [
            {
              "head": "🧭 Gyroscope, Accelerometer & 6-DoF / 9-DoF IMU (Slides 19–27)",
              "en": "• <strong>Gyroscope:</strong> Conservation of angular momentum (spinning rotor or MEMS); outputs <strong>angular velocity</strong> around 3 axes (<code>°/s</code> or <code>rad/s</code>) — does NOT measure position directly.<br>• <strong>Accelerometer:</strong> Behaves as a <strong>damped mass on a spring</strong> (MEMS capacitive plates); measures linear acceleration in rest frame <strong>INCLUDING gravity</strong> → <strong>must subtract gravity</strong> to get true inertial motion! Also measures tilt/free-fall/vibration.<br>• <strong>IMU:</strong> Combines Accel + Gyro. <strong>6-DoF IMU</strong> (e.g. <code>MPU-6050</code>) = 3-axis Gyro + 3-axis Accel; <strong>9-DoF IMU</strong> adds <strong>3-axis Magnetometer</strong> for absolute heading. <strong>Key Limitation:</strong> Path integration suffers from <strong>accumulating drift</strong> over time!",
              "ar": "• <strong>الجيروسكوب:</strong> حفظ كمية الحركة الزاوية؛ يقيس <strong>السرعة الزاوية</strong> (<code>°/s</code> أو <code>rad/s</code>) وليس الموضع.<br>• <strong>مقياس التسارع (Accelerometer):</strong> كتلة معلقة على زنبرك؛ يقيس التسارع <strong>شاملاً الجاذبية</strong> لذا يجب طرح الجاذبية لحساب التسارع الحقيقي.<br>• <strong>وحدة IMU:</strong> نوع <code>6-DoF</code> (مثل MPU-6050 = جيرو + تسارع) ونوع <code>9-DoF</code> يضيف <strong>Magnetometer</strong> للاتجاه المطلق. <strong>عيبه:</strong> التكامل يراكم الخطأ مع الزمن (Drift)."
            },
            {
              "head": "🛰️ GPS vs. IPS (Indoor Positioning System) — Slides 28–29",
              "en": "• <strong>GPS:</strong> <strong>24+ satellites</strong>, 12-hour orbit, <strong>20,190 km</strong> altitude, 6 orbital planes (4+/orbit, 60° spacing). Needs signals from <strong>≥ 4 satellites</strong> (position + time). Low accuracy (<strong><code>3–15 m</code></strong>) but <strong>ABSOLUTE (no drift)</strong>. Works <strong>outdoors only</strong>!<br>• <strong>IPS (Indoor):</strong> Uses proximity/visual landmarks, <strong>RF beacons</strong>, and <strong>Wi-Fi Access Points (AP1, AP2, AP3)</strong> trilateration.",
              "ar": "• <strong>GPS:</strong> أكثر من 24 قمراً، ارتفاع <code>20,190 km</code>، يحتاج <strong>4 أقمار على الأقل</strong>؛ دقته متواضعة (<code>3–15 m</code>) لكنه <strong>مطلق بلا Drift</strong> ويعمل <strong>خارج المباني فقط</strong>.<br>• <strong>IPS (داخلي):</strong> يعتمد على الحساسات البصرية أو إشارات RF أو نقاط <strong>Wi-Fi (AP1, AP2, AP3)</strong>."
            },
            {
              "head": "📷 Monocular vs. Stereo Cameras & Collision Limit Switch (Slides 30–33)",
              "en": "• <strong>Monocular Camera:</strong> CCD/CMOS; used for 3D modeling, motion capture, <strong>teleoperation</strong>, navigation. <strong>3 Problems:</strong> Aperture blur, lens distortion, projective geometry ambiguity (depth lost).<br>• <strong>Stereo Camera:</strong> <strong>2 cameras</strong> at known offset recover <strong>depth map</strong>; core challenge = <strong>Correspondence Search Problem</strong> (matching identical points across left/right images).<br>• <strong>Collision / Touch Sensor:</strong> Simple ON/OFF bumper using a Limit Switch (e.g., <code>YL-99</code>).",
              "ar": "• <strong>الكاميرا الأحادية (Monocular):</strong> CCD/CMOS؛ مشاكلها الـ 3: التشويش، تشوه العدسة، وفقدان العمق.<br>• <strong>الكاميرا المجسمة (Stereo):</strong> كاميرتان لحساب خريطة العمق (Depth Map)، ومشكلتها الأساسية هي <strong>مشكلة التطابق (Correspondence Search)</strong>.<br>• <strong>حساس التصادم:</strong> مفتاح حد (Limit Switch مثل YL-99) يعطي ON/OFF."
            }
          ],
          "callout": {
            "type": "warn",
            "title": "⚠️ 4 Slide Typos Caught in `Lect 6` & Esraa's Notes (Don't Memorize Wrong!)",
            "en": "1) <code>Lect 6</code> Slide 29 prints <em>\"Works only indoors\"</em> under GPS → typo for <strong>outdoors only</strong>!<br>2) Slide 12 says LiDAR uses <em>\"speed of time\"</em> → typo for <strong>speed of light</strong> (<code>C = 0.3 m/ns</code>).<br>3) Slide 30 prints <em>\"Teleportation\"</em> → typo for <strong>teleoperation</strong>.<br>4) Esraa p. 2 writes <em>\"Permiability\"</em> → correct term for capacitors is <strong>Permittivity (ε)</strong>.",
            "ar": "<strong>انتبه لـ 4 أخطاء طباعية في السلايدات:</strong> GPS يعمل <strong>خارج المباني (Outdoors)</strong> وليس indoors، والليدار يعتمد على <strong>سرعة الضوء</strong> وليس speed of time، و<code>teleoperation</code> وليس teleportation، وثابت المكثف هو <strong>السماحية Permittivity (ε)</strong>."
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "47:40",
          "title": "⭐ Chapter 9 Part 1 Robotics (47:40) — Unimate Community · جامعة المنوفية",
          "url": "https://www.youtube.com/watch?v=n2zyzzD_ZQs&list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP",
          "note": "شرح عربي ممتاز لأساسيات الحساسات والإنكودرز والـ LVDT."
        },
        {
          "lang": "AR",
          "title": "شرح حساس المسافة Ultrasonic HC-SR04 وحساب المسافة — Tech FURY",
          "url": "https://www.youtube.com/watch?v=iJSv9AX1Zyg",
          "note": "شرح عربي لقانون زمن الرحلة وحساب المسافة بالألتراسونيك."
        },
        {
          "lang": "EN",
          "title": "Strain Gauges with Half- & Full-Wheatstone Bridge — engrSMART",
          "url": "https://www.youtube.com/watch?v=ViRI8ThFvmw",
          "note": "Explains quarter, half, and full bridge linearity and thermal compensation."
        }
      ],
      "quiz": [
        {
          "q": "What are the 4 main operations of a Signal Conditioning circuit between an analog sensor and a digital controller?",
          "qAr": "ما العمليات الأربع الأساسية في دائرة تكييف الإشارة (Signal Conditioning) بين الحساس التناظري والمتحكم الرقمي؟",
          "options": [
            "PWM, SPI, I2C, UART",
            "Amplification, Filtering, Range Changing, and ADC",
            "Rectification, Soldering, Debouncing, and Inversion",
            "Compression, Rotation, Translation, and Scaling"
          ],
          "correct": 1,
          "expEn": "ITR Lec 4 Slide 16: Signal Conditioning performs Amplification, Filtering, Range Changing, and Analog-to-Digital Conversion (ADC). A Smart Sensor packages this with the sensor.",
          "expAr": "العمليات الأربع هي: التكبير (Amplification)، الترشيح (Filtering)، تغيير المدى (Range Changing)، والتحويل الرقمي (ADC)."
        },
        {
          "q": "How is the non-linearity of a plate-separation capacitive displacement sensor (ΔC/C = (x/d)/(1+x/d)) overcome?",
          "qAr": "كيف يتم التغلب على عدم الخطية في الحساس السعوي المتغير المسافة (d)؟",
          "options": [
            "By increasing supply voltage above V_capacitor",
            "By using a Push–Pull Displacement Sensor (C1, C2) in two arms of an AC Bridge",
            "By adding a Reed Switch in parallel",
            "By replacing the dielectric with iron"
          ],
          "correct": 1,
          "expEn": "A Push–Pull configuration places C1 and C2 in two arms of an AC bridge so V_out is linearly proportional to displacement x.",
          "expAr": "بوضع مكثفين (Push–Pull) في ذراعي قنطرة تيار متردد (AC Bridge) فتصبح الفولتية الخارجة خطية تماماً مع الإزاحة x."
        },
        {
          "q": "Which non-contact proximity sensor detects non-magnetic conductive targets like Copper and Silver by sensing changes in coil impedance?",
          "qAr": "أي حساس قرب غير تلامسي يكتشف المعادن الموصلة غير المغناطيسية مثل النحاس والفضة عبر تغير ممانعة الملف؟",
          "options": [
            "Reed Switch",
            "Capacitive Proximity Sensor",
            "Eddy Current Proximity Sensor",
            "Ultrasonic Sensor"
          ],
          "correct": 2,
          "expEn": "Eddy Current sensors induce eddy currents in conductive non-magnetic targets (Copper, Silver), altering coil impedance. Capacitive detects metals & non-metals; Inductive is best for ferrous metals.",
          "expAr": "حساس التيارات الدوامية (Eddy Current) يكتشف الموصلات غير المغناطيسية كالنحاس والفضة بتغير ممانعة الملف."
        },
        {
          "q": "Which statement accurately contrasts Infrared (IR) and Ultrasonic range sensors?",
          "qAr": "أي عبارة تقارن بدقة بين حساس الأشعة تحت الحمراء (IR) والألتراسونيك (Ultrasonic)؟",
          "options": [
            "IR is unaffected by color; Ultrasonic is unaffected by surface softness",
            "IR is unaffected by material softness but sensitive to color/transparency; Ultrasonic is unaffected by color/transparency but sensitive to softness",
            "Both have a 200 m range",
            "Ultrasonic is much faster than LiDAR"
          ],
          "correct": 1,
          "expEn": "Exact Lect 6 contrast: IR (10 cm–1 m) = softness-immune, color/transparency-sensitive; Ultrasonic (5 cm–3 m) = color/transparency-immune, softness-sensitive.",
          "expAr": "الـ IR لا يتأثر بنعومة السطح لكنه يتأثر باللون والشفافية؛ بينما الألتراسونيك لا يتأثر باللون والشفافية لكنه يتأثر بالأسطح اللينة الممتصة للصوت."
        },
        {
          "q": "A LiDAR pulse takes T = 8 ns for a round trip to a target and back (c = 0.3 m/ns). What is the one-way distance to the target?",
          "qAr": "نبضة ليدار تستغرق 8 نانوثانية ذهاباً وإياباً (سرعة الضوء 0.3 m/ns). ما المسافة الفعلية للهدف؟",
          "options": [
            "0.6 m",
            "1.2 m",
            "2.4 m",
            "4.8 m"
          ],
          "correct": 1,
          "expEn": "D = (C × T) / 2 = (0.3 × 8) / 2 = 2.4 / 2 = 1.2 m (Lect 6 Slide 15).",
          "expAr": "المسافة = (0.3 × 8) / 2 = 1.2 متر (لا تنسَ القسمة على 2 لأن الزمن ذهاب وإياب)."
        },
        {
          "q": "What extra sensor turns a 6-DoF IMU (like MPU-6050) into a 9-DoF IMU, and what force must be subtracted from an accelerometer to isolate pure motion?",
          "qAr": "ما الحساس الإضافي الذي يحوّل وحدة 6-DoF IMU إلى 9-DoF IMU، وما القوة التي يجب طرحها من قراءة مقياس التسارع؟",
          "options": [
            "Barometer; centrifugal force",
            "3-axis Magnetometer; gravity",
            "Ultrasonic sensor; friction",
            "Reed switch; magnetic drag"
          ],
          "correct": 1,
          "expEn": "9-DoF IMU = 3-axis Gyro + 3-axis Accel + 3-axis Magnetometer (absolute heading). Accelerometers sense all forces including gravity, so gravity must be subtracted.",
          "expAr": "يُضاف مقياس المغناطيسية ثلاثي المحاور (Magnetometer) للاتجاه المطلق، ويجب طرح الجاذبية الأرضية من مقياس التسارع."
        }
      ],
      "backup": true
    },
    {
      "id": "lec11",
      "kind": "extra",
      "badge": "Backup 3 · 📦 ITR Extra",
      "shortTitle": "Backup 3 (ITR): Actuators & Servo Theory",
      "shortTitleAr": "احتياطي 3 (ITR): المشغلات ونظري السيرفو",
      "title": "Backup Module 3 (ITR — Dr. Emad): Hydraulic/Pneumatic Actuators, Arduino L298N & DC Servo Theory",
      "titleAr": "وحدة احتياطية 3 (منهج ITR — احتياطي): المشغلات الهيدروليكية والهوائية ونظري DC والسيرفو",
      "summary": "Complete coverage of `lect 7 Actautors.pdf`, `lect 8 DC and Servo Motors.pdf`, and `Motor_Connections.pdf`: Hydraulic vs. Electric vs. Pneumatic comparison table, F=pA, Single/Double-acting cylinders, H-Bridge 4 states, Inductive kickback V_C=V_DD+V_RM vs. freewheeling diode +0.7V, D880 BJT driver, Arduino L298N & <Servo.h>, DC Servo internal loop & 9 Pros / 6 Cons.",
      "summaryAr": "تغطية شاملة لمحاضرة 7 (المشغلات) ومحاضرة 8 (مواتير DC والسيرفو) وملف Motor_Connections: مقارنة الهيدروليكي والهوائي والكهربي، قانون F=pA، حالات H-Bridge الأربع، فيزياء الارتداد الحثي ودايود الحماية (+0.7V)، أكواد الأردوينو والراسبيري، ومميزات وعيوب السيرفو.",
      "tags": [
        "Actuators",
        "Hydraulic",
        "Pneumatic",
        "Electric",
        "H-Bridge",
        "Flyback Diode",
        "Freewheeling",
        "D880",
        "L298N",
        "Arduino",
        "Servo",
        "X-ARM"
      ],
      "sources": [
        "new/lect 7 Actautors.pdf",
        "new/lect 8 DC and Servo Motors.pdf",
        "new/Motor_Connections.pdf (+ 7 PNG circuits)"
      ],
      "blocks": [
        {
          "title": "1. Actuation Systems: Hydraulic vs. Electric vs. Pneumatic (`lect 7 Actautors.pdf`)",
          "titleAr": "1. أنظمة المشغلات: مقارنة الهيدروليكي والكهربي والهوائي (جدول Niku الشهير)",
          "en": "In the <strong>Sense–Plan–Act</strong> loop, <strong>Actuators</strong> convert control signals &amp; energy into physical motion. Selection criteria: <em>Force, Torque, Speed, Accuracy, Precision, Power, Power-to-Weight ratio, Stiffness vs. Compliance</em>. Hydraulic cylinders obey Pascal's law <code>F = p × A</code>; pneumatic actuators use solenoid valves with either <strong>Single-Acting Cylinders</strong> (1 air port + internal return spring) or <strong>Double-Acting Cylinders</strong> (2 air ports, powered in both extend &amp; retract directions).",
          "ar": "<strong>المشغلات (Actuators)</strong> تحوّل إشارات التحكم والطاقة إلى حركة فعلية. الأسطوانات الهيدروليكية تخضع لقانون <code>F = p × A</code>، أما الهوائية فتعمل بصمامات Solenoid بنوعين: <strong>أحادية الفعل (Single-Acting)</strong> (مدخل هواء + زنبرك إرجاع) و<strong>ثنائية الفعل (Double-Acting)</strong> (مدخلا هواء للدفع والسحب).",
          "formulas": [
            {
              "label": "Hydraulic Actuator Force Formula (`lect 7`)",
              "html": "F = p × A &nbsp;&nbsp;<small>(Force [N] = Fluid Pressure [Pa] × Piston Area [m²])</small>",
              "ar": "قوة المشغل الهيدروليكي تساوي الضغط الهيدروليكي مضروباً في مساحة المكبس."
            }
          ],
          "table": {
            "headers": [
              "Feature · الخاصية",
              "Hydraulic · هيدروليكي (زيت)",
              "Electric · كهربي (مواتير)",
              "Pneumatic · هوائي (هواء مضغوط)"
            ],
            "rows": [
              [
                "<strong>Power-to-Weight Ratio</strong>",
                "<strong>Very High</strong> (huge payloads)",
                "Medium (improves at higher voltage)",
                "<strong>Low</strong> (lightweight, lower force)"
              ],
              [
                "<strong>Stiffness / Precision</strong>",
                "High stiffness, good accuracy",
                "<strong>Highest precision &amp; repeatability</strong>",
                "<strong>Low stiffness (compliant)</strong> — air is compressible!"
              ],
              [
                "<strong>Reduction Gears Needed?</strong>",
                "<strong>No</strong> (direct high force/torque)",
                "<strong>Yes</strong> (high RPM, low raw torque)",
                "No (usually binary end-stop motion)"
              ],
              [
                "<strong>Speed</strong>",
                "Moderate",
                "Fast &amp; finely controllable",
                "<strong>Very Fast</strong> (snappy ON/OFF)"
              ],
              [
                "<strong>Cleanliness / Maintenance</strong>",
                "<strong>Messy</strong> (oil leaks, pumps, hoses, servo valves)",
                "<strong>Clean</strong>, quiet, easy control",
                "Clean (exhausts air), noisy, cheap if shop air exists"
              ],
              [
                "<strong>Best Robotics Use</strong>",
                "Heavy-duty industrial, construction, heavy legs",
                "Most industrial arms, cobots, CNC, mobile robots",
                "Fast pick-and-place grippers, binary ON/OFF stops"
              ]
            ]
          }
        },
        {
          "title": "2. 4-Switch H-Bridge States & Arduino UNO + L298N Control (`lect 8`)",
          "titleAr": "2. الحالات الأربع لقنطرة H-Bridge والتحكم بالـ L298N عبر الأردوينو",
          "en": "Beyond RPi L298N lab code (<code>sec8</code>), <code>lect 8</code> covers the complete 4-switch H-bridge state table (including <strong>Dynamic Braking</strong> when both bottom switches short the motor terminals!), a PNP/NPN BJT H-bridge (<code>12V, 1kΩ</code>), L298N ratings (<code>Max 36V</code>), and <strong>Arduino UNO + L298N</strong> speed/direction sketches.",
          "ar": "يشرح الملف جدول الحالات الأربع لـ H-Bridge بما فيها <strong>الفرملة الديناميكية (Dynamic Brake)</strong>، مع توصيل وأكواد <strong>Arduino UNO + L298N</strong> للتحكم في الاتجاه والسرعة عبر مقاومة متغيرة.",
          "table": {
            "headers": [
              "S1 (Top-L)",
              "S2 (Bot-L)",
              "S3 (Top-R)",
              "S4 (Bot-R)",
              "Motor State · حالة الموتور"
            ],
            "rows": [
              [
                "OFF",
                "OFF",
                "OFF",
                "OFF",
                "<strong>Coast (Free-wheel)</strong> · دوران حر حتى التوقف"
              ],
              [
                "<strong>ON</strong>",
                "OFF",
                "OFF",
                "<strong>ON</strong>",
                "<strong>Forward (CW)</strong> · دوران أمامي"
              ],
              [
                "OFF",
                "<strong>ON</strong>",
                "<strong>ON</strong>",
                "OFF",
                "<strong>Reverse (CCW)</strong> · دوران عكسي"
              ],
              [
                "OFF",
                "<strong>ON</strong>",
                "OFF",
                "<strong>ON</strong>",
                "<strong>Dynamic Brake</strong> · فرملة ديناميكية سريعة (قصر الأطراف)"
              ],
              [
                "<strong>ON</strong>",
                "<strong>ON</strong>",
                "—",
                "—",
                "<strong>⛔ SHORT CIRCUIT (Shoot-Through!)</strong> · قفلة تحرق الدائرة!"
              ]
            ]
          },
          "code": {
            "title": "Arduino UNO + L298N Speed (Potentiometer A0 -> PWM Pin 10) & Direction (Pins 8, 9)",
            "text": "// lect 8: Arduino UNO + L298N (Note: Fritzing graphic on p.7 mislabels pin numbers; code uses 8, 9, ENA=10)\nint in1 = 8, in2 = 9, enA = 10, potPin = A0;\n\nvoid setup() {\n  pinMode(in1, OUTPUT); pinMode(in2, OUTPUT); pinMode(enA, OUTPUT);\n}\nvoid loop() {\n  int potVal = analogRead(potPin);            // 0 .. 1023\n  int pwmVal = map(potVal, 0, 1023, 0, 255);  // Scale to 8-bit PWM\n  digitalWrite(in1, HIGH); digitalWrite(in2, LOW); // Forward\n  analogWrite(enA, pwmVal);\n}"
          }
        },
        {
          "title": "3. Inductive Kickback Physics, Freewheeling Diode & Protected BJT Drivers (`Motor_Connections.pdf`)",
          "titleAr": "3. فيزياء الارتداد الحثي (Back-EMF)، دايود الحماية (Freewheeling) ودوائر الترانزستور D880",
          "en": "Directly from <code>Motor_Connections.pdf</code> (11 slides + 7 PNGs): When an NPN BJT turns OFF a spinning inductive DC motor, collapsing magnetic flux generates a huge reverse-polarity EMF <code>V<sub>RM</sub></code> across the coil.",
          "ar": "عند فصل الترانزستور فجأة عن موتور DC، ينهار المجال المغناطيسي مولداً جهداً عكسياً ضخماً <code>V<sub>RM</sub></code> يحرق الترانزستور إذا لم نضع دايود حماية متصلاً عكسياً على التوازي مع الموتور!",
          "formulas": [
            {
              "label": "Collector Voltage With vs. Without Freewheeling Diode (`Motor_Connections.pdf`)",
              "html": "WITHOUT Diode: V<sub>C</sub> = V<sub>DD</sub> + V<sub>RM</sub> &nbsp;⇒&nbsp; <strong>Exceeds V<sub>CEO</sub> → NPN Breakdown!</strong><br>WITH Freewheeling Diode (1N4004): V<sub>C</sub> = V<sub>DD</sub> + 0.7 V &nbsp;⇒&nbsp; <strong>Safely Clamped!</strong>",
              "ar": "<strong>بدون دايود:</strong> جهد المجمع يرتفع إلى <code>V<sub>DD</sub> + V<sub>RM</sub></code> فيحترق الترانزستور. <strong>بوجود الدايود:</strong> يُقيد الجهد بأمان عند <code>V<sub>DD</sub> + 0.7V</code> فقط."
            }
          ],
          "points": [
            {
              "head": "🔧 Concrete Circuits in `Motor_Connections.pdf`",
              "en": "• <strong>Low-Power GPIO to High-Power Load:</strong> A <code>3.3V</code> RPi GPIO drives a <code>12V / up to 20A</code> collector-side load safely through a power NPN BJT.<br>• <strong>Single-Direction Driver:</strong> <code>D880</code> power NPN transistor, <code>1N4004</code> freewheeling diode (cathode to <code>+12V</code>, anode to Collector), <code>R<sub>1</sub> = 1 kΩ</code> base resistor, <code>V<sub>CC</sub> = 12V</code>.<br>• <strong>Protected H-Bridge:</strong> Uses 4 transistors PLUS <strong>4 freewheeling diodes (<code>D1–D4</code>)</strong> across every transistor to return inductive current safely to the rails.",
              "ar": "• <strong>دائرة الاتجاه الواحد العملية:</strong> ترانزستور <code>D880</code> + دايود <code>1N4004</code> (طرف الكاثود مع <code>+12V</code>) + مقاومة قاعدة <code>1kΩ</code> لقيادة حمل <code>12V</code> من إشارة <code>3.3V</code>.<br>• <strong>قنطرة H-Bridge المحمية:</strong> تتطلب <strong>4 دايودات حماية (<code>D1–D4</code>)</strong>."
            }
          ],
          "callout": {
            "type": "warn",
            "title": "⚠️ Slide Erratum (`Motor_Connections.pdf` p. 1)",
            "en": "Page 1's title reads <em>\"Emitter Load\"</em>, but the actual schematic connects the load between <code>+V<sub>DD</sub></code> and the <strong>Collector</strong> (a <strong>Collector Load / low-side switch</strong>)!",
            "ar": "<strong>تنبيه خطأ عنوان:</strong> صفحة 1 كُتب عنوانها \"Emitter Load\" بالخطأ، بينما الرسم الفعلي يضع الحمل على <strong>المجمع (Collector Load)</strong>."
          }
        },
        {
          "title": "4. AC vs. DC Servo Motors, Internal Closed-Loop, Wire Colors & 9 Pros / 6 Cons (`lect 8`)",
          "titleAr": "4. محركات السيرفو AC/DC، المخطط الداخلي، ألوان الأسلاك، و9 مميزات و6 عيوب",
          "en": "<code>lect 8</code> expands beyond SG90 lab wiring into complete DC Servo internal architecture, both wire color standards, all 9 advantages &amp; 6 disadvantages, RPi <code>100 Hz</code> formula, Arduino <code>&lt;Servo.h&gt;</code>, and the 5-axis <code>X-ARM</code>.",
          "ar": "شرح كامل للتركيب الداخلي لمحرك السيرفو، معيارَي ألوان الأسلاك، جميع المميزات الـ 9 والعيوب الـ 6، وأكواد الراسبيري والأردوينو.",
          "points": [
            {
              "head": "🔄 Internal Closed-Loop Block Diagram & 5-Part Cutaway",
              "en": "• <strong>Closed-Loop Signal Flow:</strong> <code>PWM Command → Pulse-to-Voltage Converter → Error Amplifier (compares with Potentiometer feedback) → H-Bridge → DC Motor → Gear Train → Output Shaft + Potentiometer</code>.<br>• <strong>5 Physical Parts:</strong> (1) Servo Horn, (2) Gear Train, (3) Potentiometer, (4) DC Motor, (5) Control Unit PCB.<br>• <strong>2 Wire Color Standards (Memorize Both!):</strong> Standard A: <code>Brown = GND, Red = +5V, Orange = Signal</code> | Standard B (<code>lect 8</code>): <strong><code>Black = GND, Red = +5V, Yellow = Signal</code></strong>.",
              "ar": "• <strong>المسار المغلق الداخلي:</strong> إشارة PWM ← محول نبضة-لجهد ← مكبر الخطأ (يقارن بمقاومة Potentiometer) ← H-Bridge ← موتور DC ← تروس ← عمود الخرج.<br>• <strong>معيارا ألوان الأسلاك:</strong> (بني/أحمر/برتقالي) <strong>أو</strong> (<strong>أسود=أرضي، أحمر=+5V، أصفر=إشارة</strong>)."
            },
            {
              "head": "✅ All 9 Advantages & ❌ All 6 Disadvantages of DC Servo Motors (`lect 8`)",
              "en": "• <strong>9 Advantages:</strong> (1) High output power relative to size &amp; weight; (2) Encoder/pot provides high accuracy &amp; resolution; (3) High efficiency (up to 90% at light loads); (4) High torque-to-inertia ratio (rapid acceleration); (5) High intermittent torque reserve (2–3× continuous for brief bursts); (6) High-speed torque maintenance; (7) Quiet operation at high speeds; (8) Audible resonance-free; (9) Simple 1-wire PWM control.<br>• <strong>6 Disadvantages:</strong> (1) Requires tuning to stabilize the feedback loop; (2) Becomes unpredictable if feedback breaks (safety circuits required); (3) More complex &amp; expensive than stepper/DC motors; (4) Peak torque limited to ~1% duty cycle; (5) Motor can overheat/damage from sustained overload; (6) Brushes wear out (on brushed DC servos) &amp; limited rotation angle (~180° on hobby servos).",
              "ar": "• <strong>المميزات (9):</strong> قدرة عالية مقارنة بالحجم، دقة عالية بالتغذية الراجعة، كفاءة تصل لـ 90%، عزم تسارع عالٍ، احتياطي عزم لحظي 2–3 أضعاف، ثبات العزم عند السرعات العالية، هدوء التشغيل، عدم وجود رنين مزعج، وسهولة التحكم بسلك PWM واحد.<br>• <strong>العيوب (6):</strong> يحتاج ضبط (Tuning) للاستقرار، خطر عند تعطل حساس التغذية الراجعة، أغلى وأكثر تعقيداً، العزم الأقصى للحظات قصيرة فقط (~1% duty)، تلف بالحمل المستمر الزائد، وتآكل الفحمات ومحدودية زاوية الدوران."
            }
          ],
          "code": {
            "title": "Arduino <Servo.h> (Pin 9) & RPi 100 Hz BOARD Pin 22 Servo Formula (`lect 8`)",
            "text": "// --- Arduino UNO <Servo.h> (lect 8) ---\n#include <Servo.h>\nServo myServo;\nvoid setup() { myServo.attach(9); }\nvoid loop() { myServo.write(0); delay(1000); myServo.write(90); delay(1000); myServo.write(180); delay(1000); }\n\n// --- RPi 100 Hz Servo Note (lect 8): uses BOARD Pin 22 (GPIO 25) + External 5V ---\n// Duty cycle formula at 100 Hz: duty = float(angle) / 10.0 + 2.5   (0° -> 2.5%, 180° -> 20.5%)\n// ⚠️ Slide bug caught: slide wrote \"import RPi\" instead of \"import RPi.GPIO as GPIO\"!"
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "title": "شرح H-Bridge ودرايفر L298N للتحكم في موتور DC — Morsi Hamed",
          "url": "https://www.youtube.com/watch?v=5kt4FlGOb8s",
          "note": "شرح عربي ممتاز لحالات قنطرة H-Bridge وتوصيل L298N."
        },
        {
          "lang": "EN",
          "title": "DC Motor Control: L298N, H-Bridge & PWM Explained — How To Mechatronics",
          "url": "https://www.youtube.com/watch?v=I7IFsQ4tQU8",
          "note": "Clear animations of H-bridge switches, Arduino L298N wiring, and potentiometer PWM control."
        },
        {
          "lang": "AR",
          "title": "محرك السيرفو SG90: تركيبه الداخلي والتحكم بزواياه — Jawher Sebai",
          "url": "https://www.youtube.com/watch?v=N9GUpyEwt0o",
          "note": "شرح عربي للتركيب الداخلي للسيرفو وحلقة التحكم المغلقة."
        }
      ],
      "quiz": [
        {
          "q": "Which actuation type offers the HIGHEST power-to-weight ratio without needing reduction gears, and which suffers from low stiffness due to air compressibility?",
          "qAr": "أي نوع من المشغلات يعطي أعلى نسبة قدرة-إلى-وزن بدون الحاجة لتروس تخفيض، وأيها يعاني من انخفاض الصلابة بسبب انضغاط الهواء؟",
          "options": [
            "Electric; Hydraulic",
            "Hydraulic; Pneumatic",
            "Pneumatic; Electric",
            "Hydraulic; Electric"
          ],
          "correct": 1,
          "expEn": "Hydraulic has the highest power-to-weight ratio and direct high force (F=pA) with no gearbox; Pneumatic uses compressible air so it has low stiffness (high compliance).",
          "expAr": "الهيدروليكي يعطي أعلى نسبة قدرة للوزن بدون تروس، بينما الهوائي يعاني من انخفاض الصلابة بسبب قابلية الهواء للانضغاط."
        },
        {
          "q": "What is the key difference between a Single-Acting and a Double-Acting pneumatic cylinder?",
          "qAr": "ما الفرق الأساسي بين الأسطوانة الهوائية أحادية الفعل (Single-Acting) وثنائية الفعل (Double-Acting)؟",
          "options": [
            "Single-acting uses oil; double-acting uses air",
            "Single-acting has 1 air port + return spring; double-acting has 2 air ports and is powered in both directions",
            "Single-acting rotates 360°; double-acting moves linearly",
            "Double-acting cannot retract"
          ],
          "correct": 1,
          "expEn": "Single-acting cylinders are driven by air in one direction and returned by a spring; double-acting cylinders have 2 air ports to power both extension and retraction.",
          "expAr": "أحادية الفعل بها فتحة هواء واحدة وزنبرك إرجاع، أما ثنائية الفعل فبها فتحتان للدفع والسحب بالهواء."
        },
        {
          "q": "In a 4-switch H-Bridge (S1/S3 top, S2/S4 bottom), what happens when BOTH bottom switches (S2 and S4) are turned ON while S1 and S3 are OFF?",
          "qAr": "في قنطرة H-Bridge من 4 مفاتيح، ماذا يحدث عند تشغيل المفتاحين السفليين معاً (S2 وS4) وإطفاء العلويين؟",
          "options": [
            "Short circuit burns the battery",
            "Motor spins forward at max speed",
            "Dynamic Braking (shorts motor terminals to stop rapidly)",
            "Motor coasts freely with zero braking"
          ],
          "correct": 2,
          "expEn": "Closing S2 and S4 shorts both motor terminals to GND (Dynamic Braking). Closing S1 and S2 on the SAME side causes a destructive short circuit (shoot-through)!",
          "expAr": "تحدث فرملة ديناميكية (Dynamic Brake) توقف الموتور بسرعة، بينما القفلة المدمرة تحدث فقط عند تشغيل مفتاحي نفس الجانب معاً (S1+S2)."
        },
        {
          "q": "When an NPN transistor turns OFF an inductive DC motor, what is the collector voltage V_C WITHOUT vs. WITH a freewheeling diode?",
          "qAr": "عند فصل ترانزستور NPN عن موتور DC، ما قيمة جهد المجمع V_C بدون دايود الحماية ومقارنة بوجوده؟",
          "options": [
            "Without: 0 V; With: 12 V",
            "Without: V_DD + V_RM (transistor breakdown); With: V_DD + 0.7 V (safely clamped)",
            "Without: V_DD − 0.7 V; With: V_DD + V_RM",
            "Both equal V_DD"
          ],
          "correct": 1,
          "expEn": "Inductive kickback adds V_RM on top of V_DD, destroying the NPN transistor; a freewheeling diode (e.g., 1N4004) clamps V_C safely at V_DD + 0.7 V.",
          "expAr": "بدون دايود يصل الجهد إلى V_DD + V_RM فيحترق الترانزستور؛ ومع الدايود يُقيد بأمان عند V_DD + 0.7V."
        },
        {
          "q": "In the second common DC servo wire color standard shown in `lect 8` (Black / Red / Yellow), which wire carries the PWM control signal?",
          "qAr": "في معيار ألوان أسلاك السيرفو الثاني في المحاضرة 8 (أسود / أحمر / أصفر)، أي سلك يحمل إشارة التحكم PWM؟",
          "options": [
            "Black",
            "Red",
            "Yellow",
            "All three"
          ],
          "correct": 2,
          "expEn": "Black = GND, Red = +5V, Yellow = PWM Signal (just like Brown=GND, Red=+5V, Orange=Signal in standard A).",
          "expAr": "الأصفر هو إشارة التحكم (والأحمر +5V والأسود GND)."
        },
        {
          "q": "Which internal component inside a DC servo motor feeds the actual output shaft angle back to the Error Amplifier?",
          "qAr": "ما المكوّن الداخلي في محرك السيرفو الذي يعيد قياس زاوية العمود الفعلي إلى مكبر الخطأ (Error Amplifier)؟",
          "options": [
            "Reed Switch",
            "Potentiometer",
            "Ultrasonic sensor",
            "Solenoid valve"
          ],
          "correct": 1,
          "expEn": "A potentiometer coupled to the output shaft feeds shaft angle voltage back to the error amplifier to close the servo position loop.",
          "expAr": "المقاومة المتغيرة (Potentiometer) المتصلة بعمود الخرج هي التي توفر التغذية الراجعة للزاوية."
        }
      ],
      "backup": true
    },
    {
      "id": "lec12",
      "kind": "extra",
      "badge": "Backup 4 · 📦 ITR Extra",
      "shortTitle": "Backup 4 (ITR): Gears, Stepper & Sheet 5",
      "shortTitleAr": "احتياطي 4 (ITR): التروس والستيبر وشيت 5",
      "title": "Backup Module 4 (ITR — Dr. Emad): Gears, Gear Trains, Stepper Theory & Motor–Encoder Math",
      "titleAr": "وحدة احتياطية 4 (منهج ITR — غير مشروح عند د. طارق): التروس ونسب النقل ومسائل الموتور والإنكودر",
      "summary": "Complete coverage of `lect 9 Gears + Board`, `lect 10 Stepper Motor + Board`, and `Sheet 5`: 6 gear types, Driver/Driven/Idler/Compound trains, GR formulas & 10 worked gear examples, Stepper PM/VR/Hybrid & 4 driving modes (Wave/Full/Half/Micro), 8 Pros/2 Cons, RPi & Arduino A4988 code, and the complete Motor+Encoder+Gearbox calculation pipeline.",
      "summaryAr": "تغطية كاملة لمحاضرة 9 (التروس والسبورة) ومحاضرة 10 (الستيبر والسبورة) وشيت 5: أنواع التروس الـ 6، التروس الوسيطة والمركبة، 10 أمثلة تروس محلولة، أنواع الستيبر الـ 3 وطرق القيادة الـ 4، أكواد RPi وA4988، وقوانين ومسائل الموتور+الإنكودر+الجيربوكس.",
      "tags": [
        "Gears",
        "Gear Ratio",
        "Compound Gear Train",
        "Idler",
        "Planetary",
        "Stepper",
        "Wave Drive",
        "Half-Step",
        "Micro-stepping",
        "A4988",
        "AccelStepper",
        "Encoder",
        "Sheet 5"
      ],
      "sources": [
        "new/lect 9 Gears.ppsx",
        "new/lect 9 Board.pdf",
        "new/lect 10 Motors_Intro Robotics_Stepper Motor.pdf",
        "new/lect 10 board.pdf",
        "new/Sheet 5 (Motor + Encoder + Gears)"
      ],
      "blocks": [
        {
          "title": "1. Gear Types (6), Gear Elements & Fundamental Laws (`lect 9 Gears`)",
          "titleAr": "1. أنواع التروس الستة، عناصر مجموعة التروس، وقوانين نسبة التخفيض (Gear Ratio)",
          "en": "<strong>3 Main Functions of Gears:</strong> (1) Increase torque, (2) Reduce (or increase) rotational speed, (3) Change rotation direction / axis orientation. Mechanical power is conserved ideally: <code>P<sub>m</sub> = ω · T</code> (so reducing speed multiplies torque by the same factor!).",
          "ar": "<strong>الوظائف الـ 3 للتروس:</strong> (1) زيادة العزم، (2) تقليل أو زيادة السرعة، (3) تغيير اتجاه أو محور الدوران. وبثبات القدرة الميكانيكية <code>P<sub>m</sub> = ω · T</code> فإن تقليل السرعة يضاعف العزم بنفس النسبة.",
          "points": [
            {
              "head": "⚙️ 6 Gear Types (`lect 9`)",
              "en": "1) <strong>Spur Gear:</strong> Straight teeth on parallel shafts (simplest, most common).<br>2) <strong>Helical Gear:</strong> Angled teeth on parallel shafts — smoother &amp; quieter than spur.<br>3) <strong>Internal Spur Gear:</strong> Teeth cut on inside of a ring.<br>4) <strong>Bevel Gear:</strong> Conical teeth transmitting motion between <strong>intersecting 90° shafts</strong>.<br>5) <strong>Worm Gear:</strong> Screw meshing with gear — very <strong>large reduction ratio</strong> at 90°.<br>6) <strong>Planetary Gear:</strong> Sun + Planet + Ring gears — <strong>high torque density in compact volume</strong>.",
              "ar": "1) <strong>Spur</strong> (أسنان مستقيمة، محاور متوازية) · 2) <strong>Helical</strong> (مائلة، أنعم وأهدأ) · 3) <strong>Internal Spur</strong> (أسنان داخلية) · 4) <strong>Bevel</strong> (مخروطية لمحاور متقاطعة 90°) · 5) <strong>Worm</strong> (دودي لنسب تخفيض ضخمة بزاوية 90°) · 6) <strong>Planetary</strong> (كوكبي: شمس وكواكب وحلقة لعزم ضخم بحجم صغير)."
            },
            {
              "head": "🔁 Driver, Driven, Idler & Compound Gears",
              "en": "• <strong>Driver (Input):</strong> Connected to motor · <strong>Driven (Output):</strong> Connected to load (reverses rotation direction per mesh).<br>• <strong>Idler Gear (ترس وسيط):</strong> Placed between driver &amp; driven to make input/output spin in the <strong>SAME direction</strong> or bridge spacing — <strong>cancels completely out of the Gear Ratio!</strong> (<code>GR = n<sub>last</sub> / n<sub>first</sub></code>).<br>• <strong>Compound Gear (تروس مركبة):</strong> Two gears <strong>locked on the same shaft</strong> → share the exact <strong>same RPM and same direction</strong>; multiplies stage ratios!",
              "ar": "• <strong>الترس الوسيط (Idler):</strong> يغيّر اتجاه الدوران (يجعل الدخل والخرج في نفس الاتجاه) ويغطي المسافة، لكن <strong>عدد أسنانه يُختصر تماماً من نسبة التخفيض!</strong><br>• <strong>التروس المركبة (Compound):</strong> ترسان مثبتان على <strong>نفس العمود</strong> يدوران بنفس السرعة والاتجاه تماماً وتُضرب نسب المراحل معاً."
            }
          ],
          "formulas": [
            {
              "label": "Gear Ratio, Torque, Speed & Compound Train Formulas (`lect 9`)",
              "html": "P<sub>m</sub> = ω · T &nbsp;&nbsp;|&nbsp;&nbsp; GR = <span class=\"frac\"><span class=\"num\">n<sub>out</sub></span><span class=\"den\">n<sub>in</sub></span></span> = <span class=\"frac\"><span class=\"num\">d<sub>out</sub></span><span class=\"den\">d<sub>in</sub></span></span> = <span class=\"frac\"><span class=\"num\">ω<sub>in</sub></span><span class=\"den\">ω<sub>out</sub></span></span> = <span class=\"frac\"><span class=\"num\">T<sub>out</sub></span><span class=\"den\">T<sub>in</sub></span></span><br>Compound 4-Gear: GR = (<span class=\"frac\"><span class=\"num\">n<sub>2</sub></span><span class=\"den\">n<sub>1</sub></span></span>)(<span class=\"frac\"><span class=\"num\">n<sub>4</sub></span><span class=\"den\">n<sub>3</sub></span></span>) &nbsp;&nbsp;|&nbsp;&nbsp; 6-Gear: GR = <span class=\"frac\"><span class=\"num\">n<sub>6</sub> · n<sub>4</sub> · n<sub>2</sub></span><span class=\"den\">n<sub>5</sub> · n<sub>3</sub> · n<sub>1</sub></span></span>",
              "ar": "نسبة التروس = أسنان الخرج / أسنان الدخل = سرعة الدخل / سرعة الخرج = عزم الخرج / عزم الدخل. وفي المجموعة المركبة نضرب نسب كل مرحلة."
            }
          ],
          "table": {
            "headers": [
              "Worked Example (`lect 9` & Board)",
              "Teeth / Setup",
              "Gear Ratio (GR)",
              "Output Speed &amp; Torque"
            ],
            "rows": [
              [
                "Slide 8 (Simple) <em>[typo flag below]</em>",
                "25T → 75T; 150 rpm, 10 Nm",
                "GR = 75/25 = <strong>3</strong>",
                "ω<sub>out</sub> = <strong>50 rpm</strong>, T<sub>out</sub> = <strong>30 Nm</strong>"
              ],
              [
                "Slide 9 (Idler Proof)",
                "12T → 24T (idler) → 36T",
                "GR = 36/12 = <strong>3</strong>",
                "Idler 24T cancels! Same direction."
              ],
              [
                "Slide 11 (Compound 4-Gear)",
                "120→40 / 80→20; 30 rpm CW",
                "GR = (40/120)(20/80) = <strong>1/12</strong>",
                "ω<sub>out</sub> = <strong>360 rpm CW</strong> (speed increaser)"
              ],
              [
                "Slides 14–15 (Robotic Arm)",
                "GR = 10:1; 5000 RPM, 20 Nm",
                "<strong>10 : 1</strong>",
                "<strong>500 RPM</strong>, <strong>200 Nm</strong>"
              ],
              [
                "<strong>Slide 16 Exercise</strong>",
                "A=100T (CCW 100rpm, 12Nm)→B=25T; C=50T→D=150T",
                "GR = (25/100)(150/50) = <strong>0.75</strong>",
                "ω<sub>out</sub> = <strong>133.33 rpm CCW</strong>, T<sub>out</sub> = <strong>9 Nm</strong>"
              ],
              [
                "Board Ex 1–4 (Idlers)",
                "10→30 (GR=3); 10→50 (GR=5); 10→5→50 (GR=5); 5-gear (GR=1)",
                "3, 5, 5, 1",
                "Confirms idlers never change GR magnitude!"
              ],
              [
                "<strong>Board Ex 5 (4-Gear Compound)</strong>",
                "10→20 / 80→10; 100 rpm, 10 Nm",
                "GR = (20/10)(10/80) = <strong>1/4</strong>",
                "ω<sub>out</sub> = <strong>400 rpm</strong>, T<sub>out</sub> = <strong>2.5 Nm</strong>"
              ]
            ]
          },
          "callout": {
            "type": "warn",
            "title": "⚠️ Slide Typo Alert (`lect 9` Slide 8)",
            "en": "Slide 8 accidentally writes <code>GR = ω<sub>out</sub>/ω<sub>in</sub></code> in one line even though it correctly computes <code>150 / 3 = 50 rpm</code>! Always remember: <strong><code>GR = n<sub>out</sub>/n<sub>in</sub> = ω<sub>in</sub>/ω<sub>out</sub> = T<sub>out</sub>/T<sub>in</sub></code></strong> (bigger output gear = slower speed, higher torque).",
            "ar": "<strong>تنبيه خطأ في سلايد 8:</strong> كتب معادلة السرعة مقلوبة لكنه عوض صح! تذكر دائماً: ترس خرج أكبر ⇐ سرعة أقل وعزم أكبر (<code>GR = ω<sub>in</sub> / ω<sub>out</sub></code>)."
          }
        },
        {
          "title": "2. Stepper Motors: 3 Construction Types, 4 Driving Modes, Pros/Cons & Code (`lect 10`)",
          "titleAr": "2. نظري المحركات الخطوية (Stepper): الـ 3 أنواع، طرق القيادة الـ 4، المميزات والعيوب، والأكواد",
          "en": "Expands significantly on lab <code>sec9</code> with full construction theory, all 4 stepping modes, 8 advantages &amp; 2 disadvantages, and both RPi Wave-Drive and Arduino <code>A4988</code> <code>AccelStepper</code> code.",
          "ar": "تغطية شاملة لنظرية محركات الستيبر من المحاضرة العاشرة بما فيها أنواع التصنيع الثلاثة وطرق التشغيل الأربع وكود A4988.",
          "points": [
            {
              "head": "🧲 3 Stepper Motor Construction Types",
              "en": "1) <strong>Permanent Magnet (PM):</strong> Permanent-magnet rotor attracted/repelled by stator coils; simple, larger step angles.<br>2) <strong>Variable Reluctance (VR):</strong> Toothed soft-iron (non-magnetized) rotor aligns along minimum magnetic reluctance path.<br>3) <strong>Hybrid Synchronous:</strong> Combines PM + toothed VR rotor — gives <strong>finest step angle (e.g., 1.8° = 200 steps/rev) &amp; highest torque</strong> (most common in robotics/3D printers).",
              "ar": "1) <strong>المغناطيس الدائم (PM)</strong> · 2) <strong>الممانعة المتغيرة (VR)</strong> (عضو دوار حديدي مسنن غير ممغنط) · 3) <strong>الهجين (Hybrid)</strong> يجمع بينهما ويعطي أصغر زاوية خطوة (1.8°) وأعلى عزم."
            },
            {
              "head": "✅ 8 Advantages & ❌ 2 Disadvantages of Stepper Motors (`lect 10`)",
              "en": "• <strong>8 Advantages:</strong> (1) Rotation angle strictly proportional to input pulses; (2) <strong>Full holding torque at standstill</strong>; (3) Precise repeatability — <strong>3–5% step error is NON-CUMULATIVE</strong> from step to step!; (4) Excellent start/stop/reverse response; (5) Very reliable (<strong>no brushes</strong> → life limited only by bearings); (6) Open-loop digital pulse control (cheaper, no encoder required); (7) Very low-speed synchronous rotation directly coupled to load; (8) Wide range of speeds proportional to pulse frequency.<br>• <strong>2 Disadvantages:</strong> (1) Prone to <strong>resonance</strong> if not properly controlled; (2) Difficult to operate at <strong>extremely high speeds</strong>.",
              "ar": "• <strong>المميزات الـ 8:</strong> زاوية متناسبة مع النبضات، عزم تثبيت كامل عند الوقوف، <strong>خطأ الخطوة (3–5%) غير تراكمي!</strong>، استجابة سريعة، بدون فحمات (عمر طويل)، تحكم مفتوح الحلقة بلا إنكودر، تشغيل بسرعات منخفضة جداً، ومدى واسع للسرعات.<br>• <strong>العيوب (2):</strong> عرضة لـ <strong>الرنين (Resonance)</strong>، وصعوبة التشغيل عند <strong>السرعات العالية جداً</strong>."
            }
          ],
          "table": {
            "headers": [
              "Driving Mode · طريقة القيادة",
              "Coils Energized",
              "Sequence Length",
              "Torque, Power &amp; Resolution"
            ],
            "rows": [
              [
                "<strong>1. Wave Drive (1-Phase ON)</strong>",
                "1 coil at a time",
                "4 steps",
                "Lowest power consumption, lower torque."
              ],
              [
                "<strong>2. Full-Step (2-Phase ON)</strong>",
                "2 coils at a time",
                "4 steps",
                "<strong>Higher torque (~40% more)</strong> than wave drive, same step angle. <em>(⚠️ p.12 typo calls this \"wave drive\"!)</em>"
              ],
              [
                "<strong>3. Half-Step (1–2 Phase ON)</strong>",
                "Alternates 1 &amp; 2 coils",
                "<strong>8 steps</strong>",
                "<strong>Doubles angular resolution</strong> (half step angle), smoother motion."
              ],
              [
                "<strong>4. Micro-Stepping</strong>",
                "Sine/cosine scaled currents",
                "Sub-steps (1/4..1/256)",
                "Smoothest motion, lowest mechanical stress &amp; resonance, highest accuracy."
              ]
            ]
          },
          "code": {
            "title": "RPi + L298N Wave-Drive (GPIO 17, 18, 27, 22) & Arduino A4988 AccelStepper (`lect 10`)",
            "text": "# --- RPi + L298N Wave Drive (lect 10: 200 steps/rev, step_sleep = 0.002 s) ---\n# Pins: out1=17, out2=18, out3=27, out4=22  |  4-step cycle: (1,0,0,0)->(0,1,0,0)->(0,0,1,0)->(0,0,0,1)\n\n// --- Arduino UNO + A4988 / DRV8825 Driver using AccelStepper (STEP=2, DIR=3) ---\n#include <AccelStepper.h>\nAccelStepper stepper(AccelStepper::DRIVER, 2, 3); // pin 2 = STEP, pin 3 = DIR\nvoid setup() { stepper.setMaxSpeed(1000); stepper.setAcceleration(500); }\nvoid loop()  { stepper.moveTo(200); stepper.runToPosition(); stepper.moveTo(0); stepper.runToPosition(); }"
          }
        },
        {
          "title": "3. Master Pipeline: Motor + Encoder + Gearbox Calculations (`lect 10 board.pdf` & `Sheet 5`)",
          "titleAr": "3. القانون الشامل ومسائل السبورة وشيت 5: حسابات الموتور + الإنكودر + الجيربوكس",
          "en": "One of the highest-yield numerical calculation families in the entire <code>new</code> folder — appears in all 4 pages of <code>lect 10 board.pdf</code> (including a 3-point class quiz) AND all 8 problems of <code>Sheet 5</code>!",
          "ar": "أهم نوع مسائل حسابية في مجلد New بالكامل (4 مسائل على السبورة منها كويز بـ 3 درجات + 8 مسائل كاملة في شيت 5) — كلها تتحل بخطوات ثابتة وبسيطة:",
          "formulas": [
            {
              "label": "5-Step Motor–Encoder–Gearbox Pipeline (Wheel & Joint Motion)",
              "html": "1) C = π · d = 2πr &nbsp;&nbsp;|&nbsp;&nbsp; 2) N<sub>wheel</sub> = <span class=\"frac\"><span class=\"num\">D</span><span class=\"den\">C</span></span> &nbsp;(or <span class=\"frac\"><span class=\"num\">θ</span><span class=\"den\">360°</span></span> for joint)<br>3) N<sub>motor</sub> = N<sub>wheel</sub> × GR &nbsp;&nbsp;|&nbsp;&nbsp; 4) Pulses = N<sub>motor</sub> × PPR<br>5) Time T [s] = <span class=\"frac\"><span class=\"num\">N<sub>motor</sub></span><span class=\"den\">RPM</span></span> × 60 &nbsp;&nbsp;|&nbsp;&nbsp; Arc s = L · θ<sub>rad</sub> &nbsp;|&nbsp; Chord = 2L sin(θ/2)",
              "ar": "1) احسب محيط العجلة <code>C = π d</code> · 2) عدد لفات العجلة <code>D / C</code> (أو للمفصل <code>θ / 360°</code>) · 3) اضرب في نسبة التخفيض <code>GR</code> تجيب لفات الموتور · 4) اضرب في <code>PPR</code> تجيب عدد النبضات · 5) الزمن = (لفات الموتور / RPM) × 60."
            }
          ],
          "table": {
            "headers": [
              "Board / Sheet Problem",
              "Given Data",
              "Step-by-Step Result"
            ],
            "rows": [
              [
                "<code>lect 10 board</code> p.1",
                "300 PPR, d = 10 cm (direct, GR=1)",
                "Res = <code>1.2°/pulse</code>, C = 31.4 cm; 100 pulses → <strong>10.5 cm</strong>; 1 m → <strong>954–955 pulses</strong>"
              ],
              [
                "<code>lect 10 board</code> p.2",
                "200 PPR, GR = 20:1, d = 20 cm",
                "C = 62.8 cm; 1000 pulses → <strong>15.7 cm</strong>; 1 m → <strong>6,360–6,366 pulses</strong>"
              ],
              [
                "<code>lect 10 board</code> p.3",
                "5 PPR encoder, GR = 20:1, r = 10 cm, D = 5 m",
                "C = 62.8 cm, N<sub>w</sub> = 7.96 → N<sub>m</sub> = <strong>159.2 rev</strong> → <strong>796 pulses</strong>"
              ],
              [
                "<strong><code>lect 10 board</code> p.4 (3-pt Quiz!)</strong>",
                "4 PPR, GR = 20:1 <em>(written 1:20)</em>, d = 30 cm, D = 3.5 m",
                "C = 94.2 cm, N<sub>w</sub> = 3.72, N<sub>m</sub> = 74.3 rev → <strong>297–298 pulses</strong>"
              ],
              [
                "<code>Sheet 5</code> Q1 (Official)",
                "d=10cm, 200 PPR, GR=5:1, D=2m, 300 RPM",
                "<strong>6,370 pulses</strong> (exact 6,366), <strong>T = 6.37 s</strong>"
              ],
              [
                "<code>Sheet 5</code> Q2 (Official)",
                "Joint GR=50:1, 500 PPR, L=0.5m, θ=90°, 150 RPM",
                "<strong>6,250 pulses</strong>, <strong>T = 5 s</strong>, arc s = <strong>0.785 m</strong>"
              ],
              [
                "<strong><code>Sheet 5</code> Q8 (Design Trap!)</strong>",
                "D=5m, v=1 m/s, d=10cm, 500 PPR, GR=30:1, 3000 RPM max",
                "Needs <strong>5,730 RPM &gt; 3000 RPM limit!</strong> Max v = <code>0.524 m/s</code> (or GR ≤ <code>15.71:1</code>); <strong>238,732 pulses</strong>"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "⚠️ Two Exam Traps Caught on Board p.4 & Sheet 5!",
            "en": "1) <strong>Notation Trap (Board p.4):</strong> Board wrote <code>G<sub>r</sub> = 1:20</code> for a 20:1 <em>speed reducer</em> (multiplying wheel revs by 20 to get motor revs). Always check whether the motor spins faster than the wheel (reduction)!<br>2) <strong>Design Feasibility Check (Sheet 5 Q8):</strong> Don't stop at blind plugging — check if required motor RPM (<code>5,730 RPM</code>) exceeds the rated motor RPM (<code>3,000 RPM</code>)!",
            "ar": "1) <strong>فخ رمز نسبة التروس:</strong> في كويز السبورة كُتب <code>1:20</code> والمقصود تخفيض 20:1 (الموتور يدور أسرع 20 مرة من العجلة).<br>2) <strong>فخ قابلية التصميم (شيت 5 س8):</strong> السرعة المطلوبة للموتور <code>5730 RPM</code> تتجاوز حد الموتور <code>3000 RPM</code> — لازم تنبه إن التصميم غير ممكن بهذه التروس!"
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "title": "شرح المحرك الخطوي Stepper Motor وأنواعه واستخداماته — ميكروبيديا",
          "url": "https://www.youtube.com/watch?v=X_RPlX88BCg",
          "note": "شرح عربي لأنواع الستيبر (PM/VR/Hybrid) وطرق قيادته."
        },
        {
          "lang": "AR",
          "title": "في المختبر 59: المحرك الخطوي Stepper Motor — م. وليد عيسى",
          "url": "https://www.youtube.com/watch?v=kg08JAN3TMI",
          "note": "تطبيق عملي عربي يوضح Wave وFull-Step وHalf-Step."
        },
        {
          "lang": "EN",
          "title": "Rotary Encoders Explained: Incremental vs. Absolute, Quadrature & Gray Code — Crash Course Instrumentation",
          "url": "https://www.youtube.com/watch?v=Zot_ZbCyO_E",
          "note": "Visualizes PPR, pulse counting, and resolution for motor-encoder calculations."
        }
      ],
      "quiz": [
        {
          "q": "What is the effect of inserting an Idler Gear (24 teeth) between a 12-tooth Driver and a 36-tooth Driven gear?",
          "qAr": "ما تأثير وضع ترس وسيط (Idler) بـ 24 سناً بين ترس قائد (12 سناً) وترس مُقاد (36 سناً)؟",
          "options": [
            "Doubles the gear ratio to 6",
            "Changes GR to 2",
            "Keeps GR = 36/12 = 3 unchanged, and makes driver & driven rotate in the SAME direction",
            "Stops the gear train from rotating"
          ],
          "correct": 2,
          "expEn": "An idler cancels algebraically: (24/12)×(36/24) = 36/12 = 3, while reversing direction once more so input & output spin the same way!",
          "expAr": "الترس الوسيط يُختصر تماماً من نسبة التخفيض (GR = 36/12 = 3)، ووظيفته فقط جعل الدخل والخرج يدوران في نفس الاتجاه أو تغطية المسافة."
        },
        {
          "q": "In a 4-gear compound train (A=100T drives B=25T; C=50T on B's shaft drives D=150T) with input 100 rpm CCW and 12 Nm, what are GR, ω_out, and T_out?",
          "qAr": "في مجموعة تروس مركبة (A=100 تقود B=25، وC=50 على نفس عمود B تقود D=150) بسرعة دخل 100 rpm CCW وعزم 12 Nm، ما قيمة GR وω_out وT_out؟",
          "options": [
            "GR = 0.75, ω_out = 133.33 rpm CCW, T_out = 9 Nm",
            "GR = 1.33, ω_out = 75 rpm CW, T_out = 16 Nm",
            "GR = 12, ω_out = 8.33 rpm CCW, T_out = 144 Nm",
            "GR = 0.25, ω_out = 400 rpm CW, T_out = 3 Nm"
          ],
          "correct": 0,
          "expEn": "GR = (25/100)×(150/50) = 0.25 × 3 = 0.75. ω_out = 100 / 0.75 = 133.33 rpm CCW (2 meshes = same dir), T_out = 12 × 0.75 = 9 Nm (lect 9 Slide 16).",
          "expAr": "GR = (25/100)×(150/50) = 0.75؛ إذن السرعة = 100/0.75 = 133.33 rpm نفس الاتجاه، والعزم = 12 × 0.75 = 9 Nm."
        },
        {
          "q": "Which stepper motor driving mode alternates energizing 1 coil and 2 coils (8-step cycle) to DOUBLE the angular resolution?",
          "qAr": "أي طريقة لقيادة محرك الستيبر تبدّل بين تشغيل ملف واحد وملفين (دورة من 8 خطوات) لمضاعفة الدقة الزاوية؟",
          "options": [
            "Wave Drive (1-phase)",
            "Full-Step (2-phase)",
            "Half-Step (1–2 phase)",
            "Dynamic Brake"
          ],
          "correct": 2,
          "expEn": "Half-Step (1–2 phase ON) uses an 8-step sequence that halves the step angle and doubles resolution.",
          "expAr": "وضع نصف الخطوة (Half-Step) يستخدم 8 خطوات بالتبديل بين ملف وملفين فيضاعف الدقة."
        },
        {
          "q": "True or False: The 3–5% per-step positioning error of a stepper motor is CUMULATIVE and grows larger after every step.",
          "qAr": "صح أم خطأ: خطأ التموضع في محرك الستيبر (3–5% لكل خطوة) هو خطأ تراكمي يزداد مع كل خطوة.",
          "options": [
            "True · صح",
            "False · خطأ"
          ],
          "correct": 1,
          "expEn": "FALSE! A key advantage of stepper motors (`lect 10`) is that the 3–5% step error is NON-CUMULATIVE from one step to the next.",
          "expAr": "خطأ! من أهم مميزات محرك الستيبر أن خطأ الخطوة (3–5%) غير تراكمي إطلاقاً."
        },
        {
          "q": "A robot wheel (d = 10 cm, C = 0.314 m) has a 5:1 reduction gearbox and a 200 PPR motor encoder. Roughly how many encoder pulses occur when moving D = 2 m?",
          "qAr": "عجلة قطرها 10 سم (محيط 0.314 م) متصلة بجيربوكس 5:1 وإنكودر 200 PPR على الموتور. كم نبضة تقريباً لتحريك الروبوت مسافة 2 متر؟",
          "options": [
            "1,274 pulses",
            "3,185 pulses",
            "6,366 – 6,370 pulses",
            "12,732 pulses"
          ],
          "correct": 2,
          "expEn": "N_wheel = 2 / 0.31416 = 6.366 rev → N_motor = 6.366 × 5 = 31.83 rev → Pulses = 31.83 × 200 = 6,366 pulses (6,370 using π=3.14; Sheet 5 Q1).",
          "expAr": "لفات العجلة = 2 / 0.314 = 6.37 ← لفات الموتور = 6.37 × 5 = 31.85 ← النبضات = 31.85 × 200 ≈ 6,370 نبضة."
        },
        {
          "q": "Which stepper motor construction type has a toothed soft-iron (NON-magnetized) rotor that aligns along the minimum magnetic reluctance path?",
          "qAr": "أي نوع من محركات الستيبر يحتوي على عضو دوار حديدي مسنن غير ممغنط يصطف في مسار أقل ممانعة مغناطيسية؟",
          "options": [
            "Permanent Magnet (PM)",
            "Variable Reluctance (VR)",
            "Brushed DC Servo",
            "Hydraulic Vane"
          ],
          "correct": 1,
          "expEn": "Variable Reluctance (VR) steppers use a toothed unmagnetized soft-iron rotor; Hybrid combines VR teeth with a PM rotor.",
          "expAr": "محرك الممانعة المتغيرة (Variable Reluctance - VR) يعتمد على عضو دوار من الحديد اللين المسنن غير الممغنط."
        }
      ],
      "backup": true
    }
  ]
};
