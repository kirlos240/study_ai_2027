// Auto-assembled verified course dataset for Robotics Study Hub (ACE 322)
// 100% ON-SYLLABUS ACE 322 (7 Lectures [D-H Solving Session merged into Lec 7] + 9 Labs = 16 Units · 318 Leveled Questions: 93 Solved + 225 Interactive MCQs · 40 Bilingual Flashcards).
// Works offline via file:// double-click — zero external requests required.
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
        "Lecture 1/Record_/Lec1 Robotics.m4a (57:43 — full master recording)"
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
          "q": "In the human-body analogy for the 7 robot components, what corresponds to the Controller and the Processor?",
          "qAr": "في تشبيه مكونات الروبوت بجسم الإنسان، ماذا يمثل كل من الـ Controller والـ Processor؟",
          "options": [
            "Controller = Cerebellum, Processor = Brain",
            "Controller = Muscles, Processor = Bones",
            "Controller = Brain, Processor = The Book",
            "Controller = Hand, Processor = Eyes"
          ],
          "correct": 0,
          "expEn": "Controller = Cerebellum (regulates actuator motion), Processor = Brain (computes kinematics & decisions), Actuators = Muscles, Manipulator = Bones, Software = The Book.",
          "expAr": "الـ Controller يمثل المخيخ (Cerebellum) لأنه بينظم حركة العضلات/المواتير، والـ Processor يمثل المخ (Brain) اللي بيحسب وياخد القرارات.",
          "level": "easy"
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
          "expAr": "التكوين الأسطواني (Cylindrical) يتكون من R2P ومساحة عمله أسطوانة مفرغة من الداخل بسبب جسم عمود الروبوت.",
          "level": "easy"
        },
        {
          "q": "Which reference frame moves WITH the robot hand and is most useful for approaching an object or assembly?",
          "qAr": "أي محور إسناد يتحرك مع يد الروبوت ويكون الأنسب للاقتراب من الأجسام والتجميع؟",
          "options": [
            "Fixed Base Frame",
            "World Reference Frame",
            "Joint Reference Frame",
            "Tool Reference Frame"
          ],
          "correct": 3,
          "expEn": "The Tool Reference Frame (n, o, a) is attached to the end effector and moves with it, making insertion and assembly motions intuitive.",
          "expAr": "محور الأداة (Tool Reference Frame) بيكون مثبت على اليد ويتحرك معاها، فبيسهل جداً الاقتراب من الأجسام وعمليات التجميع.",
          "level": "easy"
        },
        {
          "q": "What does SCARA stand for?",
          "qAr": "ما هو اختصار SCARA؟",
          "options": [
            "Spherical Coordinate Automated Robot Arm",
            "Servo Controlled Articulated Robot Arm",
            "Selective Compliance Assembly Robot Arm",
            "Smart Computerized Actuator Robot Arm"
          ],
          "correct": 2,
          "expEn": "SCARA = Selective Compliance Assembly Robot Arm (2–3 parallel revolute joints in the horizontal plane + 1 vertical prismatic joint).",
          "expAr": "SCARA اختصار لـ Selective Compliance Assembly Robot Arm ويتميز بمفاصل دورانية متوازية في المستوى الأفقي ومفصل خطي رأسي.",
          "level": "easy"
        },
        {
          "q": "According to the American (RIA) classification, which JIRA classes are considered true robots?",
          "qAr": "طبقاً للتصنيف الأمريكي (RIA)، أي فئات من التصنيف الياباني (JIRA) تُعتبر روبوتات حقيقية؟",
          "options": [
            "Classes 1 to 6",
            "Classes 3 to 6 only",
            "Classes 2 to 4 only",
            "Classes 5 and 6 only"
          ],
          "correct": 1,
          "expEn": "RIA requires a robot to be easily programmable, so it includes only JIRA Classes 3 (Variable Sequence), 4 (Playback), 5 (NC), and 6 (Intelligent), excluding Manual (1) and Fixed Sequence (2).",
          "expAr": "التصنيف الأمريكي بيشترط سهولة إعادة البرمجة، لذلك بيضم الفئات من 3 إلى 6 فقط ويستبعد الفئة 1 (اليدوي) والفئة 2 (ثابت التتابع).",
          "level": "medium"
        },
        {
          "q": "How many Degrees of Freedom (DOF) does the human arm have (excluding the hand), and why is a robot with >6 DOF called redundant?",
          "qAr": "كم عدد درجات الحرية لذراع الإنسان (بدون اليد)، ولماذا يُسمى الروبوت الأكثر من 6 DOF بالـ Redundant؟",
          "options": [
            "8 DOF; it has no actuators",
            "5 DOF; it moves only in 2D",
            "6 DOF; it cannot reach any point",
            "7 DOF; it has infinite solutions to reach a pose"
          ],
          "correct": 3,
          "expEn": "Human arm = 7 DOF (Shoulder 3 + Elbow 1 + Wrist 3). Because 3D space needs only 6 DOF, having >6 DOF gives infinite kinematic solutions (redundant), letting it choose shortest/fastest paths.",
          "expAr": "ذراع الإنسان له 7 درجات حرية (3 كتف + 1 كوع + 3 معصم). وبما إن الفراغ محتاج 6 بس، فأي زيادة بتدي عدد لا نهائي من الحلول (Redundant) لاختيار أقصر مسار أو تفادي العوائق.",
          "level": "medium"
        },
        {
          "q": "In which programming mode is the path BETWEEN taught points NOT controlled during playback?",
          "qAr": "في أي وضع من أوضاع البرمجة يكون المسار بين النقاط المحفوظة غير مُتحكَّم فيه أثناء التشغيل؟",
          "options": [
            "Continuous Walk-Through Mode",
            "Software Mode",
            "Lead-Through (Teach) Mode",
            "Intelligent Sensor Mode"
          ],
          "correct": 2,
          "expEn": "Lead-Through (Teach) saves discrete target points via teach pendant and plays back Point-to-Point (path between points is not controlled). Continuous Walk-Through records the entire trajectory.",
          "expAr": "في وضع Lead-Through (Teach) بتسجل نقط محددة بس، والروبوت بيتحرك Point-to-Point من غير ما يتحكم في شكل المسار بين النقطتين.",
          "level": "medium"
        },
        {
          "level": "hard",
          "q": "A manipulator has 4 rigid links, where Link 2 and Link 3 are permanently WELDED together, connected by revolute joints at all other connections. What is its effective number of DOF?",
          "qAr": "ذراع به 4 روابط صلبة، والرابط 2 والرابط 3 ملحومان معاً بشكل دائم، وباقي الوصلات مفاصل دورانية. كم عدد درجات حريته الفعلية؟",
          "options": [
            "2 DOF (only 2 movable joints remain if base-to-1 and 2/3-to-4 move)",
            "0 DOF",
            "3 DOF",
            "4 DOF"
          ],
          "correct": 0,
          "expEn": "Two welded links act as ONE rigid body (no relative motion between them), so welding eliminates a joint and reduces DOF by 1 (Dr. Tarek Lec 1 conceptual test!). With 3 effective links above base, only 2 movable joints exist.",
          "expAr": "أي رابطين ملحومين يعملان كجسم صلب واحد (اللحام يلغي المفصل بينهما ويقلل درجة حرية)، فتتبقى وصلتان متحركتان فقط (2 DOF)."
        },
        {
          "level": "trap",
          "q": "A student claims a 7-DOF industrial robot is ALWAYS mathematically required to reach any arbitrary 3D position AND orientation in free space. Why is this FALSE?",
          "qAr": "يدّعي طالب أن الروبوت يحتاج 7 درجات حرية دائماً للوصول لأي موقع وتوجيه في الفراغ ثلاثي الأبعاد. لماذا هذا الادعاء خاطئ؟",
          "options": [
            "8 DOF is the minimum for 3D space",
            "3 DOF is enough for arbitrary 3D position and orientation",
            "6 DOF (3 translations + 3 rotations) is already sufficient; the 7th DOF adds REDUNDANCY (obstacle avoidance / infinite solutions), not extra reachability in free space",
            "Orientation does not require any DOF"
          ],
          "correct": 2,
          "expEn": "Free 3D space requires exactly 6 DOF (x, y, z + roll, pitch, yaw). A 7th DOF makes the robot REDUNDANT — allowing it to reach the same pose around obstacles via multiple arm configurations.",
          "expAr": "الفراغ ثلاثي الأبعاد يحتاج 6 DOF فقط (3 موقع + 3 توجيه)؛ أما الدرجة السابعة فهي زائدة (Redundant) لتفادي العوائق بتعدد الأوضاع."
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
        "Kinematics.pdf (Eng. Ganna Summary, pp. 2–4 — Ex. 2.1–2.3 & Q-2.6)"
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
          ],
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 270\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Right-Hand Rule for 3D Robot Frames (n x o = a) and D-H Angle Signs (+theta, +alpha)\">\n  <defs>\n    <marker id=\"arhrX\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"arhrY\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"arhrZ\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#7c3aed\"/></marker>\n    <marker id=\"arhrP\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n  </defs>\n  <style>\n    .trhr{font:700 12px Inter,sans-serif;fill:currentColor}\n    .srhr{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .xrhr{font:700 13px Inter,sans-serif;fill:#2563eb}\n    .yrhr{font:700 13px Inter,sans-serif;fill:#dc2626}\n    .zrhr{font:700 13px Inter,sans-serif;fill:#7c3aed}\n    .prhr{font:700 11.5px Inter,sans-serif;fill:#0d9488}\n    .crhr{fill:rgba(100,116,139,.07);stroke:rgba(100,116,139,.28);stroke-width:1.4;rx:10}\n    .hand{fill:#f1d3b3;stroke:#475569;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}\n  </style>\n\n  <!-- Title -->\n  <text x=\"16\" y=\"22\" class=\"trhr\" style=\"font-size:13.5px;\">🤚 Right-Hand Rule (قاعدة اليد اليمنى) — Frames, Cross Products &amp; D-H Angle Signs</text>\n\n  <!-- LEFT CARD: 3-Finger Cross Product Rule (x × y = z | n × o = a) -->\n  <rect x=\"14\" y=\"34\" width=\"352\" height=\"224\" class=\"crhr\"/>\n  <text x=\"28\" y=\"55\" class=\"trhr\" style=\"fill:#2563eb;\">1) 3-Finger Frame Rule (a × b = z · n × o = a)</text>\n\n  <!-- Dashed axis extensions -->\n  <line x1=\"214\" y1=\"62\" x2=\"214\" y2=\"214\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/>\n  <line x1=\"34\" y1=\"128\" x2=\"312\" y2=\"164\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/>\n  <line x1=\"68\" y1=\"200\" x2=\"306\" y2=\"112\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/>\n\n  <!-- Colored Orthogonal Arrows -->\n  <!-- Z / a x b UP (Purple) -->\n  <line x1=\"214\" y1=\"118\" x2=\"214\" y2=\"68\" stroke=\"#7c3aed\" stroke-width=\"3.2\" marker-end=\"url(#arhrZ)\"/>\n  <text x=\"226\" y=\"82\" class=\"zrhr\">z = a × b</text>\n  <text x=\"226\" y=\"96\" class=\"srhr\">Thumb (الإبهام) → a / X_n</text>\n\n  <!-- X / a LEFT-UP (Blue) -->\n  <line x1=\"118\" y1=\"138\" x2=\"48\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"3.2\" marker-end=\"url(#arhrX)\"/>\n  <text x=\"26\" y=\"122\" class=\"xrhr\">x (a)</text>\n  <text x=\"24\" y=\"146\" class=\"srhr\">Index (السبابة)</text>\n\n  <!-- Y / b DOWN-LEFT (Red) -->\n  <line x1=\"134\" y1=\"176\" x2=\"78\" y2=\"196\" stroke=\"#dc2626\" stroke-width=\"3.2\" marker-end=\"url(#arhrY)\"/>\n  <text x=\"36\" y=\"198\" class=\"yrhr\">y (b)</text>\n  <text x=\"24\" y=\"212\" class=\"srhr\">Middle (الوسطى)</text>\n\n  <!-- Clean Stylized Right Hand (Index pointing left, Middle pointing down-left, Thumb pointing up) -->\n  <path class=\"hand\" d=\"M294,162 L252,148 C242,144 236,134 232,120 C229,110 218,108 214,116 C211,123 216,136 216,144 C216,148 206,146 196,144 L126,134 C116,133 114,144 124,148 L184,158 L134,174 C124,178 128,189 139,186 L192,170 L204,174 C194,178 194,190 206,192 L242,194 C254,195 268,196 286,204 Z\"/>\n  <!-- Curled Ring & Pinky fingers -->\n  <path fill=\"#e7c29c\" stroke=\"#475569\" stroke-width=\"1.5\" d=\"M196,174 C188,174 186,184 196,186 L232,186 C238,186 240,178 232,176 Z\"/>\n  <path fill=\"#e7c29c\" stroke=\"#475569\" stroke-width=\"1.5\" d=\"M202,186 C196,187 196,196 205,197 L236,197 C242,197 242,189 235,188 Z\"/>\n\n  <!-- Bottom Cyclic Pill -->\n  <rect x=\"26\" y=\"220\" width=\"328\" height=\"28\" rx=\"7\" fill=\"rgba(37,99,235,.09)\" stroke=\"rgba(37,99,235,.32)\" stroke-width=\"1.1\"/>\n  <text x=\"190\" y=\"238\" text-anchor=\"middle\" class=\"trhr\" style=\"font-size:11px;\">n × o = a  ·  o × a = n  ·  a × n = o   (Reverse = −)</text>\n\n  <!-- RIGHT CARD: Thumb-Curl Sign Rule for D-H Angles (+theta, +alpha) -->\n  <rect x=\"378\" y=\"34\" width=\"348\" height=\"224\" class=\"crhr\"/>\n  <text x=\"392\" y=\"55\" class=\"trhr\" style=\"fill:#0d9488;\">2) Thumb-Curl Sign Rule (إشارة θ و α في D-H)</text>\n\n  <!-- Rotation Axis (Thumb) -->\n  <line x1=\"454\" y1=\"202\" x2=\"454\" y2=\"74\" stroke=\"#7c3aed\" stroke-width=\"3.2\" marker-end=\"url(#arhrZ)\"/>\n  <text x=\"454\" y=\"68\" text-anchor=\"middle\" class=\"zrhr\" style=\"font-size:11.5px;\">Axis (الإبهام 👍)</text>\n  <text x=\"454\" y=\"218\" text-anchor=\"middle\" class=\"srhr\">Z_old (for θ) / X_new (for α)</text>\n\n  <!-- Positive CCW Curl Arc -->\n  <path d=\"M412,126 C400,152 440,164 476,154 C502,146 504,126 488,118\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"2.8\" marker-end=\"url(#arhrP)\"/>\n  <text x=\"498\" y=\"132\" class=\"prhr\">+ Positive</text>\n  <text x=\"498\" y=\"146\" class=\"srhr\">(CCW · مع صوابعك)</text>\n\n  <!-- Negative CW Dashed Arc -->\n  <path d=\"M488,176 C476,190 432,190 416,174\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4 3\" marker-end=\"url(#arhrY)\"/>\n  <text x=\"498\" y=\"182\" class=\"yrhr\" style=\"font-size:11.5px;\">− Negative</text>\n  <text x=\"498\" y=\"195\" class=\"srhr\">(CW · عكس صوابعك)</text>\n\n  <!-- Right-side Quick D-H Lookup Box inside Right Card -->\n  <rect x=\"596\" y=\"68\" width=\"120\" height=\"146\" rx=\"8\" fill=\"rgba(13,148,136,.08)\" stroke=\"rgba(13,148,136,.35)\" stroke-width=\"1.2\"/>\n  <text x=\"656\" y=\"88\" text-anchor=\"middle\" class=\"trhr\" style=\"font-size:11px;\">📐 D-H Quick Check</text>\n  <text x=\"606\" y=\"110\" class=\"xrhr\" style=\"font-size:11.5px;\">For θ:</text>\n  <text x=\"606\" y=\"125\" class=\"srhr\">👍 on Z_old</text>\n  <text x=\"606\" y=\"139\" class=\"srhr\">↪ X_old → X_new</text>\n  <line x1=\"606\" y1=\"150\" x2=\"706\" y2=\"150\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1\"/>\n  <text x=\"606\" y=\"168\" class=\"yrhr\" style=\"font-size:11.5px;\">For α:</text>\n  <text x=\"606\" y=\"183\" class=\"srhr\">👍 on X_new</text>\n  <text x=\"606\" y=\"197\" class=\"srhr\">↪ Z_old → Z_new</text>\n\n  <!-- Bottom Arabic Reminder Pill -->\n  <rect x=\"390\" y=\"220\" width=\"324\" height=\"28\" rx=\"7\" fill=\"rgba(13,148,136,.10)\" stroke=\"rgba(13,148,136,.34)\" stroke-width=\"1.1\"/>\n  <text x=\"552\" y=\"238\" text-anchor=\"middle\" class=\"trhr\" style=\"font-size:10.8px;\">الإبهام مع محور الدوران ← لِف صوابعك من المحور القديم للجديد!</text>\n</svg>",
            "caption": "🤚 قاعدة اليد اليمنى (Right-Hand Rule): مهمة جداً لإيجاد العمود الناقص في أي Frame (n × o = a · o × a = n · a × n = o) ولمعرفة اتجاه الدوران الموجب (+)."
          }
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
          "title": "6. 📘 Worked Textbook Examples from Eng. Ganna's Summary (Ex. 2.2 & Quiz Q-2.6 RHR Trap)",
          "titleAr": "6. 📘 أمثلة إضافية مهمة من ملخص م. جنة Kinematics.pdf (مثال 2.2 وكويز Q-2.6 وتصحيح قاعدة اليد اليمنى)",
          "en": "Two key Chapter 2 worked examples highlighted in <code>Kinematics.pdf</code> (pp. 2–4):",
          "ar": "مثالان مهمان جداً في ملخص م. جنة (<code>Kinematics.pdf</code> ص 2–4) مع تنبيه لتصحيح خطأ شائع:",
          "points": [
            {
              "head": "Example 2.2 (Unit Vector Unknown Component q_z & Scaling to Length 5)",
              "en": "A vector <code>P</code> is <strong>5 units long</strong> along unit vector <code>q<sub>unit</sub> = [0.371, 0.557, q<sub>z</sub>, 0]<sup>T</sup></code>.<br>• Since <code>||q|| = 1</code>: <code>0.371² + 0.557² + q<sub>z</sub>² = 1 ⇒ 0.44789 + q<sub>z</sub>² = 1 ⇒ q<sub>z</sub>² = 0.55211 ⇒ <strong>q<sub>z</sub> = ±0.743</strong></code> (keep BOTH ± roots!).<br>• Multiplying by length 5: <code>P = [1.855, 2.785, <strong>±3.715</strong>, 1]<sup>T</sup></code> (note <code>w = 1</code> for the scaled vector/point, <code>w = 0</code> for the unit vector!).",
              "ar": "في <strong>Example 2.2</strong>: بما إن <code>q</code> متجه وحدة (طوله 1) نحسب <code>q_z = ±√(1 − 0.371² − 0.557²) = <strong>±0.743</strong></code> (احتفظ بالإشارتين ± كما نبّه د. طارق!)، ثم نضرب في الطول 5 ← <code>P = [1.855, 2.785, ±3.715, 1]<sup>T</sup></code>."
            },
            {
              "head": "⚠️ Quiz Q-2.6 Errata Fix (Kinematics.pdf p. 4 — Always Use Cross Product n = o × a!)",
              "en": "Given <code>o = [0, 0, −1]<sup>T</sup></code> and <code>a = [−1, 0, 0]<sup>T</sup></code>, solving dot products + unit length alone yields <code>n<sub>y</sub> = ±1</code> (two candidates: <code>[0, +1, 0]<sup>T</sup></code> and <code>[0, −1, 0]<sup>T</sup></code>). <strong>CRITICAL:</strong> <code>Kinematics.pdf</code> p. 4 circled both, but ONLY <strong><code>n = o × a = [0, +1, 0]<sup>T</sup></code></strong> forms a valid right-handed frame (check: <code>n × o = [−1, 0, 0] = a ✓</code>; whereas <code>[0, −1, 0]</code> gives <code>−a</code> — left-handed, INVALID!).",
              "ar": "⚠️ <strong>تصحيح مهم في ملخص Kinematics.pdf ص 4 (Quiz Q-2.6):</strong> الحل بالضرب القياسي بس طلع حلين <code>[0, +1, 0]</code> و <code>[0, −1, 0]</code>، لكن <strong>الوحيد الصحيح هو <code>n = o × a = [0, +1, 0]<sup>T</sup></code></strong> لأن الحل السالب بيدي نظام أيسر (Left-handed) مرفوض!"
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
          "q": "The SHAPE of a robot workspace depends on ______, while its DIMENSIONS depend on ______.",
          "qAr": "يعتمد شكل مساحة عمل الروبوت على ...... بينما تعتمد أبعادها على ......",
          "options": [
            "Payload; controller speed",
            "Actuator voltage; sensors",
            "Robot configuration (joint types); link lengths and joint limits",
            "Link lengths; end effector weight"
          ],
          "correct": 2,
          "expEn": "Joint types & configuration (P/R arrangement) determine the geometric shape (box, cylinder, sphere), while link lengths & stroke limits determine its size/dimensions.",
          "expAr": "نوع وترتيب المفاصل (Configuration) هو اللي بيحدد الشكل الهندسي، بينما أطوال الأذرع وحدود الحركة بتحدد الأبعاد والحجم.",
          "level": "easy"
        },
        {
          "q": "What is the value of the scale factor w in a 4×1 homogeneous unit/direction vector?",
          "qAr": "ما قيمة معامل القياس w في مصفوفة متجه الوحدة (Unit Vector) ذي الأبعاد 4×1؟",
          "options": [
            "w = −1",
            "w = 1",
            "w = length of vector",
            "w = 0"
          ],
          "correct": 3,
          "expEn": "A pure direction / unit vector uses scale factor w = 0, whereas a point or actual length vector uses w = 1 (or scaled w > 0).",
          "expAr": "متجه الوحدة (الاتجاه فقط) يكون معامل القياس له w = 0، بينما النقطة أو متجه الطول الحقيقي يكون له w = 1.",
          "level": "easy"
        },
        {
          "q": "Why is Repeatability considered MUCH more important than Precision in industrial robots?",
          "qAr": "لماذا تُعتبر التكرارية (Repeatability) أهم بكثير من الدقة (Precision) في الروبوتات الصناعية؟",
          "options": [
            "Precision is a fixed error that can be calibrated/corrected, while Repeatability is a random error",
            "Precision is random and cannot be fixed",
            "Precision only applies to prismatic joints",
            "Repeatability determines maximum payload"
          ],
          "correct": 0,
          "expEn": "Precision represents a fixed/systematic offset that can be added or subtracted in software. Repeatability represents random scatter that cannot be compensated.",
          "expAr": "لأن خطأ الـ Precision خطأ ثابت يمكن تعديله بسهولة في البرنامج (بالجمع أو الطرح)، أما خطأ الـ Repeatability فعشوائي ولا يمكن التنبؤ به أو تعويضه.",
          "level": "medium"
        },
        {
          "q": "If V = 3i + 4j + 12k, how is V written in matrix form with a scale factor of 3?",
          "qAr": "إذا كان المتجه V = 3i + 4j + 12k، كيف يُكتب في صورة مصفوفة بمعامل قياس 3؟",
          "options": [
            "[3, 4, 12, 3]^T",
            "[9, 12, 36, 3]^T",
            "[1, 4/3, 4, 3]^T",
            "[9, 12, 36, 1]^T"
          ],
          "correct": 1,
          "expEn": "Since v_i = a_i / w, multiplying each component by w = 3 gives [3×3, 4×3, 12×3, 3]^T = [9, 12, 36, 3]^T.",
          "expAr": "بما أن v_i = a_i / w، نضرب كل مركبة في 3 فتصبح المصفوفة [9, 12, 36, 3]^T.",
          "level": "medium"
        },
        {
          "q": "What is a 'dexterous point' inside a robot's workspace?",
          "qAr": "ما المقصود بالنقطة الـ Dexterous داخل مساحة عمل الروبوت؟",
          "options": [
            "A point reachable in ANY desired orientation",
            "A point reachable in only one fixed orientation",
            "A point outside the workspace",
            "A point where payload is doubled"
          ],
          "correct": 0,
          "expEn": "Dexterous points (interior workspace) can be reached in any desired orientation, whereas nondexterous points (near boundaries) restrict orientation.",
          "expAr": "هي نقطة داخل مساحة العمل يقدر الروبوت يوصلها بأي زاوية وتوجيه مطلوب، عكس النقاط الـ Nondexterous عند الحدود.",
          "level": "medium"
        },
        {
          "q": "A 4×4 rigid body frame matrix has 12 variable elements (n, o, a, p). How many constraints reduce it to 6 DOF?",
          "qAr": "مصفوفة الإطار 4×4 بها 12 عنصراً متغيراً، كم عدد القيود التي تقلصها إلى 6 درجات حرية؟",
          "options": [
            "9 constraints",
            "6 constraints",
            "3 constraints",
            "4 constraints"
          ],
          "correct": 1,
          "expEn": "There are 6 constraints: 3 unit-length constraints (|n|=|o|=|a|=1) and 3 orthogonality constraints (n·o = o·a = a·n = 0), leaving 12 − 6 = 6 independent DOF.",
          "expAr": "يوجد 6 قيود: 3 شروط لطول الوحدة (طول كل متجه = 1) و3 شروط تعامد، فيتبقى 12 − 6 = 6 درجات حرية.",
          "level": "hard"
        },
        {
          "q": "In frame F, if o = [0, 0, −1]^T and a = [−1, 0, 0]^T, what is the right-handed normal vector n?",
          "qAr": "في إطار F إذا كان o = [0, 0, −1]^T و a = [−1, 0, 0]^T، فما قيمة المتجه n؟",
          "options": [
            "[0, 0, 1]^T",
            "[1, 0, 0]^T",
            "[0, −1, 0]^T",
            "[0, 1, 0]^T"
          ],
          "correct": 3,
          "expEn": "Using the right-hand cyclic rule n = o × a = (0, 0, −1) × (−1, 0, 0) = (0, 1, 0)^T.",
          "expAr": "باستخدام القاعدة الدائرية لليد اليمنى n = o × a ينتج [0, 1, 0]^T.",
          "level": "hard"
        },
        {
          "level": "hard",
          "q": "A candidate 3×3 orientation matrix has columns n = [0, 1, 0]ᵀ, o = [1, 0, 0]ᵀ, a = [0, 0, 1]ᵀ. Each column has unit length and all dot products are 0. Is it a VALID right-handed robot frame?",
          "qAr": "مصفوفة توجيه 3×3 أعمدتها n=[0,1,0]ᵀ و o=[1,0,0]ᵀ و a=[0,0,1]ᵀ (كلها متجهات وحدة ومتعامدة). هل تصلح كإطار يميني صحيح للروبوت؟",
          "options": [
            "Yes — unit length and orthogonality are enough",
            "Yes — because all elements are 0 or 1",
            "NO — because n × o = [0, 0, −1]ᵀ = −a (left-handed, det = −1), violating the right-hand rule n × o = +a!",
            "NO — because the scale factor w is missing"
          ],
          "correct": 2,
          "expEn": "Even if all 6 unit/orthogonality constraints pass, you MUST verify right-handedness: n × o = [0,1,0]×[1,0,0] = [0,0,−1] ≠ +a! (det(R) = −1 means a reflection/left-handed frame, invalid for rigid bodies.)",
          "expAr": "لا! رغم تحقق التعامد والوحدة، حاصل الضرب الاتجاهي n × o = [0,0,−1]ᵀ = −a (إطار يساري محددته −1) فيخالف قاعدة اليد اليمنى n × o = +a!"
        },
        {
          "level": "trap",
          "q": "What is the exact physical difference between homogeneous vectors u = [4, 6, 8, 2]ᵀ and v = [4, 6, 8, 0]ᵀ?",
          "qAr": "ما الفرق الفيزيائي الدقيق بين المتجهين المتجانسين u = [4, 6, 8, 2]ᵀ و v = [4, 6, 8, 0]ᵀ؟",
          "options": [
            "Both are invalid because w must equal 1",
            "u is the POINT (2, 3, 4) (divide by w=2), whereas v is a pure DIRECTION VECTOR (w=0, unaffected by translations!)",
            "Both represent the point (4, 6, 8)",
            "u is a direction vector and v is the point (0, 0, 0)"
          ],
          "correct": 1,
          "expEn": "For a point with scale factor w ≠ 0, divide by w: (4/2, 6/2, 8/2) = (2, 3, 4). When w = 0, it represents a direction/free vector (pure orientation, invariant to translation).",
          "expAr": "عندما w=2 نقسم عليه فنحصل على النقطة (2, 3, 4)، بينما w=0 يعني متجه اتجاه (Direction Vector) لا يتأثر بالإزاحة."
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
        "Lecture 3/Record_/Lec3 Robotics.aac (1:34:58)",
        "Kinematics.pdf (Eng. Ganna Summary, pp. 4–7 — Ex. 2.5, 2.7, 2.9, 2.10, 2.12)"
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
        },
        {
          "title": "6. 📘 Worked Textbook Examples from Kinematics.pdf (Ex. 2.5, Ex. 2.10 & Ex. 2.12 Inverse T⁻¹)",
          "titleAr": "6. 📘 أمثلة إضافية من ملخص م. جنة Kinematics.pdf (مثال 2.5 و 2.10 ومثال 2.12 لمعكوس المصفوفة T⁻¹)",
          "en": "Three classic Chapter 2 worked problems from <code>Kinematics.pdf</code> (pp. 4–7) with step-by-step verification:",
          "ar": "ثلاثة أمثلة أساسية من الكتاب في ملخص <code>Kinematics.pdf</code> (ص 4–7) مع تنبيه لأخطاء الترتيب:",
          "points": [
            {
              "head": "Example 2.5 (Pure Fixed Translation Shortcut)",
              "en": "Translating frame <code>F</code> by 4 units along <code>y</code> and 7 units along <code>z</code> uses <code>T = Trans(0, 4, 7)</code> (any unmentioned axis is 0!). Multiplying <code>T · F<sub>old</sub></code> leaves the 3×3 orientation completely unchanged and simply adds <code>(0, 4, 7)</code> to the origin: <code>(3, 1, 8) → <strong>(3, 5, 15)</strong></code>!",
              "ar": "في الإزاحة البحتة (<code>Trans(0, 4, 7)</code>): أي محور مش مذكور قيمته صفر، والمصفوفة <code>3×3</code> بتاعت التوجيه ما بتتغيرش — بس بنجمع <code>(0, 4, 7)</code> على نقطة الأصل <code>(3, 1, 8) ← (3, 5, 15)</code>!"
            },
            {
              "head": "Example 2.10 (Mixed Fixed + Moving 4-Step Chain — Exam Style!)",
              "en": "Frame <code>B</code> undergoes: <code>T₁ = Rot(x, 90°)</code> [fixed], <code>T₂ = Trans<sub>noa</sub>(0, 0, 3)</code> [moving along a], <code>T₃ = Rot(z, 90°)</code> [fixed], <code>T₄ = Trans<sub>noa</sub>(0, 5, 0)</code> [moving along o].<br>• <strong>Frame Equation:</strong> <code><strong>B<sub>new</sub> = T₃ · T₁ · B<sub>old</sub> · T₂ · T₄</strong></code> (Fixed reversed on LEFT; Moving in order on RIGHT!).<br>• <strong>Point Equation for p = (1, 5, 4)<sup>T</sup>:</strong> <code><strong>P<sub>new</sub> = T₃ · T₁ · T₂ · T₄ · P<sub>old</sub></strong></code>. <em>(Errata note on p. 6: only write <code>T<sub>B</sub>·B<sub>old</sub></code> when <code>B<sub>old</sub> = I</code>; in general keep <code>B<sub>old</sub></code> in the middle!)</em>",
              "ar": "في <strong>Example 2.10</strong>: الثابت (<code>T₁</code> ثم <code>T₃</code>) يضرب من اليسار بالعكس <code>T₃·T₁</code>، والمتحرك (<code>T₂</code> ثم <code>T₄</code>) من اليمين بالترتيب <code>T₂·T₄</code> ← فتكون <code>B_new = T₃·T₁·B_old·T₂·T₄</code> و <code>P_new = T₃·T₁·T₂·T₄·P_old</code>."
            },
            {
              "head": "Example 2.12 (Numerical Inverse Matrix T⁻¹ — Classic Exam Question!)",
              "en": "Given <code>T</code> with <code>n = [0.5, 0.866, 0]<sup>T</sup></code>, <code>o = [0, 0, 1]<sup>T</sup></code>, <code>a = [0.866, −0.5, 0]<sup>T</sup></code>, and <code>p = [3, 2, 5]<sup>T</sup></code>:<br>• Transpose the 3×3 rotation block, and compute the 4th column via 3 dot products:<br>&nbsp;&nbsp;<code>−p·n = −(3×0.5 + 2×0.866 + 0) = <strong>−3.232</strong></code><br>&nbsp;&nbsp;<code>−p·o = −(0 + 0 + 5×1) = <strong>−5</strong></code><br>&nbsp;&nbsp;<code>−p·a = −(3×0.866 + 2×(−0.5) + 0) = <strong>−1.598</strong></code><br><em>(Try it live in Calculator Tool 1 — preset <code>Book Ex. 2.12</code>!)</em>",
              "ar": "في <strong>Example 2.12</strong>: نقلب مصفوفة الدوران (Transpose) ونحسب العمود الرابع بـ 3 ضرب قياسي فقط: <code>−p·n = −3.232</code>، <code>−p·o = −5</code>، <code>−p·a = −1.598</code> (تقدر تراجعها لايف في حاسبة الأداة 1!)."
            }
          ]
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
            "Order does not matter",
            "Pre-multiplied (placed on the LEFT)",
            "Post-multiplied (placed on the RIGHT)",
            "Added together"
          ],
          "correct": 1,
          "expEn": "Transformations about fixed reference axes (x, y, z) are PRE-multiplied (stacked to the LEFT). Transformations about moving/current axes (n, o, a) are POST-multiplied (RIGHT).",
          "expAr": "التحويلات حول المحاور الثابتة (x, y, z) تُضرب من اليسار (Pre-multiply)، أما حول المحاور المتحركة (n, o, a) فتُضرب من اليمين (Post-multiply).",
          "level": "easy"
        },
        {
          "level": "medium",
          "q": "Point P = (2, 3, 4)ᵀ is attached to Frame F. Apply (1) T₁ = Rot(x, 90°) [fixed] then (2) T₂ = Trans_noa(3, 2, 1) [moving]. Following Dr. Tarek's exam rule (no manual multiplication!), what is the EXACT equation for P_new?",
          "qAr": "النقطة P = (2, 3, 4)ᵀ مرتبطة بالإطار F وتعرضت لـ: (1) T₁ = Rot(x, 90°) حول الثابت، ثم (2) T₂ = Trans_noa(3, 2, 1) حول المتحرك. ما هي المعادلة الصحيحة لـ P_new (بدون ضرب مصفوفات)؟",
          "options": [
            "P_new = T₁ · T₂ · P_old (Fixed on left, Moving on right, and 4×1 point P_old ALWAYS on the far right!)",
            "P_new = T₁ · P_old · T₂",
            "P_new = T₂ · T₁ · P_old",
            "P_new = P_old · T₁ · T₂"
          ],
          "correct": 0,
          "expEn": "Fixed T₁ goes to the LEFT (Pre), moving T₂ goes to the RIGHT (Post), and a 4×1 point vector P_old MUST stay on the far right (T₁ · P_old · T₂ is dimensionally invalid!).",
          "expAr": "التحويل الثابت T₁ على اليسار والمتحرك T₂ على اليمين، لكن النقطة P_old (4×1) تظل دائماً في أقصى اليمين (ممنوع وضعها في المنتصف لأن أبعاد المصفوفة 4×1 × 4×4 غير ممكنة!)."
        },
        {
          "level": "medium",
          "q": "Frame B is rotated 90° about the fixed z-axis, then translated by (3, 4, 5) along the fixed (x, y, z) axes. What is the resulting single transformation matrix applied to B?",
          "qAr": "دُوّر الإطار B بمقدار 90° حول محور z الثابت، ثم أُزيح بمقدار (3, 4, 5) على المحاور الثابتة. ما مصفوفة التحويل الكلية المطبقة على B؟",
          "options": [
            "Rot(z, 90°) · Trans(3, 4, 5) — 4th column is (−4, 3, 5, 1)ᵀ",
            "Rot(z, 90°)ᵀ · Trans(3, 4, 5)",
            "Trans(3, 4, 5) · Rot(z, 90°) — 4th column is (3, 4, 5, 1)ᵀ",
            "Trans(3, 4, 5) + Rot(z, 90°)"
          ],
          "correct": 2,
          "expEn": "Both transforms are about FIXED axes → PRE-multiply in reverse order: T = Trans(3,4,5) · Rot(z,90°). Translation on the left simply places (3,4,5) directly into column 4!",
          "expAr": "التحويلان حول المحاور الثابتة ← نضرب من اليسار بالترتيب العكسي: Trans(3,4,5) · Rot(z,90°)، فتظهر (3,4,5) مباشرة في العمود الرابع."
        },
        {
          "q": "A frame F undergoes: (1) T1 = Rot(y, 90°) [fixed], (2) T2 = Rot(n, 90°) [moving], (3) T3 = Trans_xyz(0,2,4) [fixed]. What is F_new?",
          "qAr": "إذا تعرض الإطار F للتحويلات: (1) T1 ثابت، (2) T2 متحرك، (3) T3 ثابت، فما معادلة F_new؟",
          "options": [
            "T1 · T2 · T3 · F_old",
            "F_old · T1 · T2 · T3",
            "T1 · T3 · F_old · T2",
            "T3 · T1 · F_old · T2"
          ],
          "correct": 3,
          "expEn": "Fixed moves T1 then T3 pre-multiply on the left (T3 · T1); moving move T2 post-multiplies on the right → F_new = T3 · T1 · F_old · T2.",
          "expAr": "الثابت يروح شمال بالترتيب العكسي (T3 · T1)، والمتحرك يروح يمين (T2)، إذن F_new = T3 · T1 · F_old · T2.",
          "level": "hard"
        },
        {
          "q": "What is the (2, 4) entry (second row, fourth column) of T⁻¹?",
          "qAr": "ما هي قيمة العنصر في الصف الثاني والعمود الرابع من معكوس المصفوفة T⁻¹؟",
          "options": [
            "−(p · a)",
            "−(p · o)",
            "−(p · n)",
            "−p_y"
          ],
          "correct": 1,
          "expEn": "The 4th column of T⁻¹ is [−(p·n), −(p·o), −(p·a), 1]^T, so row 2 is −(p·o).",
          "expAr": "العمود الرابع في المعكوس هو بالترتيب: −(p·n) ثم −(p·o) ثم −(p·a) ثم 1، إذن الصف الثاني هو −(p·o).",
          "level": "hard"
        },
        {
          "q": "A camera is mounted on Link 4. Knowing ⁴T_H, ᴴT_E, ⁴T_cam, and ᶜᵃᵐT_obj, what is ᴱT_obj?",
          "qAr": "كاميرا مثبتة على الوصلة الرابعة، ما هي معادلة ᴱT_obj لتحريك الأداة نحو الجسم؟",
          "options": [
            "(ᴴT_E)⁻¹ · (⁴T_H)⁻¹ · ⁴T_cam · ᶜᵃᵐT_obj",
            "⁴T_H · ᴴT_E · ⁴T_cam · ᶜᵃᵐT_obj",
            "ᶜᵃᵐT_obj · ⁴T_cam · (ᴴT_E)⁻¹",
            "(⁴T_H)⁻¹ · (ᴴT_E)⁻¹ · ⁴T_cam · ᶜᵃᵐT_obj"
          ],
          "correct": 0,
          "expEn": "From ⁴T_H · ᴴT_E · ᴱT_obj = ⁴T_cam · ᶜᵃᵐT_obj, left-multiply by (ᴴT_E)⁻¹(⁴T_H)⁻¹ (order reverses when inverting a product!).",
          "expAr": "لما ننقل ⁴T_H · ᴴT_E للطرف التاني بالمعكوس، الترتيب بيتعكس فتصبح (ᴴT_E)⁻¹ · (⁴T_H)⁻¹ · ⁴T_cam · ᶜᵃᵐT_obj.",
          "level": "hard"
        },
        {
          "level": "hard",
          "q": "A frame T has n = [0, 1, 0]ᵀ, o = [−1, 0, 0]ᵀ, a = [0, 0, 1]ᵀ, and origin p = [3, 5, 2]ᵀ. What is the 4th column of T⁻¹?",
          "qAr": "إطار T محاوره n=[0,1,0]ᵀ و o=[−1,0,0]ᵀ و a=[0,0,1]ᵀ ونقطة أصله p=[3,5,2]ᵀ. ما العمود الرابع للمصفوفة المعكوسة T⁻¹؟",
          "options": [
            "[−5, −3, −2, 1]ᵀ",
            "[−3, −5, −2, 1]ᵀ",
            "[+5, −3, +2, 1]ᵀ",
            "[−5, +3, −2, 1]ᵀ"
          ],
          "correct": 3,
          "expEn": "Column 4 of T⁻¹ = [−(p·n), −(p·o), −(p·a), 1]ᵀ: −(p·n) = −(5) = −5; −(p·o) = −(−3) = +3; −(p·a) = −(2) = −2 ⇒ [−5, +3, −2, 1]ᵀ!",
          "expAr": "العمود الرابع = [−(p·n), −(p·o), −(p·a), 1]ᵀ = [−5, −(−3)=+3, −2, 1]ᵀ."
        },
        {
          "q": "In the 3×3 matrix Rot(y, θ), where is the negative sine term (−sin θ) located?",
          "qAr": "في مصفوفة الدوران حول محور y المسماة Rot(y, θ)، أين تقع إشارة (−sin θ)؟",
          "options": [
            "Row 1, Column 3",
            "Row 1, Column 2",
            "Row 3, Column 1",
            "Row 2, Column 3"
          ],
          "correct": 2,
          "expEn": "Rot(y, θ) has +sin θ at (1, 3) and −sin θ at (3, 1), opposite to Rot(x) and Rot(z) which have −sin θ above the diagonal.",
          "expAr": "مصفوفة Rot(y, θ) هي الوحيدة التي تقع فيها −sin θ في الصف الثالث العمود الأول، و +sin θ في الصف الأول العمود الثالث.",
          "level": "trap"
        },
        {
          "level": "trap",
          "q": "In Dr. Tarek's Final Exam Q1 (a chain of 6 mixed fixed & moving transforms on Frame F and attached Point P), what is the EXACT structural difference between writing F_new vs. P_new?",
          "qAr": "في السؤال الأول المضمون بالفاينال (6 تحويلات مختلطة ثابتة ومتحركة على إطار F ونقطة P)، ما الفرق الجوهري بين معادلة F_new ومعادلة P_new؟",
          "options": [
            "Both F_old and P_old are placed in the middle between Pre and Post matrices",
            "F_new = Pre · F_old · Post (4×4 frame in the middle), whereas P_new = Pre · Post · P_old (4×1 point ALWAYS on the far right — write the symbolic equation & STOP!)",
            "P_new includes ONLY fixed (Pre) matrices and drops moving (Post) matrices",
            "You must manually multiply all six 4×4 matrices numerically to get full marks"
          ],
          "correct": 1,
          "expEn": "Dr. Tarek explicitly stated in Lec 3: 'I am testing Robotics, not manual matrix multiplication!' Write each 4×4 matrix cleanly, write F_new = Pre · F_old · Post and P_new = Pre · Post · P_old, and STOP!",
          "expAr": "قال د. طارق نصاً في المحاضرة 3: «أنا مش بامتحنك إزاي تضرب مصفوفة، بامتحنك روبوتكس!» — اكتب كل مصفوفة 4×4 ثم المعادلتين F_new = Pre·F_old·Post و P_new = Pre·Post·P_old وخلاص!"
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
        "Lecture 4 Mid1/Record_/Lec4 Robotics.aac (59:32)",
        "الزتونه 🫒 (1).pdf (pp. 22–27 — IK Worked Examples)",
        "اسئلة على inverse kanimatics.pdf (Examples 2.14–2.16 & Cylindrical Exam Q)",
        "Kinematics.pdf (Eng. Ganna Summary, pp. 8–11 — Ex. 2.14–2.16, ASTC Quadrant Rule & 6 Combinations)"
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
        },
        {
          "title": "5. 🎯 Part 2 Exam Quick Rules (ch.2 pp. 6–8 & Al-Zatona pp. 22–27)",
          "titleAr": "5. 🎯 خلاصة قواعد امتحان الجزء الثاني للكينيمايتكا العكسية (من ch.2 والزيتونة)",
          "en": "Four high-frequency exam rules highlighted across <code>ch.2(روبوتات صناعيه1).pdf</code> (pp. 6–8), <code>الزتونه 🫒</code> (pp. 22–27), and Past Exams 2024–2026:",
          "ar": "أربع قواعد ذهبية متكررة في امتحانات 2024–2026 ومشروحة بوضوح في ملخص ch.2 (من صفحة 6) والزيتونة (من صفحة 22):",
          "points": [
            {
              "head": "1) Radius r is ALWAYS Positive (r > 0) — Quadrant Check!",
              "en": "In both Cylindrical and Spherical robots, link extension <code>r</code> is physically positive (<code>r &gt; 0</code>). Never put a negative value for <code>r</code>! Instead, use the signs of <code>p<sub>x</sub> = rCα</code> and <code>p<sub>y</sub> = rSα</code> to pick the exact quadrant of <code>α</code> (rejecting the <code>+180°</code> wrong branch).",
              "ar": "الطول <code>r</code> دائماً موجب! لو الإحداثي سالب ما تحطش <code>r</code> سالبة؛ اختار الربع الصح للزاوية <code>α</code> حسب إشارات <code>cos α</code> و <code>sin α</code> وارفض الزاوية المخالفة."
            },
            {
              "head": "2) Orientation Restoration (Post-Multiply!)",
              "en": "Cylindrical and Spherical motions rotate the hand frame away from the Universe axes <code>(x,y,z)</code>. To realign the hand frame parallel to <code>(x,y,z)</code> while keeping the same origin, <strong>POST-multiply</strong> by the reverse local rotations:<br>• <strong>Cylindrical:</strong> <code>T<sub>cyl</sub>(r, α, ℓ) · Rot(a, −α)</code><br>• <strong>Spherical:</strong> <code>T<sub>sph</sub>(r, β, γ) · Rot(o, −β) · Rot(a, −γ)</code>",
              "ar": "حركة الروبوت الأسطواني والكروي بتلف محاور اليد عن المحاور الأساسية؛ عشان ترجع محاور اليد موازية لـ <code>(x,y,z)</code> اضرب <strong>من اليمين (Post-multiply)</strong> في عكس الدوران حول المحاور المحلية: للأسطواني <code>Rot(a, −α)</code> وللكروي <code>Rot(o, −β)·Rot(a, −γ)</code>."
            },
            {
              "head": "3) Spherical IK ALWAYS Gives 2 Position Branches (±β)!",
              "en": "From <code>rCβ = p<sub>z</sub></code> you know the sign of <code>Cβ</code> (if <code>p<sub>z</sub> &gt; 0</code> ⇒ β in Q1/Q4; if <code>p<sub>z</sub> &lt; 0</code> like <code>(1, 2, −3)</code> ⇒ β in Q2/Q3!), while <code>tan γ = p<sub>y</sub>/p<sub>x</sub></code> gives TWO angles 180° apart (<code>γ<sub>1</sub></code> and <code>γ<sub>2</sub> = γ<sub>1</sub> ± 180°</code>), yielding TWO valid <code>(r, β, γ)</code> tuples that reach the exact same point (only one matches a desired orientation).",
              "ar": "في الكروي دايماً فيه <strong>حلّين للموضع</strong> (زاويتين لـ γ بينهم 180°، وكل واحدة بتدي إشارة معاكسة لـ <code>Sβ</code> فبالتالي زاويتين لـ β). وخلي بالك لو <code>p<sub>z</sub></code> سالب (زي <code>(1, 2, −3)</code>) يبقى <code>Cβ &lt; 0</code> يعني β في الربع التاني أو التالت (<code>±143.3°</code> مش <code>±36.7°</code>)!"
            },
            {
              "head": "4) Beware Circulated Handwritten Sheet Typo on (1, −1, 2)",
              "en": "In <code>اسئلة على inverse kanimatics.pdf</code> (p. 3), the printed exam asks for <code>(1, −1, 2)</code>, but the handwritten solution accidentally substituted <code>x = 3</code>. True solution for <code>(1, −1, 2)</code>: <code>r = √2 ≈ 1.414</code>, <code>α = −45°</code> (or <code>315°</code>, Q4 — reject <code>135°</code>), <code>ℓ = 2</code>.",
              "ar": "تنبيه مهم على ملف «أسئلة على inverse kinematics» صفحة 3: السؤال المطبوع طالب <code>(1, −1, 2)</code> لكن الحل اليدوي عوّض غلط بـ <code>x = 3</code>! الحل الصحيح هو <code>r = √2 ≈ 1.414</code>، <code>α = −45°</code> (أو <code>315°</code>)، <code>ℓ = 2</code>."
            },
            {
              "head": "5) 6 Total 6-DOF Combinations (3 Position × 2 Orientation) & Euler Slide Typo Alert (Kinematics.pdf pp. 9–11)",
              "en": "• <strong>6 Standard 6-DOF Combinations:</strong> Combine any of the <strong>3 Position</strong> designs (Cartesian, Cylindrical, Spherical) with either of the <strong>2 Orientation</strong> wrists (RPY or Euler): <code>^R T<sub>H</sub> = T<sub>pos</sub> · T<sub>orient</sub></code> (e.g., <code>T<sub>sph</sub> · RPY</code> or <code>T<sub>cart</sub> · Euler</code>).<br>• <strong>ASTC Quick Quadrant Rule (p. 9):</strong> When solving Cylindrical IK with <code>r &gt; 0</code>, list the two quadrants matching the sign of <code>cos α</code> and the two matching <code>sin α</code> — the <strong>common quadrant</strong> is the unique angle!<br>• <strong>⚠️ Printed Slide Typo on Kinematics.pdf p. 11:</strong> The printed line wrote <code>Euler = Rot(a,φ)·Rot(o,θ)·Rot(n,ψ)</code> by typo right below <code>T₃ = Rot(a,ψ)</code>! Always remember: <strong>Euler = <code>a → o → a</code></strong> (NEVER <code>n</code>!).",
              "ar": "• <strong>الـ 6 احتمالات لتكوين روبوت 6-DOF:</strong> بنضرب أي نوع من الـ <strong>3 للموضع</strong> (Cartesian/Cylindrical/Spherical) × أي نوع من الـ <strong>2 للتوجيه</strong> (RPY/Euler) ← <code>3 × 2 = 6</code>!<br>• <strong>قاعدة الأرباع (كل / جا / ظا / جتا):</strong> في الأسطواني حدد ربعين إشارة <code>cos α</code> وربعين إشارة <code>sin α</code>، فالربع المشترك بينهم هو الحل الوحيد.<br>• <strong>⚠️ تنبيه غلطة مطبعية في سلايد Kinematics.pdf ص 11:</strong> السطر المطبوع كتب <code>Rot(n, ψ)</code> بالغلط في معادلة Euler — الصح دايماً <strong><code>Euler = a → o → a</code></strong>!"
            }
          ]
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
            "Current moving axes (n, o, a)",
            "Base axes",
            "Only the z-axis",
            "Fixed world axes (x, y, z)"
          ],
          "correct": 0,
          "expEn": "Rotations about fixed axes revolve the frame origin around the world origin, changing position. Post-multiplying moving-axis (n, o, a) rotations keeps the origin fixed.",
          "expAr": "الدوران حول المحاور الثابتة هيحرك نقطة الأصل معاه، أما الدوران حول المحاور المتحركة (n, o, a) فبيلف اليد في مكانها بدون تغيير موقعها.",
          "level": "medium"
        },
        {
          "q": "What is the exact sequence of moving-axis rotations in Euler(φ, θ, ψ) angles?",
          "qAr": "ما هو الترتيب الصحيح للدورانات في زوايا Euler(φ, θ, ψ)؟",
          "options": [
            "Rot(a, φ) · Rot(o, θ) · Rot(n, ψ)",
            "Rot(x, φ) · Rot(y, θ) · Rot(z, ψ)",
            "Rot(a, φ) · Rot(o, θ) · Rot(a, ψ)",
            "Rot(n, φ) · Rot(o, θ) · Rot(a, ψ)"
          ],
          "correct": 2,
          "expEn": "Euler angles rotate about a → o → a: Rot(a, φ) · Rot(o, θ) · Rot(a, ψ). (RPY is a → o → n.)",
          "expAr": "زوايا Euler هي بالترتيب a ثم o ثم a مرة أخرى: Rot(a, φ)·Rot(o, θ)·Rot(a, ψ)، بينما RPY هي a ثم o ثم n.",
          "level": "medium"
        },
        {
          "level": "medium",
          "q": "A Cylindrical robot moves to target (−1, −1, 5) with r > 0. What are (r, α, l)?",
          "qAr": "روبوت أسطواني يتحرك للنقطة (−1, −1, 5) بشرط r > 0. ما قيم (r, α, l) الصحيحة؟",
          "options": [
            "r = √2, α = 135°, l = −5",
            "r = √2, α = 225° (or −135°), l = 5",
            "r = 2, α = −45°, l = 5",
            "r = √2, α = 45°, l = 5"
          ],
          "correct": 1,
          "expEn": "Both p_x = −1 < 0 and p_y = −1 < 0 ⇒ Quadrant III! r = √(1+1) = √2, α = atan2(−1, −1) = 225° (or −135°), l = p_z = 5. (Writing 45° is the classic Q1 calculator trap!)",
          "expAr": "كلا الإحداثيين سالبان ⇐ الربع الثالث (Q3)! إذن α = 180° + 45° = 225°، وr = √2 وl = 5."
        },
        {
          "q": "What sequence of rotations restores the orientation of a Spherical robot frame T_sph(r, β, γ) back to parallel with the reference frame?",
          "qAr": "ما هي سلسلة الدورانات التي تعيد توجيه الروبوت الكروي ليصبح موازياً للإطار المرجعي بدون تغيير موقعه؟",
          "options": [
            "T_sph · Rot(a, −γ) only",
            "Rot(z, −γ)·Rot(y, −β) pre-multiplied",
            "T_sph · Rot(n, −β) · Rot(o, −γ)",
            "T_sph · Rot(o, −β) · Rot(a, −γ) post-multiplied"
          ],
          "correct": 3,
          "expEn": "Post-multiplying T_sph by Rot(o, −β) then Rot(a, −γ) cancels the y and z rotations while leaving the position vector unchanged.",
          "expAr": "نضرب من اليمين (محاور متحركة) في Rot(o, −β) ثم Rot(a, −γ) فتلغي الدورانات دون تغيير موقع اليد.",
          "level": "hard"
        },
        {
          "q": "By inspection of a 4×4 matrix ^R T_H, which element MUST be 0 if a 3-axis Spherical robot can achieve that exact pose?",
          "qAr": "بمجرد النظر لمصفوفة 4×4، أي عنصر يجب أن يساوي صفر حتى يستطيع روبوت كروي 3 محاور تحقيق نفس الوضع؟",
          "options": [
            "Element (3, 2)",
            "Element (2, 1)",
            "Element (3, 3)",
            "Element (1, 2)"
          ],
          "correct": 0,
          "expEn": "In T_sph(r, β, γ), element (3, 2) = o_z is identically 0! (See Sheet Problem 2.28-b.)",
          "expAr": "في مصفوفة الروبوت الكروي T_sph العنصر في الصف الثالث العمود الثاني (o_z) يساوي صفر دائماً.",
          "level": "hard"
        },
        {
          "level": "hard",
          "q": "In RPY(φ_a, φ_o, φ_n) inverse kinematics, what happens mathematically when cos(φ_o) = 0 (i.e., φ_o = ±90°, Gimbal Lock)?",
          "qAr": "في الكينماتيكا العكسية لزوايا RPY، ماذا يحدث رياضياً عندما cos(φ_o) = 0 (أي φ_o = ±90° — حالة Gimbal Lock)؟",
          "options": [
            "The 4th column becomes non-zero",
            "The robot explodes",
            "r becomes negative",
            "φ_a and φ_n axes align so tan(φ_a) = 0/0 becomes degenerate — only the sum/difference (φ_a ± φ_n) is uniquely determined (choose one arbitrarily, e.g., φ_a = 0, and solve for the other)"
          ],
          "correct": 3,
          "expEn": "At pitch φ_o = ±90°, Roll and Yaw axes align (singularity/gimbal lock), giving infinitely many solutions for (φ_a, φ_n) with a fixed sum/difference; set φ_a = 0 and solve for φ_n.",
          "expAr": "عند Pitch = ±90° ينطبق محورا Roll وYaw (حالة شاذة / Singularity) فيكون هناك عدد لا نهائي من الحلول؛ نثبت إحدى الزاويتين (مثلاً φ_a = 0) ونحسب الأخرى."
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
          "expAr": "ℓ = 2، و r = √(1+1) = 1.414، وبما أن x موجبة و y سالبة (الربع الرابع) فإن α = −45° ونرفض 135°.",
          "level": "trap"
        },
        {
          "q": "For a spherical robot moving to (1, 2, −3), what is r and which quadrant is β in (for r > 0, sin β > 0)?",
          "qAr": "لروبوت كروي يتحرك للنقطة (1, 2, −3)، ما قيمة r وفي أي ربع تقع الزاوية β؟",
          "options": [
            "r = √5, β = 90°",
            "r = √14 ≈ 3.742, β ≈ 36.7° (Quadrant I)",
            "r = √14 ≈ 3.742, β ≈ 143.3° (Quadrant II)",
            "r = 6, β = 36.7° (Quadrant I)"
          ],
          "correct": 2,
          "expEn": "r = √(1² + 2² + (−3)²) = √14 ≈ 3.7417. Since p_z = r cos β = −3 < 0, cos β < 0 so β = cos⁻¹(−3/√14) ≈ 143.3° (Quadrant II)!",
          "expAr": "r = √14 ≈ 3.742، وبما أن p_z = −3 سالبة إذن cos β سالبة، فتقع β في الربع الثاني وقيمتها 143.3°.",
          "level": "trap"
        },
        {
          "level": "trap",
          "q": "For Spherical IK targeting (1, 2, −3), a student computes β = tan⁻¹(√5 / −3) on their calculator and writes β = −36.70° with γ = 63.43° and r = √14. Why does this FAIL?",
          "qAr": "في مسألة الكروي للنقطة (1, 2, −3)، حسب طالب β = tan⁻¹(√5 / −3) = −36.70° مع γ = 63.43° و r = √14. لماذا هذا الحل خاطئ؟",
          "options": [
            "Because γ should be negative",
            "Because r·cos(−36.70°) = +3 instead of −3! Since sin(β) > 0 and cos(β) < 0, β MUST be in Quadrant II: 180° − 36.70° = 143.30°",
            "Because spherical robots cannot have negative z",
            "Because r should be 14 instead of √14"
          ],
          "correct": 1,
          "expEn": "Classic Q2 calculator trap! Always verify p_z = r cos(β): cos(−36.7°) > 0 gives +3, NOT −3! Using cos⁻¹(−3/√14) or adding 180° gives the exact Q2 angle β = 143.30°.",
          "expAr": "فخ شهير! عند التعويض بـ −36.7° يكون r·cos(β) = +3 وليس −3! لأن الجيب موجب وجيب التمام سالب فـ β في الربع الثاني = 143.30°."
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
        },
        {
          "title": "5. 🎯 Resolver (sin θ / cos θ) & Gray-to-Binary XOR Conversion Rule",
          "titleAr": "5. 🎯 الـ Resolver وقانون التحويل السريع من Gray Code إلى Binary بالـ XOR",
          "en": "Two classic Ch. 9 details that show up in MCQs and short-answer problems:",
          "ar": "نقطتان مهمتان جداً من شابتر 9 للـ MCQ والمسائل القصيرة:",
          "points": [
            {
              "head": "Resolver (§9.2.3 — Rotary LVDT Equivalent)",
              "en": "An analog rotary position sensor operating like a rotary LVDT: the rotating shaft (rotor) carries the primary AC winding, while the stationary housing (stator) has <strong>two secondary windings offset by 90°</strong>. Induced output voltages are directly proportional to <strong><code>sin θ</code></strong> and <strong><code>cos θ</code></strong> — ideal when trig functions of shaft angle are needed directly!",
              "ar": "حساس زاوية تناظري يشبه الـ LVDT لكن للدوران: العمود الدوّار يحمل الملف الابتدائي (AC) والجزء الثابت يحمل <strong>ملفين ثانويين بينهم 90°</strong>، فيخرج إشارتين متناسبتين مع <strong><code>sin θ</code></strong> و <strong><code>cos θ</code></strong> مباشرة!"
            },
            {
              "head": "Gray Code → Natural Binary (Step-by-Step XOR Chain)",
              "en": "1) Copy the MSB directly: <code>B<sub>msb</sub> = G<sub>msb</sub></code>.<br>2) Each next binary bit is XOR of the previous binary bit and current Gray bit: <code><strong>B<sub>i</sub> = B<sub>i+1</sub> ⊕ G<sub>i</sub></strong></code>.<br>• <em>Example:</em> 4-bit Gray <code>1011</code> ⇒ <code>B₃ = 1</code>, <code>B₂ = 1⊕0 = 1</code>, <code>B₁ = 1⊕1 = 0</code>, <code>B₀ = 0⊕1 = 1</code> ⇒ <code><strong>1101₂ = 13</strong></code> (angle sector: <code>13×22.5°</code> to <code>14×22.5° = 292.5°–315°</code>).",
              "ar": "للتحويل من Gray إلى Binary: أول بت من الشمال ينزل كما هو (<code>B₃ = G₃</code>)، وكل بت بعده = <code>XOR</code> بين البت الثنائي السابق وبت الجراي الحالي (<code>B_i = B_{i+1} ⊕ G_i</code>). مثال: Gray <code>1011</code> ← Binary <code>1101 = 13</code>!"
            }
          ]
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
          "q": "Why is Gray code used instead of Natural Binary on absolute encoder code disks?",
          "qAr": "لماذا يُستخدم كود جراي (Gray Code) بدلاً من الثنائي الطبيعي في أقراص الإنكودر المطلق؟",
          "options": [
            "Only ONE bit changes between adjacent sectors, limiting max transition error to 1 count",
            "It needs no photodetectors",
            "It requires fewer tracks",
            "It outputs analog voltage"
          ],
          "correct": 0,
          "expEn": "In Natural Binary, multiple bits flip simultaneously (e.g. 0111→1000), risking huge misalignment errors. Gray code changes only 1 bit per step.",
          "expAr": "لأن في كود جراي بت واحد فقط يتغير بين كل قطاعين متجاورين، مما يحصر أقصى خطأ قراءة عند الحافة في خطوة واحدة فقط (1 count).",
          "level": "easy"
        },
        {
          "q": "In an LVDT, what is the recommended minimum primary excitation frequency relative to the maximum frequency of core motion?",
          "qAr": "في حساس الـ LVDT، ما هو الحد الأدنى الموصى به لتردد الإثارة بالنسبة لأقصى تردد لحركة القلب؟",
          "options": [
            "At least 2×",
            "Equal (1×)",
            "At least 100×",
            "At least 10×"
          ],
          "correct": 3,
          "expEn": "The primary excitation frequency should be at least 10 times the maximum expected frequency of core motion (f_ex ≥ 10 f_core,max) so the LPF can cleanly separate carrier ripples from motion.",
          "expAr": "يجب أن يكون تردد الإثارة أكبر من أو يساوي 10 أضعاف أقصى تردد لحركة القلب الحديدي حتى يستطيع فلتر RC فصل الإشارة بنجاح.",
          "level": "medium"
        },
        {
          "q": "What is the angular resolution of an 8-bit absolute optical encoder?",
          "qAr": "ما هي دقة التمييز الزاوي (Angular Resolution) لإنكودر مطلق 8-bit؟",
          "options": [
            "0.35°",
            "1.406°",
            "45°",
            "22.5°"
          ],
          "correct": 1,
          "expEn": "Resolution = 360° / 2^N = 360° / 2^8 = 360° / 256 = 1.40625°.",
          "expAr": "القانون هو 360° / 2^N = 360 / 256 = 1.406 درجة.",
          "level": "medium"
        },
        {
          "q": "In an incremental quadrature encoder, what is the phase shift between Channel A and Channel B, and how much resolution does 4X decoding provide?",
          "qAr": "ما فرق الطور بين القناة A والقناة B في الإنكودر التزايدي، وما فائدة فك التشفير 4X؟",
          "options": [
            "45°; 8 pulses per cycle",
            "0°; same pulses",
            "90° (¼ cycle); 4 pulses per cycle (every rising & falling edge of A and B)",
            "180° (½ cycle); 2× pulses"
          ],
          "correct": 2,
          "expEn": "Channels A and B are 90° (¼ cycle) out of phase. 4X decoding triggers on every positive and negative edge of both A and B, quadrupling effective resolution.",
          "expAr": "فرق الطور ربع دورة (90°)، وفك التشفير 4X يعدّ كل حافة صاعدة وهابطة في القناتين A و B معاً فيضاعف الدقة 4 مرات.",
          "level": "medium"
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
          "expAr": "الإنكودر المطلق يعرف مكانه فوراً عند عودة الكهرباء، أما التزايدي فينسى موقعه ويحتاج يرجع لنقطة البداية (Homing) باستخدام Limit Switch.",
          "level": "medium"
        },
        {
          "level": "medium",
          "q": "What hardware circuit is placed between a mechanical limit switch and a digital input to eliminate contact bounce spikes cleanly?",
          "qAr": "ما الدائرة الإلكترونية المستخدمة مع مفتاح الحد الميكانيكي (Limit Switch) للتخلص من ارتداد التلامس (Contact Bounce)؟",
          "options": [
            "A step-up transformer",
            "An LVDT demodulator",
            "An RC low-pass filter paired with a Schmitt Trigger (or SR Latch)",
            "A Wheatstone Bridge"
          ],
          "correct": 2,
          "expEn": "Mechanical switches bounce for several milliseconds; an RC filter + Schmitt Trigger (hysteresis) or an SR latch cleanly debounces the digital transition (Ch. 9).",
          "expAr": "فلتر RC مع Schmitt Trigger (أو SR Latch) لإزالة نبضات الارتداد الميكانيكي (Debouncing)."
        },
        {
          "q": "Convert the 4-bit Gray code G = 1101 to Natural Binary using B_i = B_{i+1} ⊕ G_i.",
          "qAr": "حوّل كود جراي رباعي البت G = 1101 إلى ثنائي طبيعي (Natural Binary):",
          "options": [
            "1001 (Decimal 9)",
            "1110 (Decimal 14)",
            "1010 (Decimal 10)",
            "1101 (Decimal 13)"
          ],
          "correct": 0,
          "expEn": "B3 = G3 = 1; B2 = 1 ⊕ 1 = 0; B1 = 0 ⊕ 0 = 0; B0 = 0 ⊕ 1 = 1 → Binary = 1001 (= 9, matches Table 9.1!).",
          "expAr": "ننزل أول بت B3=1، ثم نعمل XOR متتالي: 1⊕1=0، 0⊕0=0، 0⊕1=1، الناتج 1001 (رقم 9).",
          "level": "hard"
        },
        {
          "level": "hard",
          "q": "Convert the 4-bit Natural Binary number B = 1011₂ into 4-bit Gray Code using G_i = B_{i+1} ⊕ B_i (with MSB G_3 = B_3).",
          "qAr": "حوّل الرقم الثنائي الطبيعي B = 1011₂ (4 بت) إلى كود جراي (Gray Code) باستخدام G_i = B_{i+1} ⊕ B_i.",
          "options": [
            "0110",
            "1001",
            "1101",
            "1110"
          ],
          "correct": 3,
          "expEn": "G₃ = B₃ = 1; G₂ = B₃⊕B₂ = 1⊕0 = 1; G₁ = B₂⊕B₁ = 0⊕1 = 1; G₀ = B₁⊕B₀ = 1⊕1 = 0 ⇒ Gray = 1110!",
          "expAr": "G₃=1، G₂=1⊕0=1، G₁=0⊕1=1، G₀=1⊕1=0 ⇐ الناتج 1110."
        },
        {
          "level": "trap",
          "q": "When the ferromagnetic core of an LVDT moves past the central NULL position from +x to −x, what happens to the AC secondary output voltage V_out?",
          "qAr": "عندما يتحرك القلب الحديدي للـ LVDT عابراً نقطة الصفر (Null) من +x إلى −x، ماذا يحدث لإشارة الخرج المترددة V_out؟",
          "options": [
            "Its frequency doubles",
            "Its amplitude increases linearly again with |x|, while its PHASE reverses by 180° (requiring a phase-sensitive demodulator to tell +x from −x!)",
            "Its amplitude stays zero for all negative x",
            "It automatically converts to Gray code"
          ],
          "correct": 1,
          "expEn": "Raw AC amplitude is identical at +x and −x! Only the 180° phase flip distinguishes direction, which is why a phase-sensitive demodulator is essential for signed DC output.",
          "expAr": "السعة تزداد خطياً مع |x| في الاتجاهين، والفرق الوحيد هو انقلاب الطور بزاوية 180° — لذا نحتاج Phase-Sensitive Demodulator لمعرفة الاتجاه!"
        }
      ]
    },
    {
      "id": "lec6",
      "kind": "lecture",
      "badge": "Lecture 6 · Ch. 9 Part 2",
      "shortTitle": "Lec 6: Sensors II — Strain Gages & Bridge",
      "shortTitleAr": "م6: الحساسات 2 (Strain Gage والقنطرة)",
      "title": "Lecture 6: Robot Sensors II — Strain Gages, Resistance Factors (R = ρL/A) & Wheatstone Bridge Compensation",
      "titleAr": "المحاضرة السادسة: الحساسات (الجزء الثاني) — Strain Gage وعوامل مقاومتها وقنطرة ويتستون (Dummy Gauge و 3-Wire)",
      "summary": "ONLY the required Ch. 9 Part 2 topics: What is a Strain Gage & its uses, Resistance factors (R = ρL/A), False reading causes (Temperature & Leadwires) & Drawings to fix them (Adjacent Dummy Gauge + 3-Wire). Middle derivations/rosettes/pressure-vessel formulas SKIPPED!",
      "summaryAr": "المطلوب فقط من شابتر 9 الجزء التاني: يعني إيه Strain Gage واستخدامها، العوامل اللي بتغير مقاومتها (R=ρL/A)، أسباب القراءات الغلط وعلاجها بالرسم (Dummy Gauge في الذراع المجاور + 3-Wire) — بدون القوانين والإثباتات الملغية!",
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
        "Wheatstone bridge",
        "dummy gage",
        "3-wire",
        "pressure vessel"
      ],
      "blocks": [
        {
          "title": "🎯 Exact Ch. 9 Required Exam Checklist (ONLY These 10 Points — Middle Formulas Skipped!)",
          "titleAr": "🎯 المطلوب بالضبط في شابتر 9 للفاينال (الـ 10 نقط دول بس — والقوانين اللي في النص اتعملها Skip!)",
          "en": "Confirmed scope for Chapter 9 (both MCQs and possible Essay/Drawing questions like the quiz):",
          "ar": "الخلاصة المؤكدة للـ 10 نقط المطلوبين فقط في شابتر 9 (والقوانين والإثباتات اللي في النص الدكتور كان بيعمل لها Skip):",
          "table": {
            "headers": [
              "#",
              "Required Ch. 9 Topic",
              "Model Exam Answer (EN)",
              "الإجابة المختصرة بالعربي"
            ],
            "rows": [
              [
                "1",
                "<strong>What is a Sensor?</strong>",
                "Device that measures a physical quantity (position, force, temp) and converts it into a readable electrical signal.",
                "جهاز يقيس كمية فيزيائية (موضع، قوة، حرارة) ويحولها لإشارة كهربية يفهمها المعالج."
              ],
              [
                "2",
                "<strong>Proximity Sensors vs. Switches</strong>",
                "<strong>Proximity:</strong> NON-contact detection (inductive/capacitive/optical/magnetic) — no wear. <strong>Switch:</strong> mechanical contact opens/closes circuit.",
                "الـ Proximity بيحس عن بُعد <strong>بدون تلامس</strong> (مفيش تآكل)، أما الـ Switch فـ <strong>تلامس ميكانيكي</strong> يفتح/يقفل الدائرة."
              ],
              [
                "3",
                "<strong>Types of Switches</strong>",
                "Limit switches (end-of-travel), Microswitches, Reed switches (magnetic), Optical/Photoelectric switches; configurations: NO, NC, SPDT.",
                "Limit switches، Microswitches، Reed (مغناطيسي)، Optical؛ وأوضاعها NO (مفتوح طبيعياً) و NC (مغلق طبيعياً)."
              ],
              [
                "4",
                "<strong>Potentiometer &amp; Uses</strong>",
                "Analog variable resistor (voltage divider) with sliding wiper; measures <strong>linear or rotary joint position/angle</strong> (cheap, simple, suffers wear).",
                "مقاومة متغيرة (مجزئ جهد) بمؤشر منزلق؛ تُستخدم لقياس <strong>موضع أو زاوية المفصل</strong> (رخيصة لكنها تتآكل بالاحتكاك)."
              ],
              [
                "5",
                "<strong>LVDT &amp; 3 Core States</strong>",
                "1 AC primary + 2 series-opposing secondaries + movable iron core. <strong>Center (Null):</strong> V_out = 0. <strong>Right (+x):</strong> V_out ∝ +x (0° phase). <strong>Left (−x):</strong> V_out ∝ |x| with <strong>180° phase shift</strong> (demodulator detects sign).",
                "ملف ابتدائي AC + ملفين ثانويين متعاكسين + قلب حديدي: <strong>المنتصف:</strong> الخرج = 0؛ <strong>يمين:</strong> خرج يتناسب مع الإزاحة (طور 0°)؛ <strong>شمال:</strong> نفس المقدار لكن <strong>فرق طور 180°</strong> (يكشفه الـ Demodulator)."
              ],
              [
                "6",
                "<strong>Absolute Optical Encoder</strong>",
                "Disk with <code>N</code> concentric coded tracks; outputs unique digital word per angle; remembers position after power-off. Problem: multi-bit binary transition glitch → solved by <strong>Gray Code</strong>.",
                "قرص به N مسار يعطي كود رقمي فريد لكل زاوية ويحتفظ بمكانه عند فصل الكهرباء؛ مشكلته تغير أكتر من بت معاً وحلها <strong>Gray Code</strong>."
              ],
              [
                "7",
                "<strong>Incremental Encoder</strong>",
                "Outputs pulse train as shaft rotates (channels A &amp; B offset by 90° for direction + Z index); loses absolute position on power-off (needs homing).",
                "يخرج نبضات مع الدوران (قناتين A و B بفرق 90° لتحديد الاتجاه + Z)؛ يفقد مكانه عند فصل الكهرباء ويحتاج Homing."
              ],
              [
                "8",
                "<strong>Resolution (Both!)</strong>",
                "<strong>Absolute (N tracks):</strong> <code>2^N</code> positions ⇒ <code>360° / 2^N</code> (e.g., 6 tracks = 64 pos = <code>5.625°</code>). <strong>Incremental (M PPR):</strong> <code>360°/M</code> (1X) or <code>360°/(4M)</code> (4X quadrature).",
                "<strong>المطلق (N مسار):</strong> <code>360°/2^N</code> (6 مسارات = 64 موضع = 5.625°). <strong>التزايدي:</strong> <code>360°/M</code> (1X) أو <code>360°/(4M)</code> في وضع 4X."
              ],
              [
                "9",
                "<strong>Strain Gage &amp; Resistance Factors</strong>",
                "Bonded foil/wire whose resistance changes under mechanical strain (used to measure force, torque, load). Formula <strong><code>R = ρL/A</code></strong>: depends on Length <code>L</code>, Area <code>A</code>, and Resistivity <code>ρ</code>.",
                "شريحة/سلك تتغير مقاومتها مع الشد والضغط لقياس القوة والعزم والإجهاد؛ تتأثر مقاومتها بـ <code>R = ρL/A</code> (الطول والمساحة والمقاومة النوعية)."
              ],
              [
                "10",
                "<strong>False Readings &amp; Fixes (Drawings!)</strong>",
                "1) <strong>Temperature</strong> (thermal resistance + expansion) → Fix: <strong>Dummy Gauge (R₂)</strong> unloaded, same material/temp in an <strong>ADJACENT Wheatstone arm</strong>!<br>2) <strong>Long Leadwires</strong> → Fix: <strong>3-Wire Connection</strong> (balances lead resistance in adjacent arms!).",
                "1) <strong>الحرارة:</strong> نلغيها بـ <strong>Dummy Gauge</strong> على قطعة غير محمّلة من نفس المادة في <strong>الذراع المجاور</strong> بالقنطرة!<br>2) <strong>مقاومة الأسلاك الطويلة:</strong> نلغيها بتوصيلة <strong>3-Wire</strong>!"
              ]
            ]
          },
          "diagram": {
            "svg": "<svg viewBox=\"0 0 650 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"3-Wire Strain Gage Leadwire Temperature Compensation Diagram\">\n  <style>\n    .w{stroke:#2563eb;stroke-width:2.2;fill:none}\n    .lw{stroke:#dc2626;stroke-width:2.2;stroke-dasharray:5 3;fill:none}\n    .b{stroke:#0d9488;stroke-width:2.2;fill:var(--surface,#fff)}\n    .r{stroke:#64748b;stroke-width:2;fill:var(--surface,#fff)}\n    .t{font:700 11.5px Inter,sans-serif;fill:currentColor}\n    .s{font:600 10px Inter,sans-serif;fill:#64748b}\n    .red{font:700 10.5px Inter,sans-serif;fill:#dc2626}\n  </style>\n  <text x=\"325\" y=\"18\" text-anchor=\"middle\" class=\"t\">3-Wire Strain Gage Hookup (Leadwire Temperature Compensation)</text>\n  <!-- Remote Active Gage on left -->\n  <rect x=\"26\" y=\"76\" width=\"110\" height=\"68\" rx=\"8\" class=\"b\"/>\n  <text x=\"81\" y=\"105\" text-anchor=\"middle\" class=\"t\" style=\"fill:#0d9488\">Active Gage R₁</text>\n  <text x=\"81\" y=\"122\" text-anchor=\"middle\" class=\"s\">(Remote Specimen)</text>\n  <!-- 3 Long Leadwires -->\n  <line x1=\"136\" y1=\"88\" x2=\"295\" y2=\"52\" class=\"lw\"/>\n  <text x=\"208\" y=\"59\" text-anchor=\"middle\" class=\"red\">Wire 1 (R_L1) → Arm 1</text>\n  <line x1=\"136\" y1=\"110\" x2=\"295\" y2=\"110\" class=\"w\"/>\n  <text x=\"214\" y=\"103\" text-anchor=\"middle\" class=\"s\">Wire 2 (Meter Lead — I ≈ 0)</text>\n  <line x1=\"136\" y1=\"132\" x2=\"295\" y2=\"168\" class=\"lw\"/>\n  <text x=\"208\" y=\"170\" text-anchor=\"middle\" class=\"red\">Wire 3 (R_L3) → Arm 2</text>\n  <!-- Bridge on right -->\n  <line x1=\"295\" y1=\"52\" x2=\"420\" y2=\"38\" class=\"w\"/>\n  <line x1=\"420\" y1=\"38\" x2=\"545\" y2=\"110\" class=\"w\"/>\n  <line x1=\"545\" y1=\"110\" x2=\"420\" y2=\"182\" class=\"w\"/>\n  <line x1=\"295\" y1=\"168\" x2=\"420\" y2=\"182\" class=\"w\"/>\n  <rect x=\"330\" y=\"158\" width=\"66\" height=\"24\" rx=\"5\" class=\"r\"/>\n  <text x=\"363\" y=\"174\" text-anchor=\"middle\" class=\"t\">R₂</text>\n  <rect x=\"462\" y=\"56\" width=\"66\" height=\"24\" rx=\"5\" class=\"r\"/>\n  <text x=\"495\" y=\"72\" text-anchor=\"middle\" class=\"t\">R₃</text>\n  <rect x=\"462\" y=\"138\" width=\"66\" height=\"24\" rx=\"5\" class=\"r\"/>\n  <text x=\"495\" y=\"154\" text-anchor=\"middle\" class=\"t\">R₄</text>\n  <!-- Vout -->\n  <line x1=\"295\" y1=\"110\" x2=\"395\" y2=\"110\" stroke=\"#d97706\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/>\n  <line x1=\"445\" y1=\"110\" x2=\"545\" y2=\"110\" stroke=\"#d97706\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/>\n  <circle cx=\"420\" cy=\"110\" r=\"20\" fill=\"var(--surface,#fff)\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"420\" y=\"114\" text-anchor=\"middle\" class=\"t\" style=\"fill:#d97706\">V_out</text>\n  <text x=\"420\" y=\"30\" text-anchor=\"middle\" class=\"t\">+V_in</text>\n  <text x=\"420\" y=\"200\" text-anchor=\"middle\" class=\"t\">GND</text>\n  <text x=\"580\" y=\"106\" text-anchor=\"middle\" class=\"s\">R_L1 &amp; R_L3 in</text>\n  <text x=\"580\" y=\"120\" text-anchor=\"middle\" class=\"s\">adjacent arms</text>\n  <text x=\"580\" y=\"134\" text-anchor=\"middle\" class=\"red\">⇒ Cancel out!</text>\n</svg>",
            "caption": "Drawing #2 for Essay Exam: 3-Wire Leadwire Compensation (pair with Drawing #1: Adjacent-Arm Dummy Gauge in Q-Bank!)"
          }
        },
        {
          "title": "1. Electrical Resistance Strain Gage: Definition, Uses & Resistance Factors (R = ρL/A)",
          "titleAr": "1. مقياس الإجهاد (Strain Gage): التعريف، الاستخدامات، والعوامل المؤثرة في قيمته (R = ρL/A)",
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
              "en": "At <code>35:47</code> doctor declared: <strong>«بكده أنهينا جزء الـ Sensors»</strong> (no accelerometers, piezo, Hall-effect, or vision covered in lectures). At <code>37:26–37:58</code> he explicitly warned: <strong>Sections &amp; Labs carry major weight and ARE included in the Final Exam!</strong>",
              "ar": "في الدقيقة <code>35:47</code> أعلن الدكتور: <strong>«بكده أنهينا جزء الـ Sensors»</strong> (انتهى عند الـ Strain Gages فقط). وفي <code>37:26</code> أكد بوضوح: <strong>امتحان الفاينال يتضمن السكاشن والمعامل زي ما حصل في الميدتيرم!</strong>"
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
          "level": "easy",
          "q": "What is the main advantage of a **Proximity Sensor** over a **Mechanical Limit Switch** in industrial robots?",
          "qAr": "ما الميزة الرئيسية للـ **Proximity Sensor** مقارنةً بالـ **Mechanical Limit Switch** في الروبوتات الصناعية؟",
          "options": [
            "Proximity sensors detect objects WITHOUT physical contact (eliminating mechanical wear and contact bounce)",
            "Proximity sensors require heavy physical impact to trigger",
            "Mechanical switches never wear out",
            "Proximity sensors only measure shaft torque"
          ],
          "correct": 0,
          "expEn": "Proximity sensors (inductive, capacitive, optical, magnetic) detect targets without physical contact, preventing mechanical wear and contact bounce!",
          "expAr": "حساسات التقارب (Proximity) تكتشف الأجسام عن بُعد بدون تلامس ميكانيكي، فتمنع التآكل والارتداد."
        },
        {
          "q": "Why should the excitation voltage V_ex of a strain-gage Wheatstone bridge NOT be made arbitrarily high?",
          "qAr": "لماذا لا يجب رفع جهد التغذية V_ex لقنطرة ويتستون بشكل مبالغ فيه؟",
          "options": [
            "It causes I²R self-heating of the strain gage, introducing thermal drift or damage",
            "It turns the bridge into AC",
            "It changes Poisson's ratio",
            "It lowers the output voltage"
          ],
          "correct": 0,
          "expEn": "Excessive V_ex increases current through the small foil gage, causing I²R self-heating error (Class Discussion Item 9.9).",
          "expAr": "رفع الجهد زيادة يسبب تسخين ذاتي (I²R) للشريحة الدقيقة مما يؤدي لانحراف القراءة أو تلف الحساس.",
          "level": "medium"
        },
        {
          "q": "How is a dummy strain gage wired in a Wheatstone bridge to cancel temperature errors?",
          "qAr": "أين يُوصل مقياس الإنفعال الوهمي (Dummy Gage) في قنطرة ويتستون لإلغاء أخطاء الحرارة؟",
          "options": [
            "In series with the excitation voltage",
            "In an adjacent bridge leg, bonded to an unloaded sample of the same material at the same temperature",
            "Replaced by a capacitor",
            "In the opposite diagonal leg on a heated block"
          ],
          "correct": 1,
          "expEn": "Placing an unloaded identical dummy gage in the adjacent leg (e.g., R4 next to active R1) ensures equal thermal ΔR shifts in both legs cancel out in V_out.",
          "expAr": "يُلصق على عينة غير محمّلة من نفس المادة في نفس الحرارة ويُوصل في الفرع المجاور (R4) حتى تتلاشى التغيرات الحرارية المتساوية.",
          "level": "trap"
        },
        {
          "level": "trap",
          "q": "Why does a remote strain gage connected with 2 long wires suffer false readings when room temperature rises, and how does the 3-wire configuration fix it?",
          "qAr": "لماذا يعطي مقياس الانفعال البعيد الموصل بسلكين طويلين قراءة خاطئة عند ارتفاع الحرارة، وكيف تحلها توصيلة الـ 3 أسلاك؟",
          "options": [
            "With 2 wires, both heated wire resistances sit in ONE bridge arm (unbalancing it); with 3 wires, one wire sits in each of TWO ADJACENT arms so thermal lead resistance cancels in the bridge ratio!",
            "2 wires cannot carry DC current",
            "3 wires double the supply voltage",
            "The 3rd wire cools the gage"
          ],
          "correct": 0,
          "expEn": "Dr. Tarek Lec 6 [12:53–20:19]: Putting one long lead wire in R_active's arm and an identical lead wire in the adjacent arm cancels ΔR_wire equally across the bridge ratio.",
          "expAr": "في توصيلة السلكين تقع مقاومة السلكين في ذراع واحد فتخل بالاتزان، بينما في توصيلة الـ 3 أسلاك يتوزع سلك في كل من فرعين متجاورين فتُلغى مقاومة الحرارة!"
        },
        {
          "level": "easy",
          "q": "According to `R = ρL / A`, what happens to a Strain Gage's resistance when it is stretched in **tension**?",
          "qAr": "وفقاً لقانون `R = ρL / A`، ماذا يحدث لمقاومة الـ Strain Gage عند تعرّضها لـ **شد (Tension)**؟",
          "options": [
            "Resistance decreases because L gets shorter",
            "Resistance INCREASES because length L increases and cross-sectional area A decreases",
            "Resistance stays strictly constant",
            "Resistance drops to zero"
          ],
          "correct": 1,
          "expEn": "Stretching increases L and thins the wire (decreases A), so R = ρL/A increases cleanly!",
          "expAr": "الشد يزود الطول L ويقلل مساحة المقطع A، فتزداد المقاومة R = ρL/A."
        },
        {
          "level": "medium",
          "q": "In an **LVDT**, how does the output voltage behave when the ferromagnetic core moves **left** vs. **right** of the center null position?",
          "qAr": "في حساس الـ **LVDT**، كيف يتغير جهد الخرج عند تحرك القلب الحديدي **يميناً** مقابل **يساراً** عن المنتصف (Null)؟",
          "options": [
            "Center = 0 V; moving left or right produces an AC amplitude proportional to displacement, with a **180° phase shift** distinguishing left from right",
            "Center = maximum voltage; moving left or right drops output to zero",
            "Output is a digital Gray Code word",
            "Output stays 0 V for all core positions"
          ],
          "correct": 0,
          "expEn": "Because the two secondary coils are wired series-opposing: at Center V_s1 = V_s2 ⇒ V_out = 0; left vs right produce proportional amplitude with opposite (180°) phase!",
          "expAr": "عند المنتصف الخرج صفر؛ وعلى الجانبين يتناسب الجهد مع الإزاحة لكن بفرق طور 180° لتحديد الاتجاه (يمين أم شمال)."
        },
        {
          "level": "trap",
          "q": "Which TWO conditions MUST hold for a **Dummy Strain Gauge** to cancel temperature errors in a Wheatstone Bridge?",
          "qAr": "ما الشرطان الأساسيان لكي يُلغي الـ **Dummy Strain Gauge** خطأ درجة الحرارة في قنطرة ويتستون؟",
          "options": [
            "Placed in the OPPOSITE bridge arm and loaded with double the force",
            "Connected with only 1 wire on a plastic block",
            "Mounted on an UNLOADED piece of the SAME material at the SAME temperature, AND wired in an **ADJACENT** bridge arm",
            "Heated separately to 100°C"
          ],
          "correct": 2,
          "expEn": "Same material + same temp + NO load ensures ΔR₂ = ΔR_T; placing it in an ADJACENT arm subtracts (ΔR₁ − ΔR₂) = ΔR_strain, canceling ΔR_T completely!",
          "expAr": "لازم يكون على قطعة غير محمّلة من نفس المادة وفي نفس الحرارة، ومتوصل في الذراع المجاور (Adjacent) عشان يطرح تأثير الحرارة!"
        }
      ]
    },
    {
      "id": "lec7",
      "kind": "lecture",
      "badge": "Lecture 7 · Ch. 2.12 (D-H + Solving Session)",
      "shortTitle": "Lec 7: D-H + Live Solving Session",
      "shortTitleAr": "م7: تمثيل D-H + محاضرة الحل والسبورة",
      "title": "Lecture 7: Denavit–Hartenberg (D-H) Representation, 4 Steps & Live Exam Problem-Solving (Pr. 2.18–2.20)",
      "titleAr": "المحاضرة السابعة: تمثيل دينافيت-هارتنبرج (D-H) + ريكورد محاضرة الحل قبل الميد (Pr. 2.18 و Pr. 2.19 SCARA و Pr. 2.20)",
      "summary": "Complete D-H modeling: 4 frame-assignment steps, 4-case Z-axis rules, general matrix A_{n+1}, L05 Slide 15 (90°+θ₂), PLUS the full D-H problem-solving session recording (Pr. 2.18 Wall-Painting RPP, Pr. 2.19 4-DOF RRPR SCARA with 2d₂ trap, Pr. 2.20 & Final Exam format confirmation).",
      "summaryAr": "شرح تمثيل D-H بالكامل (الخطوات الـ 4، حالات المحاور، المصفوفة القياسية، سلايد 15 وفخ 90°+θ₂) مدمج معها ريكورد محاضرة الحل على السبورة (Pr. 2.18 و Pr. 2.19 SCARA وفخ 2d₂ و Pr. 2.20 وتأكيد د. طارق للفاينال «الرسمة والجدول»).",
      "sources": [
        "Lecture 7/PDF/FEE-Robotics-2021-L05.pdf",
        "Lecture 7/Record_/Lecture 7 Robotics D-H.aac (1:14:23)",
        "Robotics Book-TYK-2022-Chap1-2.pdf (Sec 2.12)",
        "ch.2(روبوتات صناعيه1).pdf (pp. 8–11)",
        "الزتونه 🫒 (1).pdf (pp. 28–32 — D-H Steps & Worked Examples)",
        "Kinematics.pdf (Eng. Ganna Summary, pp. 12–15 — D-H Revision; note lec7 pp.16–18 EXCLUDED!)",
        "D-H Solving Session (merged into Lec 7)/Record_/Lecture 8 Robotics.aac (44:16)",
        "D-H Solving Session (merged into Lec 7)/Record_/20191125_033611.mp4 (01:38 — Stacked vs. Forked Links sketch)",
        "D-H Solving Session (merged into Lec 7)/Record_/20191125_033800.mp4 (20:14 — Pr. 2.19 4-DOF SCARA full whiteboard solution)",
        "Chapter 2.pdf (pp. 80–81: Pr. 2.18, Pr. 2.19, Pr. 2.20)",
        "Past-Exam Archive Bonus: Final 2022 Q2/Q3-b/Q4 · Final 2025 Q2/Q4 · Mid 2022 Q1"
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
        "forward kinematics",
        "D-H practice",
        "SCARA",
        "3R articulated",
        "RRP",
        "via points",
        "velocity",
        "acceleration",
        "feedback loop",
        "controller"
      ],
      "blocks": [
        {
          "title": "0. 📄 Visual D-H Cheat Sheet Card (Old → New Rule & Prismatic Joint Trap)",
          "titleAr": "0. 📄 ورقة ملخص D-H السريعة (قاعدة Old → New وملاحظة المفصل الخطي Prismatic)",
          "en": "Keep this single-page visual cheat sheet in mind while building any D-H table:<br>• <strong>α (Twist Angle):</strong> Angle <code>Z<sub>old</sub> → Z<sub>new</sub></code> <strong>around X<sub>new</sub></strong><br>• <strong>a (Link Length):</strong> Distance <code>Z<sub>old</sub> → Z<sub>new</sub></code> <strong>along X<sub>new</sub></strong><br>• <strong>d (Link Offset):</strong> Distance <code>X<sub>old</sub> → X<sub>new</sub></code> <strong>along Z<sub>old</sub></strong><br>• <strong>θ (Joint Angle):</strong> Angle <code>X<sub>old</sub> → X<sub>new</sub></code> <strong>around Z<sub>old</sub></strong>",
          "ar": "ملخص ذهبي في ورقة واحدة لملء أي جدول D-H بدون لخبطة:<br>• <strong><code>α</code> و <code>a</code>:</strong> بين <code>Z<sub>old</sub> → Z<sub>new</sub></code> (حول/على <strong><code>X<sub>new</sub></code></strong>).<br>• <strong><code>θ</code> و <code>d</code>:</strong> بين <code>X<sub>old</sub> → X<sub>new</sub></code> (حول/على <strong><code>Z<sub>old</sub></code></strong>).",
          "diagram": {
            "svg": "<img src=\"assets/dh-cheatsheet.jpg\" alt=\"D-H Representation Cheat Sheet\" style=\"width:100%;max-width:700px;height:auto;border-radius:10px;border:1px solid var(--border);display:block;margin:0 auto;\" loading=\"lazy\" />",
            "caption": "D-H Representation — Standard Matrix, 4 Parameters (Old → New) & Prismatic (P) Rule"
          },
          "callout": {
            "type": "warn",
            "title": "⚠️ Prismatic (P) Joint Rule · ملاحظة مهمة في حالة المفصل الخطي (P)",
            "en": "• For a <strong>Prismatic (P)</strong> joint, <code>θ</code> is <strong>NOT a variable</strong> — it is a fixed constant angle (e.g., <code>0°</code> or <code>90°</code>)!<br>• Instead, the variable linear motion symbol (<code>d</code> or <code>l</code>) appears inside the <strong><code>d</code> column</strong>!",
            "ar": "• في حالة المفصل الخطي <strong>Prismatic (P)</strong>: <strong>لا يظهر رمز <code>θ</code> كمتغير</strong> (تكون زاوية ثابتة مثل <code>0°</code> أو <code>90°</code>).<br>• ويظهر طول اللينك المتغير <strong><code>l</code> أو <code>d</code></strong> في خانة الـ <strong><code>d</code></strong> نتيجة الحركة الخطية!"
          }
        },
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
          ],
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 270\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Right-Hand Rule for 3D Robot Frames (n x o = a) and D-H Angle Signs (+theta, +alpha)\">\n  <defs>\n    <marker id=\"arhrX\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"arhrY\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"arhrZ\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#7c3aed\"/></marker>\n    <marker id=\"arhrP\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n  </defs>\n  <style>\n    .trhr{font:700 12px Inter,sans-serif;fill:currentColor}\n    .srhr{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .xrhr{font:700 13px Inter,sans-serif;fill:#2563eb}\n    .yrhr{font:700 13px Inter,sans-serif;fill:#dc2626}\n    .zrhr{font:700 13px Inter,sans-serif;fill:#7c3aed}\n    .prhr{font:700 11.5px Inter,sans-serif;fill:#0d9488}\n    .crhr{fill:rgba(100,116,139,.07);stroke:rgba(100,116,139,.28);stroke-width:1.4;rx:10}\n    .hand{fill:#f1d3b3;stroke:#475569;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}\n  </style>\n\n  <!-- Title -->\n  <text x=\"16\" y=\"22\" class=\"trhr\" style=\"font-size:13.5px;\">🤚 Right-Hand Rule (قاعدة اليد اليمنى) — Frames, Cross Products &amp; D-H Angle Signs</text>\n\n  <!-- LEFT CARD: 3-Finger Cross Product Rule (x × y = z | n × o = a) -->\n  <rect x=\"14\" y=\"34\" width=\"352\" height=\"224\" class=\"crhr\"/>\n  <text x=\"28\" y=\"55\" class=\"trhr\" style=\"fill:#2563eb;\">1) 3-Finger Frame Rule (a × b = z · n × o = a)</text>\n\n  <!-- Dashed axis extensions -->\n  <line x1=\"214\" y1=\"62\" x2=\"214\" y2=\"214\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/>\n  <line x1=\"34\" y1=\"128\" x2=\"312\" y2=\"164\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/>\n  <line x1=\"68\" y1=\"200\" x2=\"306\" y2=\"112\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/>\n\n  <!-- Colored Orthogonal Arrows -->\n  <!-- Z / a x b UP (Purple) -->\n  <line x1=\"214\" y1=\"118\" x2=\"214\" y2=\"68\" stroke=\"#7c3aed\" stroke-width=\"3.2\" marker-end=\"url(#arhrZ)\"/>\n  <text x=\"226\" y=\"82\" class=\"zrhr\">z = a × b</text>\n  <text x=\"226\" y=\"96\" class=\"srhr\">Thumb (الإبهام) → a / X_n</text>\n\n  <!-- X / a LEFT-UP (Blue) -->\n  <line x1=\"118\" y1=\"138\" x2=\"48\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"3.2\" marker-end=\"url(#arhrX)\"/>\n  <text x=\"26\" y=\"122\" class=\"xrhr\">x (a)</text>\n  <text x=\"24\" y=\"146\" class=\"srhr\">Index (السبابة)</text>\n\n  <!-- Y / b DOWN-LEFT (Red) -->\n  <line x1=\"134\" y1=\"176\" x2=\"78\" y2=\"196\" stroke=\"#dc2626\" stroke-width=\"3.2\" marker-end=\"url(#arhrY)\"/>\n  <text x=\"36\" y=\"198\" class=\"yrhr\">y (b)</text>\n  <text x=\"24\" y=\"212\" class=\"srhr\">Middle (الوسطى)</text>\n\n  <!-- Clean Stylized Right Hand (Index pointing left, Middle pointing down-left, Thumb pointing up) -->\n  <path class=\"hand\" d=\"M294,162 L252,148 C242,144 236,134 232,120 C229,110 218,108 214,116 C211,123 216,136 216,144 C216,148 206,146 196,144 L126,134 C116,133 114,144 124,148 L184,158 L134,174 C124,178 128,189 139,186 L192,170 L204,174 C194,178 194,190 206,192 L242,194 C254,195 268,196 286,204 Z\"/>\n  <!-- Curled Ring & Pinky fingers -->\n  <path fill=\"#e7c29c\" stroke=\"#475569\" stroke-width=\"1.5\" d=\"M196,174 C188,174 186,184 196,186 L232,186 C238,186 240,178 232,176 Z\"/>\n  <path fill=\"#e7c29c\" stroke=\"#475569\" stroke-width=\"1.5\" d=\"M202,186 C196,187 196,196 205,197 L236,197 C242,197 242,189 235,188 Z\"/>\n\n  <!-- Bottom Cyclic Pill -->\n  <rect x=\"26\" y=\"220\" width=\"328\" height=\"28\" rx=\"7\" fill=\"rgba(37,99,235,.09)\" stroke=\"rgba(37,99,235,.32)\" stroke-width=\"1.1\"/>\n  <text x=\"190\" y=\"238\" text-anchor=\"middle\" class=\"trhr\" style=\"font-size:11px;\">n × o = a  ·  o × a = n  ·  a × n = o   (Reverse = −)</text>\n\n  <!-- RIGHT CARD: Thumb-Curl Sign Rule for D-H Angles (+theta, +alpha) -->\n  <rect x=\"378\" y=\"34\" width=\"348\" height=\"224\" class=\"crhr\"/>\n  <text x=\"392\" y=\"55\" class=\"trhr\" style=\"fill:#0d9488;\">2) Thumb-Curl Sign Rule (إشارة θ و α في D-H)</text>\n\n  <!-- Rotation Axis (Thumb) -->\n  <line x1=\"454\" y1=\"202\" x2=\"454\" y2=\"74\" stroke=\"#7c3aed\" stroke-width=\"3.2\" marker-end=\"url(#arhrZ)\"/>\n  <text x=\"454\" y=\"68\" text-anchor=\"middle\" class=\"zrhr\" style=\"font-size:11.5px;\">Axis (الإبهام 👍)</text>\n  <text x=\"454\" y=\"218\" text-anchor=\"middle\" class=\"srhr\">Z_old (for θ) / X_new (for α)</text>\n\n  <!-- Positive CCW Curl Arc -->\n  <path d=\"M412,126 C400,152 440,164 476,154 C502,146 504,126 488,118\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"2.8\" marker-end=\"url(#arhrP)\"/>\n  <text x=\"498\" y=\"132\" class=\"prhr\">+ Positive</text>\n  <text x=\"498\" y=\"146\" class=\"srhr\">(CCW · مع صوابعك)</text>\n\n  <!-- Negative CW Dashed Arc -->\n  <path d=\"M488,176 C476,190 432,190 416,174\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4 3\" marker-end=\"url(#arhrY)\"/>\n  <text x=\"498\" y=\"182\" class=\"yrhr\" style=\"font-size:11.5px;\">− Negative</text>\n  <text x=\"498\" y=\"195\" class=\"srhr\">(CW · عكس صوابعك)</text>\n\n  <!-- Right-side Quick D-H Lookup Box inside Right Card -->\n  <rect x=\"596\" y=\"68\" width=\"120\" height=\"146\" rx=\"8\" fill=\"rgba(13,148,136,.08)\" stroke=\"rgba(13,148,136,.35)\" stroke-width=\"1.2\"/>\n  <text x=\"656\" y=\"88\" text-anchor=\"middle\" class=\"trhr\" style=\"font-size:11px;\">📐 D-H Quick Check</text>\n  <text x=\"606\" y=\"110\" class=\"xrhr\" style=\"font-size:11.5px;\">For θ:</text>\n  <text x=\"606\" y=\"125\" class=\"srhr\">👍 on Z_old</text>\n  <text x=\"606\" y=\"139\" class=\"srhr\">↪ X_old → X_new</text>\n  <line x1=\"606\" y1=\"150\" x2=\"706\" y2=\"150\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1\"/>\n  <text x=\"606\" y=\"168\" class=\"yrhr\" style=\"font-size:11.5px;\">For α:</text>\n  <text x=\"606\" y=\"183\" class=\"srhr\">👍 on X_new</text>\n  <text x=\"606\" y=\"197\" class=\"srhr\">↪ Z_old → Z_new</text>\n\n  <!-- Bottom Arabic Reminder Pill -->\n  <rect x=\"390\" y=\"220\" width=\"324\" height=\"28\" rx=\"7\" fill=\"rgba(13,148,136,.10)\" stroke=\"rgba(13,148,136,.34)\" stroke-width=\"1.1\"/>\n  <text x=\"552\" y=\"238\" text-anchor=\"middle\" class=\"trhr\" style=\"font-size:10.8px;\">الإبهام مع محور الدوران ← لِف صوابعك من المحور القديم للجديد!</text>\n</svg>",
            "caption": "🤚 قاعدة اليد اليمنى (Right-Hand Rule): قاعدة الـ 3 أصابع لتحديد المحاور المتعامدة (x × y = z و n × o = a) + قاعدة لفّ الأصابع لتحديد إشارة (+ / −) لزاويتي θ و α في جدول D-H."
          }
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
              ],
              [
                "<strong><code>2 → H</code> (Task 1: Joint 2 ⇒ Prismatic!)</strong>",
                "<strong><code>0°</code></strong> (const!)",
                "<strong><code>d<sub>3</sub> − d<sub>4</sub></code> (VAR!)</strong><br><em>(or <code>d<sub>3</sub></code> / <code>L<sub>2</sub>+L<sub>3</sub></code> @ Z<sub>1</sub>∩Z<sub>2</sub>)</em>",
                "<code>0</code>",
                "<code>0</code>",
                "Joint 2 slides linearly (no rotation) ⇒ <strong><code>X<sub>2</sub> ∥ X<sub>H</sub></code> in ALL poses</strong> (<code>θ=0°</code>), <code>d<sub>4</sub></code> stays constant, and <strong><code>d<sub>3</sub>−d<sub>4</sub></code> becomes VARIABLE</strong> (vars: <code>θ<sub>1</sub>, θ<sub>2</sub>, d<sub>3</sub></code>)!"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "🚨 STRICT EXAM GRADING POLICY [59:55–61:06]: No Frame Drawing = ZERO!",
            "en": "<strong>«لو واحد في الامتحان ما عملش الرسمة وكتب الجدول ياخد كام؟ صفر! مفيش حاجة اسمها جدول بدون رسم؛ الجدول جاي من الرسم!»</strong><br>• <strong>Step 1 is ALWAYS drawing numbered joints + all Z-axes + all X-axes</strong> on the robot.<br>• <strong>Follow-Through Credit (التصحيح التتابعي):</strong> If you make one mistake drawing an axis, you lose marks <strong>once</strong> on the drawing — as long as your D-H table accurately matches <strong>your own drawing</strong>, you will NOT be penalized again on the table!",
            "ar": "<strong>قانون تصحيح حاسم:</strong> كتابة جدول D-H بدون رسم أرقام المفاصل ومحاور <code>Z</code> و<code>X</code> على الروبوت = <strong>صفر فوراً!</strong><br>• <strong>التصحيح التتابعي (ميزة ممتازة):</strong> لو أخطأت في رسم محور واحد تنقص على الرسمة <strong>مرة واحدة فقط</strong>، ولو جدولك مطابق تماماً لرسمتك تاخد درجة الجدول كاملة!"
          },
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 355\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Dr. Tarek Smartboard Slide 14 Example 2 3-DOF RRR Axial Twist D-H Solution\">\n  <defs>\n    <marker id=\"azs14\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"axs14\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"avs14\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"aus14\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .ts14{font:700 12px Inter,sans-serif;fill:currentColor}\n    .ss14{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .zs14{font:700 12.5px Inter,sans-serif;fill:#2563eb}\n    .xs14{font:700 12.5px Inter,sans-serif;fill:#0d9488}\n    .vs14{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .rs14{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .arms14{fill:rgba(59,130,246,.12);stroke:#334155;stroke-width:1.9}\n    .cards14{fill:rgba(100,116,139,.07);stroke:rgba(100,116,139,.28);stroke-width:1.4;rx:10}\n  </style>\n\n  <!-- Title -->\n  <text x=\"16\" y=\"22\" class=\"ts14\" style=\"font-size:13.5px;\">Dr. Tarek Smartboard · Slide 14 (Example 2): 3-DOF RRR w/ Axial Twist θ₃</text>\n  <text x=\"16\" y=\"38\" class=\"ss14\">Exact Board Drawing + Top Zero-Pose Proof (90°+θ₂) + 6 Mandatory Side Comments</text>\n\n  <!-- Top Mini-Box: Zero-Pose Proof (arm stretched flat, theta2 = 0) -->\n  <rect x=\"16\" y=\"48\" width=\"446\" height=\"58\" rx=\"8\" fill=\"rgba(217,119,6,.08)\" stroke=\"rgba(217,119,6,.4)\" stroke-width=\"1.2\"/>\n  <text x=\"26\" y=\"65\" class=\"vs14\" style=\"font-size:11px;\">📐 Zero-Pose Proof (θ₂ = 0°, arm stretched flat) ⇒ Built-in +90° offset!</text>\n  <rect x=\"44\" y=\"78\" width=\"120\" height=\"12\" rx=\"6\" class=\"arms14\"/>\n  <rect x=\"164\" y=\"78\" width=\"136\" height=\"12\" rx=\"6\" class=\"arms14\"/>\n  <line x1=\"164\" y1=\"84\" x2=\"362\" y2=\"84\" stroke=\"#0d9488\" stroke-width=\"1.9\" marker-end=\"url(#axs14)\"/>\n  <text x=\"368\" y=\"88\" class=\"xs14\" style=\"font-size:11px;\">X₁</text>\n  <line x1=\"300\" y1=\"84\" x2=\"300\" y2=\"54\" stroke=\"#0d9488\" stroke-width=\"1.9\" marker-end=\"url(#axs14)\"/>\n  <path d=\"M300,74 L310,74 L310,84\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.4\"/>\n  <text x=\"310\" y=\"64\" class=\"xs14\" style=\"font-size:11px;\">X₂ (90° from X₁!)</text>\n\n  <!-- Universe Frame U -->\n  <g stroke=\"#64748b\" stroke-width=\"1.5\">\n    <line x1=\"68\" y1=\"160\" x2=\"118\" y2=\"160\" marker-end=\"url(#aus14)\"/>\n    <line x1=\"68\" y1=\"160\" x2=\"68\" y2=\"122\" marker-end=\"url(#aus14)\"/>\n    <line x1=\"68\" y1=\"160\" x2=\"46\" y2=\"180\" marker-end=\"url(#aus14)\"/>\n  </g>\n  <circle cx=\"130\" cy=\"160\" r=\"12\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n  <text x=\"130\" y=\"164\" text-anchor=\"middle\" class=\"ss14\" style=\"font-weight:700;\">X_U</text>\n\n  <!-- Joint Number Badges [0], [1], [2], H -->\n  <rect x=\"26\" y=\"250\" width=\"22\" height=\"22\" rx=\"4\" fill=\"rgba(37,99,235,.14)\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n  <text x=\"37\" y=\"265\" text-anchor=\"middle\" class=\"zs14\" style=\"font-size:11px;\">0</text>\n\n  <rect x=\"174\" y=\"122\" width=\"22\" height=\"22\" rx=\"4\" fill=\"rgba(37,99,235,.14)\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n  <text x=\"185\" y=\"137\" text-anchor=\"middle\" class=\"zs14\" style=\"font-size:11px;\">1</text>\n\n  <rect x=\"330\" y=\"122\" width=\"22\" height=\"22\" rx=\"4\" fill=\"rgba(37,99,235,.14)\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n  <text x=\"341\" y=\"137\" text-anchor=\"middle\" class=\"zs14\" style=\"font-size:11px;\">2</text>\n\n  <text x=\"404\" y=\"138\" text-anchor=\"middle\" class=\"ts14\">H</text>\n\n  <!-- Base Pedestal & Joint 0 (82, 268) -->\n  <rect x=\"68\" y=\"274\" width=\"28\" height=\"26\" rx=\"4\" class=\"arms14\"/>\n  <g transform=\"translate(82,268) rotate(-30)\">\n    <rect x=\"-10\" y=\"-11\" width=\"142\" height=\"22\" rx=\"11\" class=\"arms14\"/>\n  </g>\n  <text x=\"116\" y=\"220\" class=\"ts14\">a₁</text>\n  <!-- Dimension line for a1 -->\n  <line x1=\"72\" y1=\"242\" x2=\"178\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\" marker-start=\"url(#aus14)\" marker-end=\"url(#aus14)\"/>\n\n  <!-- Link 2 (horizontal, J1 at 196,202 to J2 at 340,202) -->\n  <rect x=\"190\" y=\"191\" width=\"150\" height=\"22\" rx=\"10\" class=\"arms14\"/>\n  <!-- Wrist Rod (J2 at 340,202 to H at 402,202) + C-Gripper -->\n  <rect x=\"340\" y=\"196\" width=\"60\" height=\"12\" rx=\"3\" fill=\"rgba(217,119,6,.18)\" stroke=\"#b45309\" stroke-width=\"1.6\"/>\n  <path d=\"M402,190 C414,190 417,198 417,202 C417,206 414,214 402,214\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n  <!-- Top Dimensions: d3 (total J1->H) and d4 (J1->J2) -->\n  <line x1=\"196\" y1=\"150\" x2=\"402\" y2=\"150\" stroke=\"#64748b\" stroke-width=\"1.5\" marker-start=\"url(#aus14)\" marker-end=\"url(#aus14)\"/>\n  <text x=\"299\" y=\"145\" text-anchor=\"middle\" class=\"ts14\">d₃ (total)</text>\n  <line x1=\"196\" y1=\"172\" x2=\"340\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\" marker-start=\"url(#avs14)\" marker-end=\"url(#avs14)\"/>\n  <text x=\"268\" y=\"168\" text-anchor=\"middle\" class=\"vs14\">d₄ (J1→J2)</text>\n\n  <!-- Joint 0 Axes: X0 right, Z0 out-of-page (tilted down-right per Dr. Tarek), theta1 -->\n  <line x1=\"82\" y1=\"268\" x2=\"180\" y2=\"268\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#axs14)\"/>\n  <text x=\"186\" y=\"272\" class=\"xs14\">X₀</text>\n  <line x1=\"82\" y1=\"268\" x2=\"148\" y2=\"332\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#azs14)\"/>\n  <text x=\"154\" y=\"340\" class=\"zs14\">Z₀</text>\n  <path d=\"M138,268 A56,56 0 0,0 130,240\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.9\" marker-end=\"url(#avs14)\"/>\n  <text x=\"144\" y=\"256\" class=\"vs14\">θ₁</text>\n  <circle cx=\"82\" cy=\"268\" r=\"4\" fill=\"#dc2626\"/>\n\n  <!-- Joint 1 Axes: Z1 || Z0, X1 along Link 1 extension, dashed X2 at Z1∩Z2 (Slide 15!) -->\n  <line x1=\"196\" y1=\"202\" x2=\"262\" y2=\"266\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#azs14)\"/>\n  <text x=\"268\" y=\"274\" class=\"zs14\">Z₁ (∥ Z₀)</text>\n  <line x1=\"196\" y1=\"202\" x2=\"278\" y2=\"155\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#axs14)\"/>\n  <text x=\"284\" y=\"156\" class=\"xs14\">X₁</text>\n  <!-- Dashed X2 at Joint 1 (Z1∩Z2 — Official Slide 15!) -->\n  <line x1=\"196\" y1=\"202\" x2=\"196\" y2=\"146\" stroke=\"#0d9488\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\" marker-end=\"url(#axs14)\"/>\n  <text x=\"146\" y=\"186\" class=\"ss14\" style=\"fill:#0d9488;\">X₂ (S15)</text>\n  <!-- theta2 arc -->\n  <path d=\"M242,175 A54,54 0 0,1 250,202\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.9\" marker-end=\"url(#avs14)\"/>\n  <text x=\"256\" y=\"190\" class=\"vs14\">θ₂</text>\n  <circle cx=\"196\" cy=\"202\" r=\"4\" fill=\"#dc2626\"/>\n\n  <!-- Joint 2 Axes: Solid X2 UP at Joint 2, Z2 == Z_H right, theta3 rotary + subtle prismatic Task 1 note -->\n  <line x1=\"340\" y1=\"202\" x2=\"340\" y2=\"144\" stroke=\"#0d9488\" stroke-width=\"2.3\" marker-end=\"url(#axs14)\"/>\n  <path d=\"M328,202 L328,190 L340,190\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.5\"/>\n  <text x=\"348\" y=\"160\" class=\"xs14\">X₂</text>\n  <circle cx=\"340\" cy=\"202\" r=\"3.5\" fill=\"#dc2626\"/>\n\n  <!-- X_H UP at Hand H -->\n  <line x1=\"402\" y1=\"202\" x2=\"402\" y2=\"146\" stroke=\"#0d9488\" stroke-width=\"2.3\" marker-end=\"url(#axs14)\"/>\n  <text x=\"410\" y=\"160\" class=\"xs14\">X_H</text>\n\n  <!-- Z2 == Z_H straight right -->\n  <line x1=\"340\" y1=\"202\" x2=\"462\" y2=\"202\" stroke=\"#2563eb\" stroke-width=\"2.6\" marker-end=\"url(#azs14)\"/>\n  <text x=\"434\" y=\"222\" text-anchor=\"middle\" class=\"zs14\">Z₂ ≡ Z_H</text>\n\n  <!-- Rotary theta3 arrow + Dr. Tarek's sketched Prismatic Task 1 arrow below -->\n  <path d=\"M368,186 A8,18 0 1,1 368,218\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#avs14)\"/>\n  <text x=\"372\" y=\"182\" class=\"vs14\">θ₃ (R)</text>\n  <line x1=\"354\" y1=\"234\" x2=\"394\" y2=\"234\" stroke=\"#dc2626\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-end=\"url(#aus14)\"/>\n  <text x=\"374\" y=\"248\" text-anchor=\"middle\" class=\"rs14\" style=\"font-size:10px;\">Task 1: Change to P!</text>\n\n  <!-- Right-Side Info Panel -->\n  <rect x=\"478\" y=\"48\" width=\"248\" height=\"296\" class=\"cards14\"/>\n\n  <!-- 6 Mandatory Side Comments -->\n  <text x=\"492\" y=\"70\" class=\"ts14\" style=\"fill:#2563eb;\">✍️ 6 Mandatory Board Comments:</text>\n  <rect x=\"490\" y=\"78\" width=\"224\" height=\"66\" rx=\"8\" fill=\"rgba(37,99,235,.07)\" stroke=\"rgba(37,99,235,.28)\" stroke-width=\"1.2\"/>\n  <text x=\"502\" y=\"96\" class=\"ts14\" style=\"font-size:11px;\">Z₀ ⊥ a₁     ·     Z₁ ∥ Z₀</text>\n  <text x=\"502\" y=\"114\" class=\"ts14\" style=\"font-size:11px;\">Z₂ ≡ d₃     ·     Z_H ≡ Z₂</text>\n  <text x=\"502\" y=\"132\" class=\"rs14\" style=\"font-size:11px;\">X₂ ⊥ d₃     ·     X_H ∥ X₂ @ θ₃=0</text>\n\n  <!-- Smartboard Table (Solid X2 at Joint 2) -->\n  <text x=\"492\" y=\"164\" class=\"vs14\">📋 Smartboard Table (X₂ at [2]):</text>\n  <rect x=\"490\" y=\"172\" width=\"224\" height=\"72\" rx=\"8\" fill=\"rgba(217,119,6,.09)\" stroke=\"rgba(217,119,6,.38)\" stroke-width=\"1.2\"/>\n  <text x=\"500\" y=\"189\" class=\"ss14\" style=\"font-weight:700;\">Link  |    θ    |    d    |  a  |  α</text>\n  <text x=\"500\" y=\"205\" class=\"ts14\" style=\"font-size:11px;\">0–1   |   θ₁    |    0    | a₁  |  0°</text>\n  <text x=\"500\" y=\"221\" class=\"ts14\" style=\"font-size:11px;\">1–2   | 90°+θ₂  |   d₄    |  0  | 90°</text>\n  <text x=\"500\" y=\"237\" class=\"ts14\" style=\"font-size:11px;\">2–H   |   θ₃    | d₃ − d₄ |  0  |  0°</text>\n\n  <!-- Task 1: Joint 2 => Prismatic + Slide 15 Standard -->\n  <rect x=\"490\" y=\"252\" width=\"224\" height=\"84\" rx=\"8\" fill=\"rgba(13,148,136,.09)\" stroke=\"rgba(13,148,136,.42)\" stroke-width=\"1.3\"/>\n  <text x=\"500\" y=\"269\" class=\"xs14\" style=\"font-size:10.8px;\">★ Task 1 (Joint 2 ⇒ Prismatic!):</text>\n  <text x=\"500\" y=\"285\" class=\"rs14\" style=\"font-size:10.8px;\">2–H: θ = 0° (X₂∥X_H always!)</text>\n  <text x=\"500\" y=\"301\" class=\"ts14\" style=\"font-size:10.6px;\">d = d₃−d₄ (VAR! d₄ const) · vars: θ₁,θ₂,d₃</text>\n  <text x=\"500\" y=\"317\" class=\"ss14\" style=\"font-size:10px;\">Slide 15 (X₂@Z₁∩Z₂): 1–2 d=0 | 2–H d=d₃(var)</text>\n  <text x=\"500\" y=\"330\" class=\"ss14\" style=\"font-size:9.8px;\">(Drawing + Table ONLY — no A₁A₂A₃ multiply!)</text>\n</svg>",
            "caption": "📐 Native Vector Diagram of Dr. Tarek's Actual Smartboard Slide 14 (Example 2) — Top Zero-Pose Proof (90°+θ₂), 6 Mandatory Side Comments, Smartboard Table (d₄ / d₃−d₄) & Official Slide 15 Comparison"
          }
        },
        {
          "title": "5. 🎯 The 4 Cases of Two Z-Axes, L05 Slide 15 (90°+θ₂ Trap!) & Its Prismatic L₃ Exam Variation",
          "titleAr": "5. 🎯 حالات الخطين في الفراغ، فخ 90°+θ₂ (سلايد 15) وتعديل آخر مفصل إلى Prismatic L₃ (فاينل 9/6/2026 Q2!)",
          "en": "From Dr. Tarek's official <code>FEE-Robotics-2021-L05.pdf</code> (Slides 6 &amp; 14–15), <code>ch.2</code> (pp. 9–11), and <code>الزتونه</code> (pp. 29–32), every X-axis choice follows one of 4 geometric cases between <code>Z<sub>n−1</sub></code> and <code>Z<sub>n</sub></code>:",
          "ar": "من سلايدات د. طارق الرسمية (<code>L05</code> سلايد 6 و14–15) وملخص ch.2 (ص 9–11) والزيتونة (ص 29–32)، اختيار محور <code>X<sub>n</sub></code> بيخضع لأربع حالات هندسية فقط بين <code>Z<sub>n−1</sub></code> و <code>Z<sub>n</sub></code>:",
          "table": {
            "headers": [
              "Geometric Case of Z_{n−1} & Z_n",
              "Common Normal (X_n)",
              "How to Choose X_n (Exam Rule)",
              "القاعدة بالعربي"
            ],
            "rows": [
              [
                "<strong>1. Skew (متخالفان)</strong>",
                "Unique (1 line)",
                "Shortest perpendicular segment connecting <code>Z<sub>n−1</sub></code> and <code>Z<sub>n</sub></code>.",
                "عمودي مشترك واحد فقط وهو أقصر خط قاطع للاتنين (بيطلع <code>a ≠ 0</code> و <code>α ≠ 0</code>)."
              ],
              [
                "<strong>2. Intersected (متقاطعان)</strong>",
                "Unique line through intersection",
                "Normal to the plane containing <code>Z<sub>n−1</sub></code> &amp; <code>Z<sub>n</sub></code> at their intersection point (using cross product). Here <code>a<sub>n</sub> = 0</code>!",
                "عمودي على المستوى اللي بيجمعهم من نقطة التقاطع (بقاعدة اليد اليمنى) — وهنا المسافة <code>a = 0</code> دائماً!"
              ],
              [
                "<strong>3. Parallel (متوازيان)</strong>",
                "Infinite (∞)",
                "Pick the normal that <strong>intersects the previous X-axis</strong> (or lies along the physical link) to make <code>d = 0</code>! Here <code>α = 0°</code>.",
                "عدد لا نهائي ← اختار اللي يتقاطع مع <code>X</code> السابق أو ينطبق على اللينك عشان تصفر <code>d = 0</code>، وهنا <code>α = 0°</code>."
              ],
              [
                "<strong>4. Coincident (منطبقان)</strong>",
                "Infinite (∞)",
                "Pick <code>X<sub>n</sub></code> parallel/collinear with <code>X<sub>n−1</sub></code> at the joint origin. Here <code>a = 0</code> and <code>α = 0°</code>.",
                "منطبقين على بعض ← خلي <code>X</code> موازي أو مطابق للسابق عشان <code>a = 0</code> و <code>α = 0°</code>."
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "🔥 L05 Slide 15 (90°+θ₂ Trap) + ACE 351 Final 9/6/2026 Q(2) (Rotary θ₃ → Prismatic L₃!)",
            "en": "• <strong>Original L05 Slide 15 &amp; Final 11/1/2025 Q2 (Rotary <code>θ<sub>3</sub></code>):</strong> <code>Z<sub>1</sub></code> (out of page) intersects <code>Z<sub>2</sub></code> (along Link 2) at Joint 1 ⇒ <code>X<sub>2</sub> ⊥ Link 2</code> (+90° CCW) gives Row <code>0–1: (θ<sub>1</sub>, 0, L<sub>1</sub>, 0°)</code>, Row <code>1–2: (<strong>90°+θ<sub>2</sub></strong>, 0, <strong>0</strong>, <strong>+90°</strong>)</code>, Row <code>2–H: (<strong>θ<sub>3</sub> var</strong>, L<sub>2</sub>+L<sub>3</sub> const, 0, 0°)</code>.<br>• <strong>NEW Exam Variation (ACE 351 · 9th June 2026 Q2 — Last Joint Changed to Prismatic <code>L<sub>3</sub></code> variable!):</strong> Only Row <code>2–H</code> changes! Because Joint 2 is now <strong>Prismatic</strong>, <code>X<sub>H</sub> ∥ X<sub>2</sub></code> FOREVER ⇒ Row <code>2–H</code> becomes <strong><code>(0° const, L<sub>2</sub> + L<sub>3</sub> var, 0, 0°)</code></strong>! (Verified: 3 variables <code>θ<sub>1</sub>, θ<sub>2</sub>, L<sub>3</sub></code> = 3 DOF <code>RRP</code>!)",
            "ar": "• <strong>الأصل (سلايد 15 وفاينل 11/1/2025 — آخر مفصل دوراني <code>θ<sub>3</sub></code>):</strong> <code>Z<sub>1</sub></code> و <code>Z<sub>2</sub></code> متقاطعان عند المفصل 1 ← صف <code>1–2</code> هو <code>(90°+θ<sub>2</sub>, 0, 0, +90°)</code>، وصف <code>2–H</code> هو <code>(θ<sub>3</sub> متغير, L<sub>2</sub>+L<sub>3</sub> ثابت, 0, 0°)</code>.<br>• <strong>تعديل د. طارق في المحاضرة وامتحان 9/6/2026 Q2 (تغيير آخر مفصل لـ Prismatic <code>L<sub>3</sub></code> متغير!):</strong> الصف <code>2–H</code> فقط يتغير! لأن المفصل خطي فـ <code>X<sub>H</sub> ∥ X<sub>2</sub></code> دائماً ← يصبح صف <code>2–H</code>: <strong><code>(θ = 0° ثابت، d = L<sub>2</sub> + L<sub>3</sub> متغير، a = 0، α = 0°)</code></strong>!"
          },
          "diagram": {
            "svg": "<svg viewBox=\"0 0 740 390\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"ACE 351 Final 9th June 2026 Q2 2R plus Prismatic L3 Variable Robot D-H Frames\">\n  <defs>\n    <marker id=\"azj26\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"axj26\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"avj26\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"auj26\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .tj26{font:700 12px Inter,sans-serif;fill:currentColor}\n    .sj26{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .zj26{font:700 12.5px Inter,sans-serif;fill:#2563eb}\n    .xj26{font:700 12.5px Inter,sans-serif;fill:#0d9488}\n    .vj26{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .rj26{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .armj26{fill:rgba(59,130,246,.13);stroke:#334155;stroke-width:2}\n    .prmj26{fill:rgba(217,119,6,.20);stroke:#b45309;stroke-width:1.8}\n    .cardj26{fill:rgba(100,116,139,.07);stroke:rgba(100,116,139,.28);stroke-width:1.4;rx:10}\n  </style>\n\n  <!-- Title (ample clear margin above diagram!) -->\n  <text x=\"16\" y=\"22\" class=\"tj26\" style=\"font-size:13.5px;\">Final 9/6/2026 · Q(2) (ACE 351) — 2R + Prismatic L₃ (Variable) D-H Frames</text>\n  <text x=\"16\" y=\"39\" class=\"sj26\">Dr. Tarek's Exact Variation: Last Joint Changed from Rotary (θ₃) → Prismatic (L₃ var)!</text>\n  <line x1=\"16\" y1=\"48\" x2=\"724\" y2=\"48\" stroke=\"rgba(100,116,139,.18)\" stroke-width=\"1\"/>\n\n  <!-- Robot Diagram Group shifted cleanly down +52px so NOTHING touches title! -->\n  <g transform=\"translate(0, 52)\">\n    <!-- Universe Reference Frame (top-left) -->\n    <g stroke=\"#64748b\" stroke-width=\"1.6\">\n      <line x1=\"58\" y1=\"106\" x2=\"106\" y2=\"106\" marker-end=\"url(#auj26)\"/>\n      <line x1=\"58\" y1=\"106\" x2=\"58\" y2=\"62\" marker-end=\"url(#auj26)\"/>\n      <line x1=\"58\" y1=\"106\" x2=\"34\" y2=\"128\" marker-end=\"url(#auj26)\"/>\n    </g>\n    <text x=\"110\" y=\"110\" class=\"sj26\" style=\"font-weight:700;\">X_U</text>\n    <text x=\"50\" y=\"56\" class=\"sj26\">Y_U</text>\n    <text x=\"18\" y=\"138\" class=\"sj26\">Z_U</text>\n\n    <!-- Ground Base Support -->\n    <line x1=\"54\" y1=\"308\" x2=\"150\" y2=\"308\" stroke=\"#64748b\" stroke-width=\"2.2\"/>\n    <path d=\"M62,308 L54,318 M76,308 L68,318 M90,308 L82,318 M104,308 L96,318 M118,308 L110,318 M132,308 L124,318 M146,308 L138,318\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <rect x=\"90\" y=\"274\" width=\"24\" height=\"34\" fill=\"rgba(100,116,139,.15)\" stroke=\"#475569\" stroke-width=\"1.8\"/>\n\n    <!-- Link 1 (L1): from J0 (102, 270) to J1 (232, 210) -->\n    <g transform=\"translate(102,270) rotate(-24.8)\">\n      <rect x=\"0\" y=\"-11\" width=\"144\" height=\"22\" rx=\"11\" class=\"armj26\"/>\n      <line x1=\"16\" y1=\"0\" x2=\"128\" y2=\"0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/>\n    </g>\n    <text x=\"148\" y=\"226\" class=\"tj26\">L₁</text>\n\n    <!-- Link 2 (L2) + Prismatic Telescopic Rod (L3 var): from J1 (232, 210) along -55 deg -->\n    <g transform=\"translate(232,210) rotate(-55)\">\n      <rect x=\"0\" y=\"-12\" width=\"118\" height=\"24\" rx=\"10\" class=\"armj26\"/>\n      <rect x=\"112\" y=\"-6.5\" width=\"66\" height=\"13\" rx=\"3\" class=\"prmj26\"/>\n      <path d=\"M178,-12 C192,-12 195,-4 195,0 C195,4 192,12 178,12\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n      <line x1=\"124\" y1=\"20\" x2=\"174\" y2=\"20\" stroke=\"#d97706\" stroke-width=\"2\" marker-start=\"url(#avj26)\" marker-end=\"url(#avj26)\"/>\n    </g>\n    <!-- Labels placed cleanly in open white space away from Z2 axis! -->\n    <text x=\"206\" y=\"138\" class=\"tj26\">L₂ (const)</text>\n    <text x=\"352\" y=\"120\" class=\"vj26\">L₃ (P var!)</text>\n    <text x=\"354\" y=\"68\" class=\"tj26\">H</text>\n\n    <!-- Joint 0 (J0) Frame -->\n    <line x1=\"102\" y1=\"270\" x2=\"216\" y2=\"270\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#axj26)\"/>\n    <text x=\"222\" y=\"274\" class=\"xj26\">X₀ (∥ X_U)</text>\n    <circle cx=\"102\" cy=\"270\" r=\"14\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <circle cx=\"102\" cy=\"270\" r=\"4.2\" fill=\"#2563eb\"/>\n    <text x=\"68\" y=\"256\" class=\"zj26\">⊙ Z₀</text>\n    <path d=\"M156,270 A54,54 0 0,0 151,247\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#avj26)\"/>\n    <text x=\"164\" y=\"260\" class=\"vj26\">θ₁</text>\n\n    <!-- Joint 1 (J1) Frame -->\n    <line x1=\"232\" y1=\"210\" x2=\"340\" y2=\"160\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#axj26)\"/>\n    <text x=\"346\" y=\"162\" class=\"xj26\">X₁</text>\n    <path d=\"M292,182 A66,66 0 0,0 270,156\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#avj26)\"/>\n    <text x=\"294\" y=\"164\" class=\"vj26\">θ₂</text>\n\n    <!-- Z2 == Z_H along Link 2 & L3 -->\n    <line x1=\"232\" y1=\"210\" x2=\"362\" y2=\"24\" stroke=\"#2563eb\" stroke-width=\"2.5\" marker-end=\"url(#azj26)\"/>\n    <text x=\"368\" y=\"30\" class=\"zj26\">Z₂ ≡ Z_H</text>\n\n    <!-- X2 at Z1 ∩ Z2 (Joint 1), 90 deg CCW (up-left) -->\n    <line x1=\"232\" y1=\"210\" x2=\"156\" y2=\"157\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#axj26)\"/>\n    <text x=\"130\" y=\"156\" class=\"xj26\">X₂</text>\n    <path d=\"M220,201 L228,190 L239,198\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.6\"/>\n    <text x=\"166\" y=\"150\" class=\"vj26\">90°+θ₂</text>\n\n    <!-- Joint 1 Circle on top -->\n    <circle cx=\"232\" cy=\"210\" r=\"14\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <circle cx=\"232\" cy=\"210\" r=\"4.5\" fill=\"#dc2626\"/>\n    <text x=\"248\" y=\"230\" class=\"zj26\">⊙ Z₁</text>\n    <text x=\"248\" y=\"244\" class=\"rj26\">(Z₁ ∩ Z₂!)</text>\n\n    <!-- X_H at Hand H (334, 64) strictly PARALLEL to X2 forever! -->\n    <line x1=\"334\" y1=\"64\" x2=\"274\" y2=\"22\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#axj26)\"/>\n    <text x=\"242\" y=\"26\" class=\"xj26\">X_H</text>\n    <text x=\"162\" y=\"72\" class=\"sj26\" style=\"fill:#0d9488;\">X_H ∥ X₂ forever</text>\n    <text x=\"172\" y=\"86\" class=\"vj26\">⇒ θ₂₋H = 0°!</text>\n  </g>\n\n  <!-- Right-Side Comparison Card (vertically balanced inside 390px height) -->\n  <rect x=\"446\" y=\"74\" width=\"280\" height=\"284\" class=\"cardj26\"/>\n  <text x=\"460\" y=\"98\" class=\"tj26\" style=\"fill:#2563eb;\">🔄 What Changed vs. L05 Slide 15?</text>\n\n  <rect x=\"458\" y=\"110\" width=\"256\" height=\"66\" rx=\"8\" fill=\"rgba(100,116,139,.09)\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1.2\"/>\n  <text x=\"468\" y=\"128\" class=\"sj26\" style=\"font-weight:700;\">L05 Slide 15 (Original — Last Joint Rotary):</text>\n  <text x=\"468\" y=\"147\" class=\"tj26\" style=\"font-size:11.5px;\">Row 2→H: θ = θ₃ (var)  |  d = L₂+L₃ (const)</text>\n  <text x=\"468\" y=\"165\" class=\"sj26\">Variables: θ₁, θ₂, θ₃ (3R)</text>\n\n  <rect x=\"458\" y=\"186\" width=\"256\" height=\"80\" rx=\"8\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"1.5\"/>\n  <text x=\"468\" y=\"205\" class=\"vj26\">★ THIS EXAM Q(2) (Last Joint Prismatic!):</text>\n  <text x=\"468\" y=\"225\" class=\"tj26\" style=\"font-size:11.5px;\">Row 0→1:  θ₁   |   0      | L₁ |   0°</text>\n  <text x=\"468\" y=\"241\" class=\"tj26\" style=\"font-size:11.5px;\">Row 1→2: 90°+θ₂ |   0      |  0 | +90°</text>\n  <text x=\"468\" y=\"257\" class=\"rj26\" style=\"font-size:11.5px;\">Row 2→H:  0°   | L₂+L₃(v) |  0 |   0°</text>\n\n  <rect x=\"458\" y=\"276\" width=\"256\" height=\"68\" rx=\"8\" fill=\"rgba(13,148,136,.09)\" stroke=\"rgba(13,148,136,.35)\" stroke-width=\"1.2\"/>\n  <text x=\"468\" y=\"295\" class=\"xj26\" style=\"font-size:11px;\">✓ Alternate Valid Drawing (X₂ 90° CW):</text>\n  <text x=\"468\" y=\"313\" class=\"sj26\">Row 1→2 becomes: θ₂ − 90° | 0 | 0 | −90°</text>\n  <text x=\"468\" y=\"330\" class=\"sj26\">Both give identical ⁰T_H &amp; hand position!</text>\n</svg>",
            "caption": "📐 Native Diagram: ACE 351 Final (9th June 2026) Q(2) — Dr. Tarek's Exact Variation Changing Last Joint from Rotary (θ₃) to Prismatic (L₃ variable)!"
          }
        },
        {
          "title": "6. Live D-H Whiteboard Solutions (Pre-Midterm Solving Session): Pr. 2.18 (RPP), Pr. 2.19 (SCARA) & Pr. 2.20 (Final 4/6/2017 RPR!)",
          "titleAr": "6. حلول السبورة الفعلية + مسائل الكتاب: Pr. 2.18 (RPP) و Pr. 2.19 (SCARA وفخ 2d₂) و Pr. 2.20 (فاينل 4/6/2017 بوضع الصفر!)",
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
          "diagram": {
            "svg": "<div style=\"display:flex;flex-direction:column;gap:16px;\"><svg viewBox=\"0 0 740 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pr. 2.18 3-DOF Wall-Painting Cylindrical RPP Robot D-H Frames\">\n  <defs>\n    <marker id=\"az218\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"ax218\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"av218\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"ar218\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"au218\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .t218{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s218{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .z218{font:700 12.5px Inter,sans-serif;fill:#2563eb}\n    .x218{font:700 12.5px Inter,sans-serif;fill:#0d9488}\n    .v218{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .r218{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .body218{fill:rgba(59,130,246,.11);stroke:#475569;stroke-width:1.8}\n    .blk218{fill:rgba(13,148,136,.13);stroke:#0f766e;stroke-width:1.8}\n    .card218{fill:rgba(100,116,139,.07);stroke:rgba(100,116,139,.28);stroke-width:1.4;rx:10}\n  </style>\n\n  <!-- Title Bar -->\n  <text x=\"16\" y=\"22\" class=\"t218\" style=\"font-size:13.5px;\">Pr. 2.18 · 3-DOF Wall-Painting RPP Robot (Skew Block Offset l₅)</text>\n  <text x=\"16\" y=\"38\" class=\"s218\">Z₀ ≡ Z₁ (UP)  ·  Z₁, Z₂ Skew by l₅ (α = −90°)  ·  X₂ collinear with X₁  ·  X_H given DOWN (θ = +90°)</text>\n\n  <!-- Base plate & Universe frame -->\n  <polygon points=\"88,288 188,262 248,282 148,308\" fill=\"rgba(100,116,139,.12)\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <!-- Universe Frame U -->\n  <g stroke=\"#64748b\" stroke-width=\"1.6\">\n    <line x1=\"68\" y1=\"294\" x2=\"68\" y2=\"254\" marker-end=\"url(#au218)\"/>\n    <line x1=\"68\" y1=\"294\" x2=\"108\" y2=\"306\" marker-end=\"url(#au218)\"/>\n    <line x1=\"68\" y1=\"294\" x2=\"100\" y2=\"274\" marker-end=\"url(#au218)\"/>\n  </g>\n  <text x=\"54\" y=\"254\" class=\"s218\">Z_U</text>\n  <text x=\"110\" y=\"314\" class=\"s218\">X_U</text>\n  <text x=\"102\" y=\"274\" class=\"s218\">Y_U</text>\n  <text x=\"16\" y=\"328\" class=\"s218\">Base offsets l₁, l₂, l₃ → in ᵁT₀ (outside D-H table)</text>\n\n  <!-- Vertical Rotary Column (Joint 0) -->\n  <rect x=\"154\" y=\"96\" width=\"28\" height=\"186\" rx=\"4\" class=\"body218\"/>\n  <ellipse cx=\"168\" cy=\"96\" rx=\"14\" ry=\"5\" fill=\"rgba(59,130,246,.22)\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n  <ellipse cx=\"168\" cy=\"282\" rx=\"16\" ry=\"6\" fill=\"rgba(59,130,246,.20)\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n\n  <!-- Rotary arrow theta_0 -->\n  <path d=\"M142,256 A28,10 0 1,0 194,256\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#av218)\"/>\n  <text x=\"200\" y=\"260\" class=\"v218\">θ₀ (R)</text>\n\n  <!-- Z0 == Z1 vertical UP -->\n  <line x1=\"168\" y1=\"282\" x2=\"168\" y2=\"54\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#az218)\"/>\n  <text x=\"176\" y=\"66\" class=\"z218\">Z₀ ≡ Z₁</text>\n\n  <!-- X0 parallel to X_U at base -->\n  <line x1=\"168\" y1=\"278\" x2=\"292\" y2=\"314\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax218)\"/>\n  <text x=\"298\" y=\"318\" class=\"x218\">X₀ (∥ X_U)</text>\n\n  <!-- Sliding Block (Joint 1) -->\n  <polygon points=\"140,162 196,148 228,160 172,174\" class=\"blk218\"/>\n  <polygon points=\"140,162 172,174 172,208 140,196\" class=\"blk218\"/>\n  <polygon points=\"172,174 228,160 228,194 172,208\" class=\"blk218\"/>\n  <text x=\"100\" y=\"182\" class=\"s218\">Block</text>\n  <text x=\"92\" y=\"195\" class=\"s218\">(Joint 1)</text>\n\n  <!-- Vertical slide l4 (Prismatic) -->\n  <line x1=\"126\" y1=\"276\" x2=\"126\" y2=\"180\" stroke=\"#d97706\" stroke-width=\"1.9\" stroke-dasharray=\"4 2\" marker-start=\"url(#av218)\" marker-end=\"url(#av218)\"/>\n  <text x=\"92\" y=\"232\" class=\"v218\">l₄ (P)</text>\n\n  <!-- Horizontal Skew Arm (Joint 2) mounted on front-right face of block (offset l5 along X1/X2) -->\n  <!-- Offset highlight line l5 between Z1 (168,180) and Z2 centerline (216,194) -->\n  <line x1=\"168\" y1=\"180\" x2=\"316\" y2=\"222\" stroke=\"#0d9488\" stroke-width=\"2.3\" marker-end=\"url(#ax218)\"/>\n  <circle cx=\"168\" cy=\"180\" r=\"3.5\" fill=\"#2563eb\"/>\n  <circle cx=\"216\" cy=\"194\" r=\"4\" fill=\"#dc2626\"/>\n  <line x1=\"168\" y1=\"180\" x2=\"216\" y2=\"194\" stroke=\"#dc2626\" stroke-width=\"3.2\"/>\n  <text x=\"180\" y=\"220\" class=\"r218\">l₅ (Skew!)</text>\n  <text x=\"322\" y=\"228\" class=\"x218\">X₁, X₂</text>\n  <text x=\"318\" y=\"242\" class=\"s218\">(X₂ ∥ X₁ forever)</text>\n\n  <!-- Horizontal Prismatic Rod along Z2 -->\n  <polygon points=\"205,190 326,120 335,134 214,204\" class=\"body218\"/>\n  <!-- Inner sliding rod -->\n  <polygon points=\"326,123 398,82 404,92 332,133\" fill=\"rgba(217,119,6,.18)\" stroke=\"#b45309\" stroke-width=\"1.6\"/>\n  <circle cx=\"401\" cy=\"87\" r=\"4\" fill=\"#2563eb\"/>\n  <text x=\"410\" y=\"84\" class=\"t218\">H</text>\n\n  <!-- Z2 == Z_H along horizontal rod -->\n  <line x1=\"216\" y1=\"194\" x2=\"438\" y2=\"66\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#az218)\"/>\n  <text x=\"424\" y=\"56\" class=\"z218\">Z₂ ≡ Z_H</text>\n\n  <!-- Stroke l6 (Prismatic) -->\n  <line x1=\"242\" y1=\"160\" x2=\"386\" y2=\"78\" stroke=\"#d97706\" stroke-width=\"1.9\" stroke-dasharray=\"4 2\" marker-start=\"url(#av218)\" marker-end=\"url(#av218)\"/>\n  <text x=\"292\" y=\"108\" class=\"v218\">l₆ (P var)</text>\n\n  <!-- X_H pointing DOWN from H -->\n  <line x1=\"401\" y1=\"87\" x2=\"401\" y2=\"152\" stroke=\"#0d9488\" stroke-width=\"2.3\" marker-end=\"url(#ax218)\"/>\n  <text x=\"408\" y=\"148\" class=\"x218\">X_H (given ↓)</text>\n  <text x=\"408\" y=\"162\" class=\"v218\">θ₂₋H = +90°</text>\n\n  <!-- Right-side Clean Summary Card -->\n  <rect x=\"486\" y=\"48\" width=\"240\" height=\"278\" class=\"card218\"/>\n  <text x=\"502\" y=\"72\" class=\"t218\" style=\"fill:#2563eb;\">📋 Exact Axis &amp; Parameter Map</text>\n\n  <text x=\"502\" y=\"96\" class=\"v218\">3 DOF Variables (3R/P → RPP):</text>\n  <text x=\"508\" y=\"114\" class=\"t218\">• θ₀ (Rotary) · l₄ (P) · l₆ (P)</text>\n\n  <text x=\"502\" y=\"138\" class=\"r218\">Internal Constant (Skew Block):</text>\n  <text x=\"508\" y=\"155\" class=\"t218\">• a₁₋₂ = l₅ (Z₁, Z₂ skew!)</text>\n\n  <text x=\"502\" y=\"179\" class=\"t218\" style=\"fill:#0d9488;\">Key Geometric Checks:</text>\n  <text x=\"508\" y=\"197\" class=\"s218\">• Z₀ ≡ Z₁ (coincident UP)</text>\n  <text x=\"508\" y=\"213\" class=\"s218\">• X₁ ∥ X₀ at θ₀ = 0°</text>\n  <text x=\"508\" y=\"229\" class=\"s218\">• RHR Z₁ → Z₂ about X₂: α = −90°</text>\n  <text x=\"508\" y=\"245\" class=\"s218\">• X₂ ∥ X₁ forever ⇒ θ₁₋₂ = 0°</text>\n  <text x=\"508\" y=\"261\" class=\"s218\">• X_H ↓ about Z₂ ⇒ θ₂₋H = +90°</text>\n\n  <rect x=\"498\" y=\"274\" width=\"216\" height=\"40\" rx=\"7\" fill=\"rgba(13,148,136,.12)\" stroke=\"#0d9488\" stroke-width=\"1.2\"/>\n  <text x=\"606\" y=\"291\" text-anchor=\"middle\" class=\"t218\" style=\"fill:#0d9488;font-size:11px;\">Exam Rule: Drawing + Table ONLY</text>\n  <text x=\"606\" y=\"306\" text-anchor=\"middle\" class=\"s218\" style=\"font-size:10px;\">(No 4×4 matrix multiplication needed)</text>\n</svg><svg viewBox=\"0 0 740 365\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pr. 2.19 4-DOF RRPR SCARA Robot D-H Frames and 2d2 Stacked Offset Sketch\">\n  <defs>\n    <marker id=\"az219\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"ax219\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"av219\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"ar219\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"au219\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .t219{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s219{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .z219{font:700 12.5px Inter,sans-serif;fill:#2563eb}\n    .x219{font:700 12.5px Inter,sans-serif;fill:#0d9488}\n    .v219{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .r219{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .l219{fill:rgba(59,130,246,.12);stroke:#475569;stroke-width:1.8}\n    .l2b219{fill:rgba(13,148,136,.13);stroke:#0f766e;stroke-width:1.8}\n    .card219{fill:rgba(100,116,139,.07);stroke:rgba(100,116,139,.28);stroke-width:1.4;rx:10}\n  </style>\n\n  <!-- Title -->\n  <text x=\"16\" y=\"22\" class=\"t219\" style=\"font-size:13.5px;\">Pr. 2.19 · 4-DOF SCARA (RRPR) Robot — Stacked 2d₂ Offset &amp; x₂ ∥ x₃ Trap</text>\n  <text x=\"16\" y=\"38\" class=\"s219\">Z₀, Z₁ UP  ·  Z₂ ≡ Z₃ ≡ Z_H DOWN (α₁₋₂ = 180°, α₂₋₃ = 0°)  ·  X₂ ∥ X₃ forever (θ₂₋₃ = 0°)</text>\n\n  <!-- Base Pedestal & Universe Frame -->\n  <ellipse cx=\"360\" cy=\"274\" rx=\"44\" ry=\"15\" fill=\"rgba(100,116,139,.14)\" stroke=\"#64748b\" stroke-width=\"1.6\"/>\n  <rect x=\"344\" y=\"160\" width=\"32\" height=\"114\" rx=\"3\" class=\"l219\"/>\n  <!-- Universe Frame U -->\n  <g stroke=\"#64748b\" stroke-width=\"1.5\">\n    <line x1=\"360\" y1=\"274\" x2=\"360\" y2=\"238\" marker-end=\"url(#au219)\"/>\n    <line x1=\"360\" y1=\"274\" x2=\"322\" y2=\"292\" marker-end=\"url(#au219)\"/>\n    <line x1=\"360\" y1=\"274\" x2=\"404\" y2=\"290\" marker-end=\"url(#au219)\"/>\n  </g>\n  <text x=\"366\" y=\"246\" class=\"s219\">Z_U</text>\n  <text x=\"304\" y=\"299\" class=\"s219\">X_U</text>\n  <text x=\"408\" y=\"295\" class=\"s219\">Y_U</text>\n  <!-- Base height d1 -->\n  <line x1=\"418\" y1=\"274\" x2=\"418\" y2=\"164\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\" marker-start=\"url(#au219)\" marker-end=\"url(#au219)\"/>\n  <text x=\"424\" y=\"222\" class=\"s219\">d₁</text>\n  <text x=\"424\" y=\"235\" class=\"s219\">(∈ ᵁT₀)</text>\n\n  <!-- Link 1 (d3) from Joint 0 (360,160) to Joint 1 (248,128) -->\n  <polygon points=\"366,146 254,114 242,138 354,170\" class=\"l219\"/>\n  <!-- Link 1 midline X1 -->\n  <line x1=\"360\" y1=\"158\" x2=\"188\" y2=\"108\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax219)\"/>\n  <text x=\"166\" y=\"106\" class=\"x219\">X₁</text>\n  <text x=\"294\" y=\"160\" class=\"s219\">L₁ (d₃)</text>\n\n  <!-- X0 parallel to X_U at Link 1 midline -->\n  <line x1=\"360\" y1=\"158\" x2=\"292\" y2=\"210\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax219)\"/>\n  <text x=\"272\" y=\"222\" class=\"x219\">X₀</text>\n  <text x=\"296\" y=\"226\" class=\"s219\">(∥ X_U)</text>\n\n  <!-- Joint 0: Z0 UP & theta0 -->\n  <line x1=\"360\" y1=\"164\" x2=\"360\" y2=\"56\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#az219)\"/>\n  <text x=\"368\" y=\"66\" class=\"z219\">Z₀</text>\n  <path d=\"M344,100 A18,7 0 1,0 376,100\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#av219)\"/>\n  <text x=\"382\" y=\"102\" class=\"v219\">θ₀ (var!)</text>\n\n  <!-- Link 2 (d4) STACKED ON TOP of Link 1 at Joint 1 (248,112) going to Joint 2 (138,162) -->\n  <polygon points=\"256,96 146,146 134,170 244,120\" class=\"l2b219\"/>\n  <text x=\"184\" y=\"144\" class=\"s219\">L₂ (d₄)</text>\n\n  <!-- 2d2 vertical step at Joint 1 -->\n  <line x1=\"264\" y1=\"128\" x2=\"264\" y2=\"108\" stroke=\"#dc2626\" stroke-width=\"2.6\"/>\n  <text x=\"272\" y=\"122\" class=\"r219\">2d₂!</text>\n\n  <!-- Joint 1: Z1 UP & theta1 -->\n  <line x1=\"248\" y1=\"130\" x2=\"248\" y2=\"56\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#az219)\"/>\n  <text x=\"256\" y=\"66\" class=\"z219\">Z₁</text>\n  <path d=\"M232,84 A18,7 0 1,0 264,84\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#av219)\"/>\n  <text x=\"268\" y=\"86\" class=\"v219\">θ₁</text>\n\n  <!-- Link 2 midline X2 -->\n  <line x1=\"248\" y1=\"108\" x2=\"54\" y2=\"196\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax219)\"/>\n  <text x=\"32\" y=\"202\" class=\"x219\">X₂</text>\n\n  <!-- Vertical Prismatic Quill (Joint 2) + Rotary Wrist (Joint 3) + Hand H -->\n  <rect x=\"130\" y=\"160\" width=\"16\" height=\"62\" rx=\"2\" class=\"l219\"/>\n  <rect x=\"134\" y=\"222\" width=\"8\" height=\"36\" rx=\"1\" fill=\"rgba(217,119,6,.22)\" stroke=\"#b45309\" stroke-width=\"1.5\"/>\n  <circle cx=\"138\" cy=\"258\" r=\"3.5\" fill=\"#2563eb\"/>\n  <text x=\"148\" y=\"264\" class=\"t219\">H</text>\n\n  <!-- Z2 == Z3 == Z_H pointing DOWN -->\n  <line x1=\"138\" y1=\"160\" x2=\"138\" y2=\"342\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#az219)\"/>\n  <text x=\"146\" y=\"336\" class=\"z219\">Z₂ ≡ Z₃ ≡ Z_H (↓)</text>\n\n  <!-- X3 parallel to X2 FOREVER -->\n  <line x1=\"138\" y1=\"222\" x2=\"54\" y2=\"260\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax219)\"/>\n  <text x=\"30\" y=\"266\" class=\"x219\">X₃</text>\n\n  <!-- X_H parallel to X3 at theta3=0 -->\n  <line x1=\"138\" y1=\"258\" x2=\"54\" y2=\"296\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax219)\"/>\n  <text x=\"24\" y=\"302\" class=\"x219\">X_H</text>\n\n  <!-- Rotary arrow theta3 at Joint 3 -->\n  <path d=\"M123,238 A16,6 0 1,0 153,238\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#av219)\"/>\n  <text x=\"158\" y=\"242\" class=\"v219\">θ₃ (R)</text>\n\n  <!-- Quill Dimensions: d6 (X2 to X3), d5 - d6 (X3 to XH), total d5 -->\n  <line x1=\"176\" y1=\"160\" x2=\"176\" y2=\"222\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av219)\" marker-end=\"url(#av219)\"/>\n  <text x=\"184\" y=\"196\" class=\"v219\">d₆ (P var)</text>\n\n  <line x1=\"88\" y1=\"181\" x2=\"88\" y2=\"281\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-start=\"url(#au219)\" marker-end=\"url(#au219)\"/>\n  <text x=\"64\" y=\"232\" class=\"s219\" style=\"font-weight:700;\">d₅</text>\n  <text x=\"172\" y=\"284\" class=\"s219\">3→H: d = d₅ − d₆</text>\n\n  <!-- Right-Side Panel: Video 1 Side-View Sketch (2d2 vs Clevis) -->\n  <rect x=\"478\" y=\"48\" width=\"248\" height=\"304\" class=\"card219\"/>\n  <text x=\"492\" y=\"70\" class=\"t219\" style=\"fill:#2563eb;\">🧱 Video 1 Sketch: Why d = 2d₂?</text>\n\n  <!-- Case 1: Stacked Links (SCARA) -->\n  <rect x=\"492\" y=\"82\" width=\"220\" height=\"84\" rx=\"8\" fill=\"rgba(220,38,38,.06)\" stroke=\"rgba(220,38,38,.35)\" stroke-width=\"1.2\"/>\n  <text x=\"502\" y=\"99\" class=\"r219\">1) Stacked Links (SCARA) ⇒ d = 2d₂</text>\n  <!-- Bottom Link 1 -->\n  <rect x=\"514\" y=\"132\" width=\"96\" height=\"22\" rx=\"3\" class=\"l219\"/>\n  <line x1=\"504\" y1=\"143\" x2=\"620\" y2=\"143\" stroke=\"#0d9488\" stroke-width=\"1.3\" stroke-dasharray=\"4 2\"/>\n  <!-- Top Link 2 -->\n  <rect x=\"572\" y=\"110\" width=\"96\" height=\"22\" rx=\"3\" class=\"l2b219\"/>\n  <line x1=\"562\" y1=\"121\" x2=\"678\" y2=\"121\" stroke=\"#0d9488\" stroke-width=\"1.3\" stroke-dasharray=\"4 2\"/>\n  <!-- Joint Pin -->\n  <line x1=\"592\" y1=\"104\" x2=\"592\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <!-- 2d2 Arrow -->\n  <line x1=\"686\" y1=\"121\" x2=\"686\" y2=\"143\" stroke=\"#dc2626\" stroke-width=\"2\" marker-start=\"url(#ar219)\" marker-end=\"url(#ar219)\"/>\n  <text x=\"692\" y=\"136\" class=\"r219\">2d₂</text>\n\n  <!-- Case 2: Clevis / Forked Joint -->\n  <rect x=\"492\" y=\"176\" width=\"220\" height=\"72\" rx=\"8\" fill=\"rgba(13,148,136,.07)\" stroke=\"rgba(13,148,136,.35)\" stroke-width=\"1.2\"/>\n  <text x=\"502\" y=\"193\" class=\"t219\" style=\"fill:#0d9488;font-size:11px;\">2) Clevis / Forked Joint ⇒ d = 0</text>\n  <!-- Forked U-Link -->\n  <path d=\"M514,206 L594,206 L594,213 L576,213 L576,227 L594,227 L594,234 L514,234 Z\" class=\"l219\"/>\n  <!-- Inner Link 2 centered on same midline -->\n  <rect x=\"580\" y=\"214\" width=\"88\" height=\"12\" rx=\"2\" class=\"l2b219\"/>\n  <line x1=\"504\" y1=\"220\" x2=\"678\" y2=\"220\" stroke=\"#0d9488\" stroke-width=\"1.4\" stroke-dasharray=\"4 2\"/>\n  <line x1=\"588\" y1=\"201\" x2=\"588\" y2=\"239\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"684\" y=\"224\" class=\"x219\" style=\"font-size:11px;\">d=0</text>\n\n  <!-- Critical Exam Traps Summary -->\n  <text x=\"494\" y=\"270\" class=\"t219\" style=\"font-size:11.5px;\">⚡ 3 Exam Traps on Pr. 2.19:</text>\n  <text x=\"494\" y=\"288\" class=\"s219\">• Row 0→1: θ₀ (NOT −90° 3D trap!)</text>\n  <text x=\"494\" y=\"305\" class=\"s219\">• Row 2→3: θ = 0° (X₂ ∥ X₃ forever), d = d₆</text>\n  <text x=\"494\" y=\"322\" class=\"s219\">• Row 3→H: θ = θ₃, d = d₅ − d₆</text>\n  <text x=\"494\" y=\"339\" class=\"s219\">• Z₃ pointed ↓ along Z₂ ⇒ α = 0°</text>\n</svg><svg viewBox=\"0 0 740 420\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Final 4-6-2017 Q2 and Textbook Pr. 2.20 3-DOF Planar RPR Spraying Robot with Zero-Pose Redraw\">\n  <defs>\n    <marker id=\"az220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"ax220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"av220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"au220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .t220{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s220{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .z220{font:700 12px Inter,sans-serif;fill:#2563eb}\n    .x220{font:700 12px Inter,sans-serif;fill:#0d9488}\n    .v220{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .r220{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .arm220{fill:rgba(59,130,246,.12);stroke:#334155;stroke-width:1.8}\n    .prm220{fill:rgba(217,119,6,.18);stroke:#b45309;stroke-width:1.6}\n    .box220{fill:rgba(100,116,139,.06);stroke:rgba(100,116,139,.26);stroke-width:1.3;rx:10}\n  </style>\n\n  <!-- Main Header -->\n  <text x=\"16\" y=\"21\" class=\"t220\" style=\"font-size:13.5px;\">Final 4/6/2017 · Q(2) [13 Marks] (= Pr. 2.20): 3-DOF Planar RPR Spraying Robot</text>\n  <text x=\"16\" y=\"36\" class=\"s220\">Dr. Tarek's 3-Row Method (0–1, 1–2, 2–H — NO Dummy Frame 3!) + Zero-Pose Redraw Trick</text>\n\n  <!-- TOP PANEL: Original Exam Bent Drawing -->\n  <rect x=\"14\" y=\"46\" width=\"712\" height=\"164\" class=\"box220\"/>\n  <text x=\"26\" y=\"64\" class=\"s220\" style=\"font-weight:700;\">1) Original Exam Figure (Bent Pose — l₁ base offset, l₂ prismatic var, l₃ nozzle const):</text>\n\n  <g stroke=\"#64748b\" stroke-width=\"1.5\">\n    <line x1=\"66\" y1=\"164\" x2=\"110\" y2=\"164\" marker-end=\"url(#au220)\"/>\n    <line x1=\"66\" y1=\"164\" x2=\"66\" y2=\"124\" marker-end=\"url(#au220)\"/>\n    <line x1=\"66\" y1=\"164\" x2=\"44\" y2=\"182\" marker-end=\"url(#au220)\"/>\n  </g>\n  <text x=\"114\" y=\"168\" class=\"s220\">X_U</text>\n  <text x=\"58\" y=\"118\" class=\"s220\">Y_U</text>\n  <text x=\"28\" y=\"192\" class=\"s220\">Z_U</text>\n\n  <line x1=\"148\" y1=\"130\" x2=\"148\" y2=\"188\" stroke=\"#475569\" stroke-width=\"2.2\"/>\n  <path d=\"M148,148 L210,148 A13,13 0 0,1 210,174 L148,174 Z\" class=\"arm220\"/>\n  <circle cx=\"210\" cy=\"161\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"66\" y1=\"196\" x2=\"210\" y2=\"196\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\" marker-start=\"url(#au220)\" marker-end=\"url(#au220)\"/>\n  <text x=\"138\" y=\"192\" text-anchor=\"middle\" class=\"s220\" style=\"font-weight:700;\">l₁ (∈ ᵁT₀)</text>\n\n  <g transform=\"translate(210,161) rotate(-23)\">\n    <rect x=\"10\" y=\"-10\" width=\"74\" height=\"20\" rx=\"3\" class=\"arm220\"/>\n    <rect x=\"84\" y=\"-5.5\" width=\"74\" height=\"11\" rx=\"2\" class=\"prm220\"/>\n    <line x1=\"64\" y1=\"0\" x2=\"106\" y2=\"0\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <line x1=\"4\" y1=\"22\" x2=\"154\" y2=\"22\" stroke=\"#d97706\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <text x=\"80\" y=\"36\" text-anchor=\"middle\" class=\"v220\" style=\"font-size:11px;\">l₂ (P var)</text>\n  </g>\n  <path d=\"M234,138 A24,24 0 0,1 234,180\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n  <text x=\"242\" y=\"136\" class=\"v220\" style=\"font-size:11px;\">θ₀</text>\n\n  <rect x=\"351\" y=\"76\" width=\"8\" height=\"24\" rx=\"2\" class=\"arm220\"/>\n  <circle cx=\"355\" cy=\"100\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <path d=\"M339,93 A18,10 0 0,1 371,93\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n  <text x=\"376\" y=\"106\" class=\"v220\" style=\"font-size:11px;\">θ₂</text>\n  <text x=\"376\" y=\"88\" class=\"s220\" style=\"font-weight:700;\">l₃ (const)</text>\n  <line x1=\"355\" y1=\"76\" x2=\"314\" y2=\"76\" stroke=\"#0d9488\" stroke-width=\"2.1\" marker-end=\"url(#ax220)\"/>\n  <text x=\"284\" y=\"80\" class=\"x220\" style=\"font-size:11.5px;\">X_H</text>\n  <line x1=\"355\" y1=\"76\" x2=\"355\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"2.1\" marker-end=\"url(#az220)\"/>\n  <text x=\"364\" y=\"64\" class=\"z220\" style=\"font-size:11.5px;\">Z_H</text>\n\n  <rect x=\"444\" y=\"74\" width=\"268\" height=\"122\" rx=\"8\" fill=\"rgba(217,119,6,.10)\" stroke=\"rgba(217,119,6,.42)\" stroke-width=\"1.3\"/>\n  <text x=\"456\" y=\"94\" class=\"v220\">💡 Zero-Pose Trick + Dr. Tarek's Rule:</text>\n  <text x=\"456\" y=\"114\" class=\"t220\" style=\"font-size:11px;\">1) Redraw STRETCHED FLAT (θ₀=0, θ₂=0)!</text>\n  <text x=\"456\" y=\"133\" class=\"x220\" style=\"font-size:11px;\">2) Stop at 2–H (3 DOF = 3 rows, NO Frame 3!)</text>\n  <text x=\"456\" y=\"151\" class=\"s220\">Set Z_H ∥ Z₂ (⊙ out of page) &amp; X_H along l₃</text>\n  <text x=\"456\" y=\"167\" class=\"s220\">⇒ Row 2–H: θ = θ₂−90°, d = 0, a = l₃, α = 0°!</text>\n  <text x=\"456\" y=\"184\" class=\"r220\" style=\"font-size:10px;\">(Niku manual's Frame 3 is only if Z_H forced along l₃)</text>\n\n  <!-- BOTTOM PANEL: ZERO POSE REDRAW (Dr. Tarek's 3-Row 0-1, 1-2, 2-H!) -->\n  <g transform=\"translate(0, 30)\">\n    <rect x=\"14\" y=\"190\" width=\"712\" height=\"190\" class=\"box220\" style=\"fill:rgba(13,148,136,.05);stroke:rgba(13,148,136,.35);\"/>\n    <text x=\"26\" y=\"209\" class=\"x220\" style=\"font-size:12.5px;\">2) ZERO-POSE REDRAW (θ₀ = 0°, θ₂ = 0°) — Dr. Tarek's 3-Row Frames (0, 1, 2, H · NO Frame 3!)</text>\n\n    <rect x=\"34\" y=\"284\" width=\"66\" height=\"20\" rx=\"4\" fill=\"rgba(100,116,139,.14)\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <text x=\"67\" y=\"320\" text-anchor=\"middle\" class=\"s220\">l₁ (ᵁT₀)</text>\n\n    <rect x=\"100\" y=\"283\" width=\"96\" height=\"22\" rx=\"4\" class=\"arm220\"/>\n    <rect x=\"196\" y=\"288\" width=\"94\" height=\"12\" rx=\"2\" class=\"prm220\"/>\n    <line x1=\"108\" y1=\"320\" x2=\"282\" y2=\"320\" stroke=\"#d97706\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <text x=\"195\" y=\"334\" text-anchor=\"middle\" class=\"v220\">l₂ (var → Row 1–2)</text>\n\n    <rect x=\"290\" y=\"289\" width=\"92\" height=\"10\" rx=\"2\" class=\"arm220\"/>\n    <polygon points=\"382,288 396,294 382,300\" fill=\"#334155\"/>\n    <line x1=\"296\" y1=\"320\" x2=\"390\" y2=\"320\" stroke=\"#0d9488\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-start=\"url(#ax220)\" marker-end=\"url(#ax220)\"/>\n    <text x=\"343\" y=\"334\" text-anchor=\"middle\" class=\"x220\" style=\"font-size:11px;\">a = l₃ (Row 2–H)</text>\n\n    <!-- Frame 0 & Frame 1 at Joint 0 -->\n    <line x1=\"100\" y1=\"294\" x2=\"162\" y2=\"294\" stroke=\"#0d9488\" stroke-width=\"2\" marker-end=\"url(#ax220)\"/>\n    <text x=\"158\" y=\"286\" class=\"x220\" style=\"font-size:11px;\">X₀</text>\n    <line x1=\"100\" y1=\"294\" x2=\"246\" y2=\"294\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <text x=\"234\" y=\"284\" class=\"z220\" style=\"font-size:11.5px;\">Z₁ →</text>\n    <line x1=\"100\" y1=\"294\" x2=\"100\" y2=\"228\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <path d=\"M100,282 L112,282 L112,294\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.4\"/>\n    <text x=\"108\" y=\"238\" class=\"x220\">X₁ ↑</text>\n    <text x=\"108\" y=\"253\" class=\"v220\" style=\"font-size:10.5px;\">θ₀+90°, α=+90°</text>\n    <line x1=\"100\" y1=\"294\" x2=\"62\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"100\" cy=\"294\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <circle cx=\"100\" cy=\"294\" r=\"2\" fill=\"#2563eb\"/>\n    <text x=\"42\" y=\"358\" class=\"z220\">⊙ Z₀</text>\n\n    <!-- Frame 2 at Joint 2 -->\n    <line x1=\"290\" y1=\"294\" x2=\"290\" y2=\"228\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <text x=\"298\" y=\"238\" class=\"x220\">X₂ ↑</text>\n    <text x=\"298\" y=\"253\" class=\"s220\" style=\"font-size:10.2px;\">(X₂ ∥ X₁ forever)</text>\n    <line x1=\"290\" y1=\"294\" x2=\"254\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"290\" cy=\"294\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"234\" y=\"358\" class=\"z220\">⊙ Z₂</text>\n\n    <!-- Frame H at Tip (Z_H || Z2 out of page, X_H along l3!) -->\n    <line x1=\"396\" y1=\"294\" x2=\"454\" y2=\"294\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <text x=\"416\" y=\"284\" class=\"x220\">X_H →</text>\n    <line x1=\"396\" y1=\"294\" x2=\"366\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"396\" cy=\"294\" r=\"4.5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"346\" y=\"358\" class=\"z220\">⊙ Z_H (∥ Z₂)</text>\n    <text x=\"396\" y=\"276\" text-anchor=\"middle\" class=\"t220\" style=\"font-size:11px;\">H</text>\n\n    <!-- Right-Side Dr. Tarek 3-Row Table Card -->\n    <rect x=\"466\" y=\"202\" width=\"248\" height=\"168\" rx=\"8\" fill=\"var(--surface,#fff)\" stroke=\"rgba(37,99,235,.38)\" stroke-width=\"1.4\"/>\n    <text x=\"478\" y=\"221\" class=\"t220\" style=\"fill:#2563eb;font-size:11.5px;\">📋 Dr. Tarek 3-Row Table (0–1, 1–2, 2–H)</text>\n    <text x=\"478\" y=\"241\" class=\"s220\" style=\"font-weight:700;\">Link |    θ     |   d    | a  |   α</text>\n    <line x1=\"476\" y1=\"248\" x2=\"704\" y2=\"248\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1\"/>\n    <text x=\"478\" y=\"268\" class=\"t220\" style=\"font-size:11.2px;\">0–1  | θ₀ + 90° |   0    | 0  | +90°</text>\n    <text x=\"478\" y=\"288\" class=\"v220\" style=\"font-size:11.2px;\">1–2  |    0°    | l₂(v)  | 0  | −90°</text>\n    <text x=\"478\" y=\"308\" class=\"x220\" style=\"font-size:11.2px;\">2–H  | θ₂ − 90° |   0    | l₃ |   0°</text>\n    <line x1=\"476\" y1=\"320\" x2=\"704\" y2=\"320\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1\"/>\n    <text x=\"478\" y=\"338\" class=\"t220\" style=\"font-size:10.5px;fill:#0d9488;\">ᵁT_H = Trans(l₁,0,0) · A₁ · A₂ · A₃ ✔</text>\n    <text x=\"478\" y=\"356\" class=\"s220\" style=\"font-size:9.8px;\">(Exact 3D pos! Book manual used 2-3/3-H only for Z_H∥l₃)</text>\n  </g>\n</svg></div>",
            "caption": "📐 Native Vector Technical Diagrams for All 3 Ch. 2 D-H Robots: Pr. 2.18 (Skew RPP), Pr. 2.19 (4-DOF SCARA + 2d₂ Sketch) & Pr. 2.20 / Final 4/6/2017 Q(2) (Zero-Pose Redraw Trick!)"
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
          "title": "7. 🎙️ D-H Problem-Solving Recording Notes: Final Exam Format, Video 1 Sketch & Critical Traps",
          "titleAr": "7. 🎙️ ملاحظات ريكورد محاضرة حل الـ D-H: نظام الفاينال ورسمة الفيديو الأول وأهم الفخاخ",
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
            },
            {
              "head": "🧭 Axis-Simplification Tricks from the Solved Sheets (Z₃ Down, Infinite X₃ & Thumb Rule)",
              "en": "• <strong>Choosing <code>Z<sub>3</sub></code> DOWN in <code>Pr. 2.19</code>:</strong> Rotary <code>Z<sub>3</sub></code> can point up or down — choosing it <strong>DOWN</strong> (matching <code>Z<sub>2</sub></code> &amp; <code>Z<sub>H</sub></code>) makes <code>α = 0°</code> in both rows <code>2→3</code> and <code>3→H</code>!<br>• <strong>Infinite <code>X<sub>3</sub></code> Choice:</strong> Because <code>Z<sub>2</sub> ≡ Z<sub>3</sub></code> are coincident, <code>X<sub>3</sub></code> has infinitely many valid directions — always pick the clean special case <strong><code>X<sub>3</sub> ∥ X<sub>2</sub></code></strong> (parallel forever ⇒ <code>θ = 0°</code>).<br>• <strong>RHR Thumb Rule:</strong> Point your right thumb along the rotation axis (<code>X<sub>new</sub></code> for <code>α</code>, <code>Z<sub>old</sub></code> for <code>θ</code>) and curl fingers from the <em>old</em> axis to the <em>new</em> axis.",
              "ar": "• <strong>اختيار <code>Z<sub>3</sub></code> لأسفل في <code>Pr. 2.19</code>:</strong> رغم إن اتجاه <code>Z<sub>3</sub></code> ممكن يكون لأعلى، خليناه <strong>لأسفل</strong> زي <code>Z<sub>2</sub></code> و<code>Z<sub>H</sub></code> عشان نسهّل الجدول وتبقى <code>α = 0°</code>!<br>• <strong>مكان <code>X<sub>3</sub></code> عدد لا نهائي:</strong> لأن <code>Z<sub>2</sub> ≡ Z<sub>3</sub></code> منطبقان، نختار حالة خاصة مريحة وهي <strong><code>X<sub>3</sub> ∥ X<sub>2</sub></code> دائماً</strong> (فتكون <code>θ = 0°</code>).<br>• <strong>قاعدة الإبهام:</strong> الإبهام مع محور الدوران (<code>X</code> للـ <code>α</code> و<code>Z</code> للـ <code>θ</code>) ولِف صوابعك من المحور القديم للجديد."
            }
          ],
          "callout": {
            "type": "exam",
            "title": "🎓 FINAL EXAM DIRECT Q&A & END OF CURRICULUM [43:50–44:08]",
            "en": "• At <code>43:50</code> Dr. Tarek announced: <strong>«بكده انتهى المنهج بتاعنا»</strong> (ACE 322 curriculum officially ends right after D-H — <strong>Chapter 5 Trajectory Planning is NOT included!</strong>).<br>• When asked at <code>43:58</code>: <em>“In the Final Exam, will D-H ask for the A matrices, or the drawing and table?”</em> — Dr. Tarek answered immediately: <strong>«الرسمة والجدول» (The Frame Drawing &amp; D-H Table!)</strong>.",
            "ar": "• في الدقيقة <code>43:50</code> أعلن د. طارق: <strong>«بكده انتهى المنهج بتاعنا!»</strong> (المنهج ينتهي بعد D-H — <strong>شابتر 5 Trajectory Planning غير مقرر عليك!</strong>).<br>• وسأله طالب في <code>43:58</code>: «لو جه D-H هيطلب الماتريسيز ولا الرسمة والجدول؟» — أجاب الدكتور فوراً: <strong>«الرسمة والجدول!»</strong>"
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "44:09",
          "title": "⭐ DH Table Explained Simply | شرح Denavit–Hartenberg خطوة بخطوة (44:09) — Steven Ayman",
          "url": "https://youtu.be/5cHSlHXxW_8",
          "note": "شرح عربي مبسط خطوة بخطوة لتمثيل D-H: تعيين محاور Z و X وملء جدول (θ, d, a, α)."
        },
        {
          "lang": "AR",
          "featured": true,
          "duration": "59:23",
          "title": "⭐ Robotics Section #05 — Forward Kinematics & DH-Table (59:23) — Mohamed Khaled Farouk",
          "url": "https://youtu.be/DlAEYrcFFeY",
          "note": "شرح عربي عملي ممتاز ومفصل من الصفر للـ DH-Table (مناسب جداً لو لسه مش فاهمها وعايز تمشي خطوة بخطوة)."
        },
        {
          "lang": "AR",
          "featured": true,
          "duration": "21:13",
          "title": "⭐ Robotics: Lecture 05 (Examples on Forward Kinematics / D-H) (21:13) — Dr. Mahmoud Abdelrahim",
          "url": "https://youtu.be/5TZVdtnRU8g",
          "note": "أمثلة محلولة بالعربي على تطبيق D-H خطوة بخطوة."
        },
        {
          "lang": "EN",
          "featured": true,
          "duration": "10:40",
          "title": "⚡ Robotics DH Parameters (Standard vs Modified — ركز على Standard!) (10:40) — Kevin Wood",
          "url": "https://youtu.be/zmaUbNrbjzY",
          "note": "ملخص سريع جداً في 10 دقائق لقواعد D-H ومصفوفة التحويل (د. طارق يستخدم Standard D-H)."
        },
        {
          "lang": "EN",
          "featured": true,
          "duration": "25:53",
          "title": "📐 Representing Spatial Mechanisms: DH Parameters (25:53) — Van de Ven",
          "url": "https://youtu.be/FTXUjy6x0_g",
          "note": "شرح هندسي عميق لتعيين محاور D-H للآليات ثلاثية الأبعاد."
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
        }
      ],
      "quiz": [
        {
          "q": "In D-H frame assignment, how is the Z-axis assigned for a Prismatic joint vs. a Revolute joint?",
          "qAr": "في طريقة D-H، كيف يتم تحديد محور Z للمفصل الخطي (Prismatic) مقابل المفصل الدوراني (Revolute)؟",
          "options": [
            "Prismatic: along link width; Revolute: along link length",
            "Both always point vertically up",
            "Prismatic: along linear motion; Revolute: along axis of rotation",
            "Both perpendicular to motion"
          ],
          "correct": 2,
          "expEn": "Rule 2: Z points along the direction of sliding for a prismatic joint, and along the rotation axis for a revolute joint.",
          "expAr": "للمفصل الخطي (P) يكون Z في اتجاه الحركة الخطية، وللمفصل الدوراني (R) يكون Z منطبقاً على محور الدوران.",
          "level": "easy"
        },
        {
          "q": "Which of the 4 D-H parameters is the joint variable for a Prismatic (P) joint, and which for a Revolute (R) joint?",
          "qAr": "أي معامل من معاملات D-H الأربعة يكون متغيراً للمفصل الخطي (P)، وأيهم للمفصل الدوراني (R)؟",
          "options": [
            "α for P, a for R",
            "d for P, θ for R",
            "a for P, α for R",
            "θ for P, d for R"
          ],
          "correct": 1,
          "expEn": "d (translation along Z) is variable for a Prismatic joint; θ (rotation about Z) is variable for a Revolute joint. a and α are constant link dimensions.",
          "expAr": "المعامل d هو المتغير للمفصل الخطي (P)، والمعامل θ هو المتغير للمفصل الدوراني (R)، بينما a و α ثوابت هندسية للوصلة.",
          "level": "easy"
        },
        {
          "q": "If two consecutive Z-axes (Z_{n−1} and Z_n) INTERSECT, what is the value of link length a_n and how is X_n chosen?",
          "qAr": "إذا تقاطع محوران متتاليان Z_{n−1} و Z_n، ما قيمة a_n وكيف نختار X_n؟",
          "options": [
            "Not allowed in D-H",
            "a_n = L, X_n along Z_n",
            "a_n = 90°, X_n parallel to Z_0",
            "a_n = 0, X_n is perpendicular to the plane of both Z-axes at their intersection"
          ],
          "correct": 3,
          "expEn": "Intersecting Z-axes have zero perpendicular distance between them (a_n = 0), and X_n is drawn normal to their plane (direction of Z_{n−1} × Z_n).",
          "expAr": "لما يتقاطع المحوران تكون المسافة العمودية بينهما a_n = 0، ونرسم X_n عند نقطة التقاطع عمودياً على مستواهما.",
          "level": "medium"
        },
        {
          "q": "In the right-hand rule for finding α (rotation about X_n to bring Z_{n−1} to Z_n), pointing your right thumb along +X_n curls your fingers in which direction?",
          "qAr": "عند تطبيق قاعدة اليد اليمنى لتحديد إشارة α حول محور X_n، إلى أي اتجاه تشير الأصابع الملتفة عند توجيه الإبهام نحو +X_n؟",
          "options": [
            "Positive (+) angle direction",
            "Along Z_0",
            "Negative (−) angle direction",
            "Always 90°"
          ],
          "correct": 0,
          "expEn": "Point right thumb along +X_n: if turning Z_{n−1} to Z_n follows your curled fingers, α is POSITIVE (+); if against them, α is NEGATIVE (−).",
          "expAr": "وجّه إبهام اليد اليمنى مع +X_n: لو دوران Z القديم لـ Z الجديد مع اتجاه لفّ صوابعك تبقى α موجبة (+)، ولو عكسها تبقى سالبة (−).",
          "level": "medium"
        },
        {
          "level": "medium",
          "q": "A 4-DOF RRPR robot is modeled using Standard D-H parameters. How many total joint variables (θ_i or d_i) MUST appear in its 4-row D-H table?",
          "qAr": "روبوت من 4 درجات حرية (RRPR) يتم تمثيله بجدول D-H القياسي. كم متغير مفصل يجب أن يظهر في الجدول؟",
          "options": [
            "8 variables: θ and d for every row",
            "4 variables: three θ variables (for the 3 R joints) and one d variable (for the 1 P joint)",
            "3 variables only",
            "4 variables: all θ"
          ],
          "correct": 1,
          "expEn": "Golden D-H Verification Rule #2: Total joint variables MUST equal DOF — exactly 1 θ per R joint and 1 d per P joint (here 3 θ + 1 d = 4).",
          "expAr": "القاعدة الذهبية: عدد المتغيرات = عدد درجات الحرية (3 متغيرات θ للمفاصل الدورانية + متغير واحد d للمفصل الانزلاقي = 4)."
        },
        {
          "q": "In the general D-H matrix A_{n+1}, what is the 4th column (position vector)?",
          "qAr": "في مصفوفة D-H العامة A_{n+1}، ما هي عناصر العمود الرابع (عمود الموقع)؟",
          "options": [
            "[d Cθ, d Sθ, a, 1]^T",
            "[0, 0, d, 1]^T",
            "[a Cθ, a Sθ, d, 1]^T",
            "[a Sα, a Cα, d, 1]^T"
          ],
          "correct": 2,
          "expEn": "The 4th column of A_{n+1} is always [a cos θ, a sin θ, d, 1]^T.",
          "expAr": "العمود الرابع في مصفوفة D-H دائماً هو [a cos θ, a sin θ, d, 1]^T.",
          "level": "hard"
        },
        {
          "level": "hard",
          "q": "When consecutive joint axes Z_{i−1} and Z_i are SKEW (non-parallel and non-intersecting), how is the X_i axis uniquely determined?",
          "qAr": "عندما يكون محورا المفصلين المتتاليين Z_{i−1} و Z_i متخالفين (Skew — لا متوازيين ولا متقاطعين)، كيف يُحدد محور X_i؟",
          "options": [
            "Along the UNIQUE common normal perpendicular to BOTH Z_{i−1} and Z_i, pointing from Z_{i−1} toward Z_i (a_i > 0)",
            "Arbitrarily in any direction",
            "Parallel to Z_i",
            "Along the Y_i axis"
          ],
          "correct": 0,
          "expEn": "Two skew lines in 3D have exactly ONE common perpendicular line segment (length a_i > 0); X_i lies along this common normal pointing from Z_{i−1} to Z_i.",
          "expAr": "يوجد عمودي مشترك وحيد بين الخطين المتخالفين؛ يُوضع محور X_i على هذا العمودي المشترك متجهاً من Z_{i−1} إلى Z_i."
        },
        {
          "q": "Which axis is NEVER used for a translation or rotation in standard D-H transformations?",
          "qAr": "أي محور لا يُستخدم أبداً في الإزاحة أو الدوران داخل تحويلات D-H القياسية؟",
          "options": [
            "Z-axis",
            "X-axis",
            "All three are used",
            "Y-axis"
          ],
          "correct": 3,
          "expEn": "D-H uses only Z (θ, d) and X (a, α). Needing a Y-axis motion indicates an error in frame assignment (or tiny manufacturing misalignment).",
          "expAr": "طريقة D-H تعتمد على محوري Z و X فقط ولا تستخدم محور Y إطلاقاً.",
          "level": "trap"
        },
        {
          "level": "trap",
          "q": "In Standard D-H matrix A_{i} = Rot(z, θ_i) · Trans(z, d_i) · Trans(x, a_i) · Rot(x, α_i), can you swap Trans(x, a_i) and Trans(z, d_i) without changing A_i?",
          "qAr": "في مصفوفة D-H القياسية، هل يمكنك تبديل ترتيب Trans(x, a_i) مع Trans(z, d_i) بدون تغيير المصفوفة A_i؟",
          "options": [
            "No — only rotations commute",
            "Yes — all 4 matrices commute in any order",
            "YES — pure translations commute (Trans_z(d) · Trans_x(a) = Trans_x(a) · Trans_z(d)), AND Rot_z commutes with Trans_z, AND Rot_x commutes with Trans_x; however you CANNOT swap Z-operations past X-rotations!",
            "No — translations never commute"
          ],
          "correct": 2,
          "expEn": "Translations commute with each other, and a rotation commutes with a translation ALONG THE SAME AXIS (Rot_z·Trans_z = Trans_z·Rot_z), but Z-pair and X-pair do NOT commute past each other!",
          "expAr": "نعم! الإزاحات تتبادل مع بعضها، والدوران يتبادل مع الإزاحة على نفس المحور؛ لكن لا يجوز تبديل مجموعة Z بعد دوران X!"
        },
        {
          "q": "In the D-H table for a 3-DOF SCARA (RRP) robot with z0, z1 pointing UP and z2 pointing DOWN along the vertical quill d5, what is α_2 (row 1→2)?",
          "qAr": "في جدول D-H لروبوت SCARA حيث z0 و z1 لأعلى و z2 لأسفل، ما قيمة زاوية الالتواء α_2؟",
          "options": [
            "180°",
            "−90°",
            "90°",
            "0°"
          ],
          "correct": 0,
          "expEn": "To rotate z1 (pointing UP) so it aligns with z2 (pointing DOWN) about x2, we rotate by 180° → α_2 = 180°.",
          "expAr": "لأن z1 لأعلى و z2 لأسفل (عكس بعض تماماً)، نحتاج دوران 180° حول x2 إذن α_2 = 180°.",
          "level": "trap"
        },
        {
          "level": "trap",
          "q": "In Dr. Tarek's Lecture 8 Pr. 2.19 (4-DOF RRPR SCARA) Row 3→4, why did the doctor write d = d₅ − d₆ (subtracting d₆ instead of adding)?",
          "qAr": "في مسألة Pr. 2.19 (SCARA 4-DOF) بالمحاضرة 8 في الصف الأخير (3→4)، لماذا كتب د. طارق d = d₅ − d₆ بالطرح؟",
          "options": [
            "Because α = 90°",
            "It was a typo for d₅ + d₆",
            "Because the gripper offset d₆ goes OPPOSITE to the positive z₃ direction relative to d₅ along the same vertical axis!",
            "Because d₅ is always zero"
          ],
          "correct": 2,
          "expEn": "Dr. Tarek Lec 8 Video 2: Always check the arrow direction of z_{i−1}! Measuring from origin O₃ to O₄ along +z₃ moves +d₅ and back by −d₆ ⇒ d = d₅ − d₆.",
          "expAr": "نحسب d دائماً على طول اتجاه محور z السابق؛ ولأن المسافة إلى طرف الأداة تعود عكس الاتجاه نكتب d₅ − d₆."
        },
        {
          "level": "trap",
          "q": "In Dr. Tarek's Lecture 8 Video 1 sketch, why does a **clevis (forked) joint** have `d = 0` whereas **stacked overlapping links (SCARA)** have `d = 2d₂`?",
          "qAr": "في رسمة د. طارق بالفيديو الأول (م8)، لماذا يكون `d = 0` في المفصل المشقوق (Clevis/Forked) بينما يكون `d = 2d₂` في اللينكات المتراكبة فوق بعضها (SCARA)؟",
          "options": [
            "Because in a clevis joint both link centerlines lie in the SAME plane (zero vertical offset), whereas stacked links sit on top of each other separating their centerlines by 2d₂!",
            "Because a clevis joint is prismatic",
            "Because stacked links have α = 90°",
            "Both always have d = 0"
          ],
          "correct": 0,
          "expEn": "Each link has half-thickness d₂: when Link 2 sits on top of Link 1, the vertical distance between their midplanes along Z is d₂ + d₂ = 2d₂!",
          "expAr": "في الـ Clevis محورا اللينكين في نفس المستوى (d=0)، أما في اللينكات المتراكبة فوق بعضها فالمسافة الرأسية بين منتصف اللينك الأول والثاني = d₂ + d₂ = 2d₂!"
        },
        {
          "level": "trap",
          "q": "In Lecture 8 `Pr. 2.19` (4-DOF RRPR SCARA), why do `x₂` and `x₃` stay **parallel forever** (`θ = 0°` in row `2→3`), even though Joint 1 and Joint 2 rotate?",
          "qAr": "في مسألة `Pr. 2.19` (م8)، لماذا يظل المحوران `x₂` و `x₃` **متوازيين دائماً** (`θ = 0°` في صف `2→3`) رغم دوران المفاصل؟",
          "options": [
            "Because a joint rotates everything BEFORE it",
            "Because Joint 2 is a Prismatic (linear) sliding joint — it only translates along Z₂ without rotating Link 3 relative to Link 2!",
            "Because α = 180° locks x₂ and x₃",
            "Because X-axes can never rotate in D-H"
          ],
          "correct": 1,
          "expEn": "Dr. Tarek's golden rule: 'A joint only moves what comes AFTER it.' Joint 2 slides linearly along Z₂, so x₃ never rotates relative to x₂ (θ = 0°)!",
          "expAr": "المفصل 2 انزلاقي (Prismatic) يتحرك خطياً فقط على Z₂ ولا يُدير اللينك 3 بالنسبة للينك 2، فيظل x₂ ∥ x₃ دائماً!"
        },
        {
          "level": "medium",
          "q": "In Dr. Tarek's D-H completeness self-check, why are base-to-world offsets `(l₁, l₂, l₃)` NOT written inside the `0→H` D-H table?",
          "qAr": "في فحص اكتمال جدول D-H، لماذا لا نكتب مسافات القاعدة `(l₁, l₂, l₃)` بالنسبة للمحور الكوني داخل جدول `0→H`؟",
          "options": [
            "Because they belong to the End-Effector",
            "Because D-H tables never include lengths",
            "Because the D-H table only transforms from Joint 0 to the Hand H — external base offsets belong to the separate `^U T_0` matrix!",
            "Because l₁ + l₂ + l₃ = 0"
          ],
          "correct": 2,
          "expEn": "The D-H table covers internal joints 0 → H (so every internal link length & DOF variable must appear); Universe-to-Base offsets live in ^U T_0!",
          "expAr": "جدول D-H يحوّل من المفصل 0 إلى اليد H فقط (فيجب ظهور كل الأبعاد الداخلية)، أما إزاحات القاعدة عن الكون فتدخل في مصفوفة منفصلة ^U T_0."
        },
        {
          "level": "easy",
          "q": "What did Dr. Tarek explicitly confirm at `43:58` of Lecture 8 as the required answer format for a D-H Final Exam question?",
          "qAr": "ما الذي أكّده د. طارق صراحةً عند الدقيقة `43:58` في المحاضرة 8 كمطلوب في سؤال D-H بالفاينال؟",
          "options": [
            "Multiply all A₁·A₂·A₃·A₄ matrices symbolically by hand",
            "Write only the D-H table without drawing frames",
            "Derive the inverse kinematics Jacobian",
            "Draw the D-H coordinate frames cleanly on the robot AND fill out the D-H parameters table («الرسمة والجدول»)"
          ],
          "correct": 3,
          "expEn": "Dr. Tarek answered immediately: «الرسمة والجدول» (Frame Assignment Drawing + D-H Table — and table without drawing gets ZERO!).",
          "expAr": "أجاب د. طارق فوراً: «الرسمة والجدول» (والجدول بدون رسمة المحاور يأخذ صفراً!)."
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
        "lab_1.pdf"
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
          "title": "⚡ Raspberry Pi 4 Board Layout, PMIC (MXL7704-P4) & USB 2.0 vs. USB 3.0 Specs",
          "titleAr": "⚡ مخطط بوردة Raspberry Pi 4 وشريحة الطاقة (MXL7704-P4) ومقارنة USB 2.0 و USB 3.0",
          "en": "Exact hardware specs tested from <code>lab_1.pdf</code>: The onboard <strong>PMIC</strong> (Power Management IC) is <code><strong>MXL7704-P4</strong></code>, regulating the incoming USB-C supply into the board's power rails.",
          "ar": "تفاصيل هاردوير دقيقة من <code>lab_1.pdf</code>: شريحة تنظيم الطاقة (PMIC) اسمها <code><strong>MXL7704-P4</strong></code>، وده مخطط البوردة ومقارنة منافذ الـ USB:",
          "diagram": {
            "svg": "<svg viewBox=\"0 0 640 235\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Raspberry Pi 4 Model B Simplified Board Layout\">\n    <rect x=\"20\" y=\"16\" width=\"600\" height=\"202\" rx=\"16\" fill=\"#0f766e\" stroke=\"#0b4f4a\" stroke-width=\"3\"/>\n    <rect x=\"55\" y=\"30\" width=\"385\" height=\"26\" rx=\"4\" fill=\"#1e293b\"/>\n    <text x=\"247\" y=\"47\" fill=\"#f8fafc\" font-size=\"11.5\" text-anchor=\"middle\" font-weight=\"bold\">40-Pin GPIO Header (3.3V, 5V, GND, SPI, I2C, UART, PWM)</text>\n    <rect x=\"205\" y=\"80\" width=\"128\" height=\"76\" rx=\"8\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/>\n    <text x=\"269\" y=\"114\" fill=\"#0f172a\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">BCM2711 SoC</text>\n    <text x=\"269\" y=\"132\" fill=\"#334155\" font-size=\"10\" text-anchor=\"middle\">CPU + GPU</text>\n    <rect x=\"352\" y=\"88\" width=\"82\" height=\"60\" rx=\"6\" fill=\"#0f172a\"/>\n    <text x=\"393\" y=\"122\" fill=\"#e2e8f0\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">RAM</text>\n    <rect x=\"478\" y=\"60\" width=\"124\" height=\"42\" rx=\"6\" fill=\"#94a3b8\"/>\n    <text x=\"540\" y=\"85\" fill=\"#0f172a\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">Gigabit Ethernet</text>\n    <rect x=\"478\" y=\"111\" width=\"124\" height=\"38\" rx=\"6\" fill=\"#2563eb\"/>\n    <text x=\"540\" y=\"134\" fill=\"#ffffff\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">USB 3.0 (Blue · 4800)</text>\n    <rect x=\"478\" y=\"157\" width=\"124\" height=\"38\" rx=\"6\" fill=\"#1e293b\"/>\n    <text x=\"540\" y=\"180\" fill=\"#f8fafc\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">USB 2.0 (Black · 480)</text>\n    <rect x=\"35\" y=\"172\" width=\"102\" height=\"30\" rx=\"6\" fill=\"#e2e8f0\"/>\n    <text x=\"86\" y=\"191\" fill=\"#0f172a\" font-size=\"9.8\" text-anchor=\"middle\" font-weight=\"bold\">USB-C + MXL7704</text>\n    <rect x=\"148\" y=\"172\" width=\"112\" height=\"30\" rx=\"6\" fill=\"#e2e8f0\"/>\n    <text x=\"204\" y=\"191\" fill=\"#0f172a\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">2× Micro-HDMI</text>\n    <rect x=\"272\" y=\"172\" width=\"84\" height=\"30\" rx=\"6\" fill=\"#e2e8f0\"/>\n    <text x=\"314\" y=\"191\" fill=\"#0f172a\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">3.5mm AV</text>\n    <rect x=\"55\" y=\"88\" width=\"110\" height=\"60\" rx=\"6\" fill=\"#334155\"/>\n    <text x=\"110\" y=\"114\" fill=\"#f8fafc\" font-size=\"10.5\" text-anchor=\"middle\" font-weight=\"bold\">DSI / CSI</text>\n    <text x=\"110\" y=\"130\" fill=\"#cbd5e1\" font-size=\"9\" text-anchor=\"middle\">Display &amp; Camera</text>\n  </svg>",
            "caption": "Raspberry Pi 4 Model B Simplified Board Layout (lab_1.pdf)"
          },
          "table": {
            "headers": [
              "Spec · الخاصية",
              "USB 2.0 (Black · أسود)",
              "USB 3.0 (Blue · أزرق)"
            ],
            "rows": [
              [
                "Transfer Rate · سرعة النقل",
                "<code>480 Mbps</code>",
                "<code><strong>4,800 Mbps</strong></code> (10× faster!)"
              ],
              [
                "Data Direction · اتجاه النقل",
                "1-way (Half-duplex)",
                "<strong>Bi-directional</strong> (Full-duplex)"
              ],
              [
                "Release Year · سنة الإصدار",
                "2000",
                "2008"
              ],
              [
                "Connector Lines · خطوط التوصيل",
                "<code>4</code> lines",
                "<code><strong>8</strong></code> lines"
              ]
            ]
          }
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "Playlist · 3 Sections",
          "title": "⭐ شرح 3 سكاشن روبوتكس — Unimate Community · جامعة المنوفية",
          "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe6nsomtNSnmo0S-5os31-4f&si=NU6MqadS4fz-MCDM",
          "note": "قائمة شرح عربي من Unimate Community (جامعة المنوفية) تغطي 3 سكاشن من منهج المعامل."
        },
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
            "No difference",
            "Black = USB 2.0, Blue = faster USB 3.0",
            "Black = USB 3.0, Blue = USB 2.0",
            "Black = power only, Blue = audio"
          ],
          "correct": 1,
          "expEn": "Black interior indicates USB 2.0 ports, while blue interior indicates higher-speed USB 3.0 ports.",
          "expAr": "المنافذ السوداء هي USB 2.0، والمنافذ الزرقاء هي USB 3.0 الأسرع.",
          "level": "easy"
        },
        {
          "q": "What do the CSI and DSI ribbon connectors on a Raspberry Pi 4 connect to?",
          "qAr": "ما وظيفة منفذي CSI و DSI على بوردة Raspberry Pi 4؟",
          "options": [
            "CSI = Audio, DSI = Ethernet",
            "CSI = Current Sensor, DSI = DC Motor",
            "CSI = Camera, DSI = Display",
            "CSI = SD Card, DSI = Power"
          ],
          "correct": 2,
          "expEn": "CSI = Camera Serial Interface (for Pi Camera); DSI = Display Serial Interface (for Pi Touch Display).",
          "expAr": "CSI هو منفذ الكاميرا، و DSI هو منفذ شاشة العرض باللمس.",
          "level": "easy"
        },
        {
          "q": "What is the role of the PMIC on the Raspberry Pi 4?",
          "qAr": "ما وظيفة شريحة PMIC على بوردة Raspberry Pi 4؟",
          "options": [
            "Stores the Linux OS",
            "Drives stepper motors directly",
            "Measures temperature",
            "Power Management IC converting 5V USB input into internal voltage rails"
          ],
          "correct": 3,
          "expEn": "PMIC (Power Management IC) regulates the incoming 5V USB-C supply into the multiple voltages required by the SoC, RAM, and peripherals.",
          "expAr": "هي دائرة إدارة الطاقة المسؤولة عن تحويل جهد الدخل 5 فولت للجهود الداخلية اللازمة لتشغيل البوردة.",
          "level": "easy"
        },
        {
          "q": "Which GPIO numbering mode refers to the physical pin position (1 through 40) on the header?",
          "qAr": "أي نظام ترقيم لـ GPIO يشير إلى رقم المكان الفيزيائي للطرف على البوردة (من 1 إلى 40)؟",
          "options": [
            "GPIO.BOARD",
            "GPIO.BCM",
            "GPIO.SOC",
            "GPIO.PWM"
          ],
          "correct": 0,
          "expEn": "GPIO.BOARD uses physical header pin numbers 1..40, whereas GPIO.BCM uses the Broadcom processor GPIO channel numbers.",
          "expAr": "نظام GPIO.BOARD يعتمد على الترتيب الفيزيائي للبنات (1 إلى 40)، بينما BCM يعتمد على أرقام قنوات المعالج.",
          "level": "medium"
        },
        {
          "q": "Where is the Raspberry Pi OS stored, and what power input port does Raspberry Pi 4 use?",
          "qAr": "أين يُخزن نظام تشغيل الراسبيري باي، وما منفذ الطاقة المستخدم في Raspberry Pi 4؟",
          "options": [
            "Inside PMIC; Micro-HDMI",
            "In RAM; Ethernet port",
            "On USB 2.0; 3.5mm jack",
            "On a Micro-SD card; 5V USB Type-C port"
          ],
          "correct": 3,
          "expEn": "Raspberry Pi OS lives on the Micro-SD card, and Pi 4 is powered by 5V via its USB Type-C port.",
          "expAr": "النظام يُخزن على كارت Micro-SD، وتتغذى البوردة بجهد 5 فولت عبر منفذ USB Type-C.",
          "level": "medium"
        },
        {
          "level": "hard",
          "q": "In `RPi.GPIO`, if you wire an LED to **Physical Pin 12** on the 40-pin header (which is **BCM GPIO 18**), what happens if your code sets `GPIO.setmode(GPIO.BCM)` and calls `GPIO.setup(12, GPIO.OUT)`?",
          "qAr": "وصلت LED على الدبوس الفيزيائي رقم 12 (وهو BCM GPIO 18). ماذا يحدث لو الكود استخدم `GPIO.setmode(GPIO.BCM)` وكتب `GPIO.setup(12, GPIO.OUT)`؟",
          "options": [
            "Wrong pin! In BCM mode, `12` drives BCM GPIO 12 (Physical Pin 32), so the LED on Physical Pin 12 (GPIO 18) NEVER turns on!",
            "Python automatically converts Pin 12 to GPIO 18",
            "The Raspberry Pi reboots",
            "The LED on Pin 12 blinks normally"
          ],
          "correct": 0,
          "expEn": "Classic BCM vs. BOARD trap! Physical Pin 12 = BCM GPIO 18, while BCM GPIO 12 = Physical Pin 32.",
          "expAr": "فخ شهير! في وضع BCM الرقم 12 يشغّل GPIO 12 (الدبوس الفيزيائي 32) وليس الدبوس الفيزيائي 12 (الذي هو GPIO 18)!"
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
        "sec_codes.pdf (Codes 2A, 2B)"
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
          "title": "🌐 Exact Headless Ethernet Setup (Static IP 192.168.137.2 & Port 22)",
          "titleAr": "🌐 خطوات توصيل الراسبيري باي بكابل Ethernet والـ Static IP الثابت (192.168.137.2)",
          "en": "Exact lab configuration values from <code>sec 2 (1).pdf</code>:<br>1) Flash OS using <strong>Raspberry Pi Imager</strong>.<br>2) Edit <code>cmdline.txt</code> on the SD card and append <code><strong>ip=192.168.137.2</strong></code>.<br>3) Create an empty file named <code><strong>ssh</strong></code> (no file extension) in the boot partition.<br>4) Set PC Ethernet IPv4 to <code><strong>192.168.137.1</strong></code> with Subnet Mask <code><strong>255.255.255.0</strong></code>.<br>5) Connect via <strong>PuTTY (Port 22)</strong> → run <code>sudo raspi-config</code> → open GUI with <strong>RealVNC Viewer</strong>.",
          "ar": "الأرقام الدقيقة لربط الراسبيري باي باللاب عبر كابل الشبكة (من <code>sec 2</code>): أضف <code>ip=192.168.137.2</code> في ملف <code>cmdline.txt</code> + ملف فاضي باسم <code>ssh</code>، واضبط IPv4 للاب على <code>192.168.137.1</code> وقناع <code>255.255.255.0</code>، ثم اتصل عبر <strong>PuTTY (بورت 22)</strong> و<strong>RealVNC Viewer</strong>."
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "Playlist · 3 Sections",
          "title": "⭐ شرح 3 سكاشن روبوتكس — Unimate Community · جامعة المنوفية",
          "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe6nsomtNSnmo0S-5os31-4f&si=NU6MqadS4fz-MCDM",
          "note": "قائمة شرح عربي من Unimate Community (جامعة المنوفية) تغطي 3 سكاشن من منهج المعامل."
        },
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
            "ssh",
            "vnc.txt",
            "putty.conf",
            "cmdline.py"
          ],
          "correct": 0,
          "expEn": "Creating an empty file named `ssh` (with no file extension) in the boot partition tells Raspberry Pi OS to enable the SSH server on boot.",
          "expAr": "إنشاء ملف فارغ باسم ssh بدون أي امتداد داخل الـ boot يفعّل خدمة SSH تلقائياً.",
          "level": "easy"
        },
        {
          "q": "Which Linux terminal command displays a visual map of the Raspberry Pi's 40-pin GPIO header?",
          "qAr": "أي أمر في تيرمينال لينكس يعرض خريطة أطراف الـ GPIO الـ 40؟",
          "options": [
            "ls -gpio",
            "pwd",
            "nano gpio",
            "pinout"
          ],
          "correct": 3,
          "expEn": "Running `pinout` prints the full 40-pin header diagram with both physical BOARD and BCM GPIO numbers.",
          "expAr": "الأمر pinout يعرض رسمة كاملة للـ 40 بن بأرقام BOARD و BCM.",
          "level": "easy"
        },
        {
          "q": "Using V_supply = 5V, V_LED = 3V, and I = 20 mA, what current-limiting resistor value is calculated in Lab 2?",
          "qAr": "عندما يكون جهد المصدر 5 فولت وجهد الليد 3 فولت والتيار 20 مللي أمبير، ما قيمة المقاومة المحسوبة في المعمل؟",
          "options": [
            "10 Ω",
            "100 Ω",
            "250 Ω",
            "1000 Ω"
          ],
          "correct": 1,
          "expEn": "R = (5 − 3) / (20 × 10⁻³) = 2 / 0.02 = 100 Ω.",
          "expAr": "R = (5 - 3) / 0.02 = 100 أوم.",
          "level": "medium"
        },
        {
          "q": "What Python bug existed in the original Lab 2 & Sec 2 slide code for exiting the while loop?",
          "qAr": "ما هو الخطأ البرمجي الموجود في كود السلايدز الأصلية للسكشن الثاني عند الخروج من الحلقة؟",
          "options": [
            "Using == instead of =",
            "Missing import time",
            "Writing `except keyboardInterrupt:` with lowercase `k` instead of `KeyboardInterrupt`",
            "Using GPIO.BCM instead of BOARD"
          ],
          "correct": 2,
          "expEn": "Python exception names are case-sensitive: it must be `except KeyboardInterrupt:` with a capital K.",
          "expAr": "تمت كتابة keyboardInterrupt بحرف k صغير بدلاً من KeyboardInterrupt بحرف كبير.",
          "level": "medium"
        },
        {
          "level": "hard",
          "q": "A Raspberry Pi GPIO outputs `3.3 V` to drive a green LED (`V_f = 2.1 V`, desired current `I = 12 mA`). What series current-limiting resistor `R` is required?",
          "qAr": "طرف GPIO يخرج 3.3V لتشغيل LED أخضر (جهده 2.1V وتياره 12 mA). ما قيمة المقاومة المطلوبة على التوالي؟",
          "options": [
            "275 Ω",
            "100 Ω",
            "10 Ω",
            "175 Ω"
          ],
          "correct": 1,
          "expEn": "R = (V_s − V_f) / I = (3.3 − 2.1) / 0.012 = 1.2 / 0.012 = 100 Ω.",
          "expAr": "R = (3.3 − 2.1) / 0.012 = 1.2 / 0.012 = 100 Ω."
        },
        {
          "q": "When a push button is configured with `GPIO.PUD_UP` and connected to GND, what does `GPIO.input(sw_pin)` return when the button is PRESSED?",
          "qAr": "عند ضبط المفتاح على GPIO.PUD_UP وتوصيله بالأرضي، ماذا ترجع GPIO.input عند الضغط على المفتاح؟",
          "options": [
            "None",
            "GPIO.HIGH (1)",
            "GPIO.LOW (0)",
            "3.3"
          ],
          "correct": 2,
          "expEn": "With an internal pull-up resistor, the pin idles HIGH and drops to GPIO.LOW (0) when pressed to GND.",
          "expAr": "في وضع Pull-Up يكون الطرف HIGH في الوضع العادي، وعند الضغط يتصل بالأرضي فيقرأ GPIO.LOW.",
          "level": "trap"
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
        "sec_codes.pdf (Codes 3A–3C)"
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
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "Playlist · 3 Sections",
          "title": "⭐ شرح 3 سكاشن روبوتكس — Unimate Community · جامعة المنوفية",
          "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe6nsomtNSnmo0S-5os31-4f&si=NU6MqadS4fz-MCDM",
          "note": "قائمة شرح عربي من Unimate Community (جامعة المنوفية) تغطي 3 سكاشن من منهج المعامل."
        },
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
          "q": "Why does the MicroPython toggle code (Code 3B) use a `button_pressed` boolean flag?",
          "qAr": "لماذا يستخدم كود الـ MicroPython (Code 3B) متغير العلم button_pressed؟",
          "options": [
            "To blink faster",
            "To ensure holding the button down toggles the LED only ONCE until released",
            "To control brightness",
            "To save power"
          ],
          "correct": 1,
          "expEn": "Without release detection, holding the button causes the loop to repeatedly flip the LED every sleep interval.",
          "expAr": "لمنع تكرار التبديل طالما أن المستخدم مستمر في الضغط؛ فيتم التبديل مرة واحدة فقط ثم ينتظر إفلات الزر.",
          "level": "easy"
        },
        {
          "q": "How does the electrical resistance of an LDR (Light Dependent Resistor) change as light intensity INCREASES?",
          "qAr": "كيف تتغير مقاومة حساس الضوء (LDR) عند زيادة شدة الإضاءة؟",
          "options": [
            "Resistance becomes negative",
            "Resistance stays constant",
            "Resistance increases",
            "Resistance decreases"
          ],
          "correct": 3,
          "expEn": "LDR resistance is inversely proportional to light intensity: Light ↑ ⇒ R_LDR ↓; Dark ⇒ R_LDR ↑.",
          "expAr": "العلاقة عكسية: كلما زادت الإضاءة تقل مقاومة الـ LDR، وفي الظلام تزداد مقاومتها جداً.",
          "level": "medium"
        },
        {
          "q": "What IC on a standard 3/4-pin LDR sensor module compares the LDR voltage to the blue potentiometer threshold to produce Digital Output (DO)?",
          "qAr": "ما هي الشريحة الموجودة على موديول حساس الضوء التي تقارن الإشارة لإخراج مخرج رقمي DO؟",
          "options": [
            "L298N",
            "MCP3208",
            "LM393 comparator",
            "78M05"
          ],
          "correct": 2,
          "expEn": "The LM393 voltage comparator outputs HIGH/LOW on DO based on the threshold set by the blue trimmer potentiometer.",
          "expAr": "شريحة المقارن LM393 تقارن جهد الـ LDR بالجهد المضبوط من المقاومة المتغيرة الزرقاء.",
          "level": "medium"
        },
        {
          "q": "Which transistor is used in the Lab 3 standalone LDR dark/light indicator circuit?",
          "qAr": "ما رقم الترانزستور المستخدم في دائرة حساس الضوء المنفصلة في المعمل الثالث؟",
          "options": [
            "BC547 (NPN)",
            "PIC16F84",
            "SG90",
            "L293D"
          ],
          "correct": 0,
          "expEn": "Lab 3 uses a BC547 NPN transistor with a 47kΩ bias resistor and 470Ω LED resistor.",
          "expAr": "ترانزستور BC547 من النوع NPN.",
          "level": "medium"
        },
        {
          "q": "In Code 3C (Traffic Lights), what is the exact timing sequence of Red, Yellow, and Green LEDs?",
          "qAr": "في كود إشارة المرور (Code 3C)، ما هو الترتيب الزمني الصحيح لإضاءة الليدات؟",
          "options": [
            "Red (5s) → Yellow (5s) → Green (5s)",
            "All ON together",
            "Green 3s → Yellow 2s → Red 5s",
            "Red (3s) → Red + Yellow (2s) → Green (5s)"
          ],
          "correct": 3,
          "expEn": "Code 3C uses Red (GPIO9) for 3 s → Red + Yellow (GPIO9+10) for 2 s → Green (GPIO11) for 5 s.",
          "expAr": "الأحمر فقط لمدة 3 ثوانٍ، ثم الأحمر والأصفر معاً لمدة ثانيتين، ثم الأخضر فقط لمدة 5 ثوانٍ.",
          "level": "trap"
        },
        {
          "level": "trap",
          "q": "A push button wired to GND uses `GPIO.setup(15, GPIO.IN, pull_up_down=GPIO.PUD_UP)`. A student writes `if GPIO.input(15) == GPIO.HIGH:` to detect a button press. What will happen?",
          "qAr": "زر متصل بالأرضي مع `GPIO.PUD_UP`. كتب طالب `if GPIO.input(15) == GPIO.HIGH:` لاكتشاف الضغط. ماذا سيحدث؟",
          "options": [
            "SyntaxError in Python",
            "INVERTED behavior! With PUD_UP, the unpressed button reads HIGH continuously (triggering nonstop) and only goes LOW when pressed!",
            "Works perfectly on every press",
            "GPIO.input always returns 0"
          ],
          "correct": 1,
          "expEn": "Active-LOW logic! Internal pull-up holds the pin HIGH while released; pressing pulls it to GND (GPIO.LOW).",
          "expAr": "منطق معكوس (Active-LOW)! مع PUD_UP الزر يقرأ HIGH طول ما هو غير مضغوط، ويصبح LOW فقط لحظة الضغط."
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
        "sec_codes.pdf (Codes 4A, 4B, 5A)"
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
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "Playlist · 3 Sections",
          "title": "⭐ شرح 3 سكاشن روبوتكس — Unimate Community · جامعة المنوفية",
          "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe6nsomtNSnmo0S-5os31-4f&si=NU6MqadS4fz-MCDM",
          "note": "قائمة شرح عربي من Unimate Community (جامعة المنوفية) تغطي 3 سكاشن من منهج المعامل."
        },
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
            "≥10 µs pulse, 40 kHz",
            "18 ms pulse, 400 Hz",
            "1 ms pulse, 4 kHz",
            "70 µs pulse, 1 MHz"
          ],
          "correct": 0,
          "expEn": "HC-SR04 requires a ≥10 µs HIGH trigger pulse and emits an 8-cycle 40 kHz ultrasonic burst.",
          "expAr": "يحتاج نبضة HIGH مدتها 10 ميكروثانية على الأقل، ثم يطلق موجات بتردد 40 كيلوهرتز.",
          "level": "easy"
        },
        {
          "q": "How does the DHT11 single-bus protocol distinguish a logic '0' bit from a logic '1' bit?",
          "qAr": "كيف يفرق بروتوكول DHT11 بين البت 0 والبت 1؟",
          "options": [
            "Using 2 separate wires",
            "By frequency modulation",
            "After 50 µs LOW: 26–28 µs HIGH = '0', whereas 70 µs HIGH = '1'",
            "By voltage level (3.3V vs 5V)"
          ],
          "correct": 2,
          "expEn": "Every DHT11 data bit begins with 50 µs LOW; a short 26–28 µs HIGH represents '0' and a long 70 µs HIGH represents '1'.",
          "expAr": "كل بت يبدأ بـ 50 µs LOW، ثم إذا استمر الـ HIGH لمدة 26–28 µs يكون 0، وإذا استمر 70 µs يكون 1.",
          "level": "medium"
        },
        {
          "q": "At T = 20°C, what speed of sound is calculated by the Lab 4/5 formula v = 331 + 0.6 × T?",
          "qAr": "عند درجة حرارة 20°C، ما سرعة الصوت المحسوبة بالقانون v = 331 + 0.6 × T؟",
          "options": [
            "351 m/s",
            "343 m/s",
            "331 m/s",
            "300 m/s"
          ],
          "correct": 1,
          "expEn": "v = 331 + 0.6 × 20 = 331 + 12 = 343 m/s!",
          "expAr": "331 + (0.6 × 20) = 331 + 12 = 343 متر/ثانية.",
          "level": "medium"
        },
        {
          "q": "What major unit bug exists in the `LAB_5.pdf` / `Sec 5` / `sec_codes.pdf` version of Code 5A?",
          "qAr": "ما هو خطأ الوحدات الشهير الموجود في كود 5A داخل ملفات LAB_5 و Sec 5 و sec_codes؟",
          "options": [
            "It divides by 4 instead of 2",
            "It uses 300 instead of 331",
            "It multiplies temperature by 6 instead of 0.6",
            "It omits `* 100`, so it computes meters while printing 'cm'"
          ],
          "correct": 3,
          "expEn": "Because v is in m/s and T is in seconds, (T/2)*v gives meters; omitting `* 100` prints meter values labeled as 'cm'.",
          "expAr": "حذفوا الضرب في 100 فالكود يحسب المسافة بالمتر ويطبع بجانبها cm!",
          "level": "hard"
        },
        {
          "level": "hard",
          "q": "An HC-SR04 Ultrasonic sensor operates at ambient temperature `T = 30°C` (`v = 331 + 0.6·T`) and measures an Echo HIGH duration `t = 1.75 ms`. What is the one-way distance in cm?",
          "qAr": "حساس HC-SR04 يعمل عند حرارة 30°C (`v = 331 + 0.6·T`) وقاس نبضة Echo مدتها `1.75 ms`. ما المسافة بالسنتيمتر؟",
          "options": [
            "61.08 cm",
            "34.90 cm",
            "30.54 cm",
            "15.27 cm"
          ],
          "correct": 2,
          "expEn": "v = 331 + 0.6(30) = 349 m/s. d = (v · t / 2) × 100 = (349 × 0.00175 / 2) × 100 = 30.5375 ≈ 30.54 cm!",
          "expAr": "السرعة v = 331 + 18 = 349 m/s ← المسافة = (349 × 0.00175 / 2) × 100 = 30.54 cm."
        },
        {
          "q": "How many bits are in one complete DHT11 data frame, and what is the last byte?",
          "qAr": "كم عدد البتات في رسالة DHT11 الكاملة، وما وظيفة البايت الأخير؟",
          "options": [
            "8 bits; humidity only",
            "32 bits; stop bits",
            "16 bits; temperature",
            "40 bits; 8-bit checksum (sum of first 4 bytes)"
          ],
          "correct": 3,
          "expEn": "DHT11 transmits 40 bits (5 bytes): 8-bit int RH + 8-bit dec RH + 8-bit int T + 8-bit dec T + 8-bit checksum.",
          "expAr": "يرسل 40 بت (5 بايت)، والبايت الخامس هو Checksum للتحقق من صحة البيانات وهو مجموع أول 4 بايتات.",
          "level": "trap"
        },
        {
          "level": "trap",
          "q": "A DHT11 sends 5 bytes: `[45, 0, 26, 2, 73]`. Is this packet VALID according to the DHT11 checksum rule, and what are Humidity & Temperature?",
          "qAr": "أرسل حساس DHT11 البايتات الخمسة `[45, 0, 26, 2, 73]`. هل الحزمة صالحة حسب قاعدة Checksum، وما الرطوبة والحرارة؟",
          "options": [
            "VALID; Humidity = 26.2%, Temp = 45.0°C",
            "VALID! (45 + 0 + 26 + 2 = 73 == Byte 4); Humidity = 45.0%, Temp = 26.2°C",
            "Invalid — Byte 1 must equal 73",
            "Invalid — checksum mismatch"
          ],
          "correct": 1,
          "expEn": "DHT11 frame order: [Hum_Int, Hum_Dec, Temp_Int, Temp_Dec, Checksum]. Sum = 45+0+26+2 = 73 matches Byte 4 ⇒ Valid! (45.0% RH, 26.2°C).",
          "expAr": "المجموع 45+0+26+2 = 73 يطابق البايت الخامس ← الحزمة صالحة! الرطوبة 45.0% والحرارة 26.2°C."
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
        "sec_codes.pdf (Code 5B)"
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
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "Playlist · 3 Sections",
          "title": "⭐ شرح 3 سكاشن روبوتكس — Unimate Community · جامعة المنوفية",
          "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe6nsomtNSnmo0S-5os31-4f&si=NU6MqadS4fz-MCDM",
          "note": "قائمة شرح عربي من Unimate Community (جامعة المنوفية) تغطي 3 سكاشن من منهج المعامل."
        },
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
            "10-bit (0 to 1023)",
            "16-bit (0 to 65535)",
            "12-bit (0 to 4095)",
            "8-bit (0 to 255)"
          ],
          "correct": 2,
          "expEn": "MCP3208 is a 12-bit ADC, producing integers from 0 to 2¹² − 1 = 4095.",
          "expAr": "شريحة MCP3208 دقتها 12-بت، فتُخرج أرقاماً صحيحة من 0 إلى 4095.",
          "level": "easy"
        },
        {
          "q": "On Raspberry Pi SPI0 (BCM numbering), which GPIO pins correspond to MOSI, MISO, SCLK, and CE0?",
          "qAr": "في ترقيم BCM على الراسبيري باي، ما هي أرقام أطراف MOSI و MISO و SCLK و CE0؟",
          "options": [
            "MOSI=18, MISO=19, SCLK=12, CE0=13",
            "MOSI=2, MISO=3, SCLK=4, CE0=5",
            "MOSI=14, MISO=15, SCLK=16, CE0=17",
            "MOSI=10, MISO=9, SCLK=11, CE0=8"
          ],
          "correct": 3,
          "expEn": "SPI0 BCM pins: MOSI = GPIO10, MISO = GPIO9, SCLK = GPIO11, CE0 = GPIO8 (and CE1 = GPIO7).",
          "expAr": "أطراف SPI0 هي: MOSI=10، MISO=9، SCLK=11، CE0=8 (و CE1=7).",
          "level": "easy"
        },
        {
          "q": "In `data = ((adc[1] & 15) << 8) + adc[2]`, why do we mask `adc[1]` with `15` (`0x0F`)?",
          "qAr": "في السطر data = ((adc[1] & 15) << 8) + adc[2]، لماذا نعمل AND مع الرقم 15 (0x0F)؟",
          "options": [
            "To keep only the lower 4 valid data bits (B11..B8) and clear upper null/garbage bits",
            "To select channel 15",
            "To multiply by 15",
            "To invert all bits"
          ],
          "correct": 0,
          "expEn": "15 = 0x0F = 0b00001111 masks out the top 4 unused/null bits of adc[1], preserving only B11..B8 before shifting left by 8.",
          "expAr": "الرقم 15 بالثنائي هو 00001111، فيصفر أول 4 بتات غير مستخدمة ويحتفظ بأعلى 4 بتات صحيحة من القراءة فقط قبل إزاحتها 8 خانات.",
          "level": "medium"
        },
        {
          "q": "If `adc = [0x00, 0x0A, 0xBC]` is received from MCP3208 (as in SPI explanation.pdf), what is the decoded 12-bit decimal integer?",
          "qAr": "إذا استقبلت المصفوفة [0x00, 0x0A, 0xBC] من MCP3208 (مثال ملف SPI explanation.pdf)، فما القيمة العشرية الناتجة؟",
          "options": [
            "2560",
            "2748 (0xABC)",
            "198",
            "4095"
          ],
          "correct": 1,
          "expEn": "(0x0A & 0x0F) << 8 = 10 × 256 = 2560; 2560 + 0xBC (188) = 2748 (= 0xABC).",
          "expAr": "10 × 256 + 188 = 2560 + 188 = 2748.",
          "level": "hard"
        },
        {
          "q": "With V_ref = 3.3 V on a 12-bit unipolar MCP3208, what voltage corresponds to ADC reading 2047.5 (mid-scale)?",
          "qAr": "مع جهد مرجعي 3.3 فولت لمحول 12-بت، كم فولت تقابل منتصف المدى (2047.5)؟",
          "options": [
            "5.0 V",
            "3.3 V",
            "1.65 V",
            "0 V"
          ],
          "correct": 2,
          "expEn": "V = 3.3 × (2047.5 / 4095) = 3.3 × 0.5 = 1.65 V.",
          "expAr": "نصف المدى يعادل نصف الجهد المرجعي: 3.3 × 0.5 = 1.65 فولت.",
          "level": "hard"
        },
        {
          "level": "hard",
          "q": "An MCP3208 12-bit ADC (`V_ref = 3.3 V`) returns SPI bytes `r = [0x00, 0x05, 0x80]`. Using `val = ((r[1] & 15) << 8) + r[2]`, what are the 12-bit integer and voltage?",
          "qAr": "شريحة MCP3208 (`V_ref = 3.3V`) أرجعت `r = [0x00, 0x05, 0x80]`. احسب القيمة العشرية (12-bit) والجهد المقابل.",
          "options": [
            "val = 2048, V = 1.650 V",
            "val = 1408, V = 1.135 V",
            "val = 133, V = 0.107 V",
            "val = 640, V = 0.516 V"
          ],
          "correct": 1,
          "expEn": "(5 << 8) + 0x80 = 5 × 256 + 128 = 1280 + 128 = 1408. V = 3.3 × (1408 / 4095) = 1.1347 ≈ 1.135 V!",
          "expAr": "5 × 256 + 128 = 1408 ← الجهد = 3.3 × (1408 / 4095) = 1.135 فولت."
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
        "Sections(Eng Ahmed)/LAB_6.pdf"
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
          "title": "🔥 Convert Signal to Voltage (Eng. Heba Guaranteed Final!), 2-Channel PWM & 5 Slide Bugs",
          "titleAr": "🔥 قانون Convert Signal to Voltage (م. هبة: بيجي في الفاينال على طول!) + فخ قناتي PWM + أخطاء السلايد الـ 5",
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
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "Playlist · 3 Sections",
          "title": "⭐ شرح 3 سكاشن روبوتكس — Unimate Community · جامعة المنوفية",
          "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe6nsomtNSnmo0S-5os31-4f&si=NU6MqadS4fz-MCDM",
          "note": "قائمة شرح عربي من Unimate Community (جامعة المنوفية) تغطي 3 سكاشن من منهج المعامل."
        },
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
          "q": "Which 4 BCM GPIO pins support Hardware PWM on Raspberry Pi 4?",
          "qAr": "ما هي أطراف BCM الأربعة التي تدعم Hardware PWM على Raspberry Pi 4؟",
          "options": [
            "GPIO 14, 15, 16, 17",
            "GPIO 2, 3, 4, 5",
            "GPIO 12, 13, 18, 19",
            "GPIO 8, 9, 10, 11"
          ],
          "correct": 2,
          "expEn": "PWM0 = GPIO 12 (Pin 32) & GPIO 18 (Pin 12); PWM1 = GPIO 13 (Pin 33) & GPIO 19 (Pin 35).",
          "expAr": "أطراف PWM0 هي GPIO 12 و 18، وأطراف PWM1 هي GPIO 13 و 19.",
          "level": "easy"
        },
        {
          "q": "In `pi_pwm = GPIO.PWM(18, 1000)`, what do the arguments `18` and `1000` represent?",
          "qAr": "في السطر GPIO.PWM(18, 1000)، ماذا يمثل الرقم 18 والرقم 1000؟",
          "options": [
            "18 Hz frequency, 1000% duty",
            "Pin number (GPIO 18), Frequency = 1000 Hz",
            "18V supply, 1000 Ω resistor",
            "18 ms period, 1000 ms delay"
          ],
          "correct": 1,
          "expEn": "The first argument is the GPIO channel (18) and the second is the PWM frequency in Hertz (1000 Hz).",
          "expAr": "الأول رقم الطرف (GPIO 18) والثاني تردد موجة الـ PWM بالهرتز (1000 Hz).",
          "level": "easy"
        },
        {
          "q": "If a 3.3V PWM signal is HIGH for 3 ms and LOW for 7 ms, what are the Duty Cycle and average V_out?",
          "qAr": "إذا كانت إشارة PWM بجهد 3.3 فولت في حالة HIGH لمدة 3ms و LOW لمدة 7ms، فما قيمة Duty Cycle و V_out؟",
          "options": [
            "30%, 0.99 V",
            "50%, 1.65 V",
            "43%, 1.42 V",
            "70%, 2.31 V"
          ],
          "correct": 0,
          "expEn": "Duty = t_H / (t_H + t_L) = 3 / (3 + 7) = 0.30 = 30%; V_out = 0.30 × 3.3 = 0.99 V.",
          "expAr": "Duty Cycle = 3 / (3 + 7) = 30%، ومتوسط الجهد V_out = 0.3 × 3.3 = 0.99 فولت.",
          "level": "medium"
        },
        {
          "q": "For a 12-bit bipolar ADC spanning −5V to +5V, what voltage corresponds to digital value `0` and digital value `2047.5`?",
          "qAr": "لمحول Bipolar ADC بدقة 12-بت ومدى من −5V إلى +5V، كم فولت تقابل القيمة 0 والقيمة 2047.5؟",
          "options": [
            "0 V and +2.5 V",
            "+5 V and 0 V",
            "−2.5 V and +2.5 V",
            "−5 V and 0 V"
          ],
          "correct": 3,
          "expEn": "V = [(5 − (−5))/4095] × value + (−5): value = 0 gives −5 V, value = 2047.5 gives 0 V, value = 4095 gives +5 V.",
          "expAr": "القيمة 0 تعطي أقل جهد (−5V)، ومنتصف المدى 2047.5 يعطي 0V.",
          "level": "hard"
        },
        {
          "level": "hard",
          "q": "For a 12-bit bipolar ADC spanning `−5 V` to `+5 V`, what analog voltage corresponds to raw digital value `3071.25` (≈ 75% of 4095)?",
          "qAr": "لمحول Bipolar ADC بدقة 12 بت ومدى `−5V` إلى `+5V`، كم فولت تقابل القيمة الرقمية `3071.25` (75% من 4095)؟",
          "options": [
            "+2.50 V",
            "+3.75 V",
            "+1.25 V",
            "−2.50 V"
          ],
          "correct": 0,
          "expEn": "V = (10 / 4095) × 3071.25 − 5 = 7.5 − 5 = +2.50 V!",
          "expAr": "V = (10 / 4095) × 3071.25 − 5 = 7.5 − 5 = +2.50 فولت."
        },
        {
          "q": "What valid range does `pi_pwm.ChangeDutyCycle(duty)` accept in `RPi.GPIO`?",
          "qAr": "ما هو المدى الصحيح الذي تقبله الدالة ChangeDutyCycle في مكتبة RPi.GPIO؟",
          "options": [
            "0 to 4095",
            "0 to 255",
            "0 to 100 (percentage)",
            "0.0 to 1.0"
          ],
          "correct": 2,
          "expEn": "`ChangeDutyCycle` takes a percentage from 0.0 to 100.0 (which is why `voltage / 3.3` in the slide needed `* 100`).",
          "expAr": "تقبل نسبة مئوية من 0 إلى 100.",
          "level": "trap"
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
        "Sections(Eng Ahmed)/LAB_7.pdf"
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
          "title": "🔥 Collector-Load vs. Emitter-Load Trap, 4 DC Motor Parts & BA6208F IC",
          "titleAr": "🔥 لماذا نضع الموتور على الـ Collector وليس الـ Emitter + أجزاء موتور DC الأربعة",
          "en": "Key hardware exam concepts from Lab 7 slides:",
          "ar": "أسئلة الهاردوير المتكررة في Lab 7:",
          "points": [
            {
              "head": "Why Collector-Load Beats Emitter-Load (2N3904 NPN Switch)",
              "en": "Placing the motor between <code>+V</code> and the Collector (with Emitter grounded) allows <code>0.7 V</code> at the Base to fully saturate the transistor so the motor gets the full supply voltage. With an <strong>Emitter-load</strong>, the motor voltage can never exceed <code>V<sub>base</sub> − 0.7 V = 3.3 − 0.7 = <strong>2.6 V</strong></code>!",
              "ar": "توصيل الموتور على الـ Collector (والـ Emitter أرضي) بيخلي الترانزستور يدخل تشبّع كامل بـ 0.7V فقط؛ أما على الـ Emitter فجهد الموتور عمره ما هيتعدى <code>3.3 − 0.7 = 2.6V</code>!"
            },
            {
              "head": "4 DC Motor Parts & Flyback Diode Polarity + BA6208F",
              "en": "• <strong>Stationary:</strong> Field System (Stator) &amp; Brushes. <strong>Rotating:</strong> Armature (Rotor) &amp; Commutator (reverses coil current every half-turn).<br>• <strong>Flyback Diode D1:</strong> MUST be wired <strong>reverse-biased</strong> (Cathode/bar to <code>+V</code>) across the motor to safely loop inductive Back EMF when switching OFF (reversing D1 shorts the supply!).<br>• <strong>IC Driver:</strong> <code>BA6208F</code> H-Bridge IC + 4 <code>LL4148</code> protection diodes; Lab 7 cycle (5s CW → 1s stop → 5s CCW → 1s stop) = <strong>12 s total</strong>.",
              "ar": "الأجزاء الثابتة: Stator والفرش (Brushes)؛ الدوارة: Armature والمبادل (Commutator). ودايود الحماية D1 لازم يكون <strong>انحياز عكسي</strong> (الكاثود مع +V) لتفريغ الـ Back EMF عند الفصل!"
            }
          ]
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "Playlist · 3 Sections",
          "title": "⭐ شرح 3 سكاشن روبوتكس — Unimate Community · جامعة المنوفية",
          "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe6nsomtNSnmo0S-5os31-4f&si=NU6MqadS4fz-MCDM",
          "note": "قائمة شرح عربي من Unimate Community (جامعة المنوفية) تغطي 3 سكاشن من منهج المعامل."
        },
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
          "expAr": "دايود الحماية (Flyback Diode) يفرّغ الطاقة المغناطيسية المختزنة في ملفات الموتور بأمان عند الفصل.",
          "level": "easy"
        },
        {
          "q": "Why do we need an H-Bridge instead of a single NPN transistor to control a DC motor?",
          "qAr": "لماذا نحتاج قنطرة H-Bridge بدلاً من ترانزستور واحد للتحكم في محرك DC؟",
          "options": [
            "H-Bridges measure motor temperature",
            "H-Bridges convert AC to DC",
            "A single transistor cannot turn a motor ON",
            "An H-Bridge allows reversing current direction to spin the motor both CW and CCW"
          ],
          "correct": 3,
          "expEn": "A single transistor only controls ON/OFF (and speed via PWM) in ONE direction; an H-Bridge's 4 switches allow reversing polarity for bidirectional control.",
          "expAr": "الترانزستور الواحد يشغّل الموتور في اتجاه واحد فقط، أما الـ H-Bridge فتعكس قطبية التيار لتدويره في الاتجاهين (مع وعكس عقارب الساعة).",
          "level": "medium"
        },
        {
          "q": "Which of the following is NOT one of the 4 basic parts of a brushed DC motor?",
          "qAr": "أي مما يلي ليس من الأجزاء الأربعة الأساسية لمحرك الـ DC؟",
          "options": [
            "Armature",
            "Stator (Field system)",
            "Wheatstone Bridge",
            "Commutator & Brushes"
          ],
          "correct": 2,
          "expEn": "The 4 parts of a DC motor are Field System (Stator), Armature, Brush, and Commutator.",
          "expAr": "الأجزاء الأربعة هي: Stator و Armature و Brush و Commutator (أما قنطرة ويتستون فهي لحساسات الإنفعال).",
          "level": "medium"
        },
        {
          "q": "In `dc_motor.py`, what signals on `(IN1_PIN, IN2_PIN)` spin the motor clockwise vs. stop it?",
          "qAr": "في كود dc_motor.py، ما هي قيم (IN1, IN2) للدوران مع عقارب الساعة وللإيقاف؟",
          "options": [
            "(True, False) for CW; (False, False) for Stop",
            "(False, False) for CW; (True, True) for Stop",
            "Both inputs must always be HIGH",
            "(True, True) for CW; (False, True) for Stop"
          ],
          "correct": 0,
          "expEn": "(True, False) = clockwise, (False, True) = counterclockwise, (False, False) = stop.",
          "expAr": "(True, False) للدوران مع عقارب الساعة، (False, True) لعكسها، و (False, False) للإيقاف.",
          "level": "medium"
        },
        {
          "q": "On the Hanback Lab Kit, what 8-pin motor driver IC is used in Lab 7?",
          "qAr": "ما رقم شريحة درايفر الموتور ذات الـ 8 أطراف الموجودة في حقيبة Hanback في المعمل السابع؟",
          "options": [
            "LM393",
            "HCTL-2016",
            "BA6208F",
            "MCP3208"
          ],
          "correct": 2,
          "expEn": "The Hanback kit uses the 8-pin BA6208F reversible motor driver IC protected by four LL4148 diodes.",
          "expAr": "شريحة BA6208F ذات الـ 8 أطراف.",
          "level": "trap"
        },
        {
          "level": "trap",
          "q": "In a 4-transistor H-Bridge (Q1/Q3 top, Q2/Q4 bottom), what happens if you turn ON Q1 and Q2 (both on the LEFT branch) simultaneously?",
          "qAr": "في قنطرة H-Bridge من 4 ترانزستورات (Q1/Q3 أعلى، Q2/Q4 أسفل)، ماذا يحدث عند تشغيل Q1 و Q2 معاً (نفس الجانب الأيسر)؟",
          "options": [
            "Dynamic braking stops the motor safely",
            "The motor reverses smoothly",
            "Motor speed doubles",
            "DESTRUCTIVE SHORT CIRCUIT (Shoot-Through) directly from VCC to GND — burning the transistors!"
          ],
          "correct": 3,
          "expEn": "Turning ON two transistors on the SAME vertical leg creates a direct short from VCC to GND! Safe pairs are diagonal (Q1+Q4 forward, Q2+Q3 reverse) or both bottom (Q2+Q4 brake).",
          "expAr": "قفلة مدمرة (Shoot-Through) مباشرة من VCC إلى GND تحرق الترانزستورات!"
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
        "Sections(Eng Ahmed)/LAB_7.pdf (pp.14–22)"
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
          "title": "🔥 L298N VS vs. VSS Trap & 2 Critical Servo Slide Code Bugs",
          "titleAr": "🔥 فخ VS و VSS في L298N وخطأين مهمين في كود السيرفو بالسلايد",
          "en": "Frequent practical-exam gotchas in Lab 8:",
          "ar": "أشهر فخاخ Lab 8 في امتحان العملي:",
          "points": [
            {
              "head": "⚠️ L298N Pin Trap: VS vs. VSS (VSS is NOT Ground here!)",
              "en": "On most digital chips <code>VSS</code> means GND — <strong>NOT on L298N!</strong> On the L298N: <strong><code>VS</code> = Motor Power Supply (5–12 V)</strong>, and <strong><code>VSS</code> = Internal Logic Power Supply (5–7 V)</strong>. And L298N GND MUST be tied to Raspberry Pi GND!",
              "ar": "في معظم الشرائح <code>VSS</code> معناها أرضي، لكن في <strong>L298N</strong>: طرف <code>VS</code> = تغذية الموتور (5–12V) وطرف <code>VSS</code> = تغذية الدائرة المنطقية (5–7V)! ولازم ربط GND بتاع L298N مع GND الراسبيري باي."
            },
            {
              "head": "2 Printed Servo Slide Bugs + Exact Formula Duty(%) = 5 + θ / 36",
              "en": "1) <code>pulse=(0.001+(angle/180)*(.002-.001)</code> is missing its closing parenthesis <code>)</code> (SyntaxError!).<br>2) <code>for angle in range(0, 180, 20):</code> stops at <strong>160°</strong> (Python excludes the upper bound — must be <code>range(0, 181, 20)</code> to reach 180°!). Also <code>setAngle(angle)</code> only <em>returns</em> the duty % — caller must pass it to <code>pwm.ChangeDutyCycle(...)</code>.",
              "ar": "خطآن في سلايد السيرفو: (1) قوس إغلاق ناقص في سطر <code>pulse=</code>، (2) <code>range(0, 180, 20)</code> بيقف عند <strong>160°</strong> مش 180° (لازم <code>181</code>)! وقانون الديوتي المباشر عند 50Hz هو <code>Duty(%) = 5 + θ/36</code>."
            }
          ]
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "Playlist · 3 Sections",
          "title": "⭐ شرح 3 سكاشن روبوتكس — Unimate Community · جامعة المنوفية",
          "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe6nsomtNSnmo0S-5os31-4f&si=NU6MqadS4fz-MCDM",
          "note": "قائمة شرح عربي من Unimate Community (جامعة المنوفية) تغطي 3 سكاشن من منهج المعامل."
        },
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
            "ENA",
            "VSS",
            "OUT1"
          ],
          "correct": 1,
          "expEn": "IN1/IN2 select direction, while ENA (Enable A) accepts a PWM signal to vary Motor A's speed (and ENB for Motor B).",
          "expAr": "طرف ENA للتحكم في سرعة الموتور A بالـ PWM، بينما IN1 و IN2 لتحديد الاتجاه.",
          "level": "easy"
        },
        {
          "q": "What are the wire colors of an SG90 servo motor for GND, VCC, and Signal?",
          "qAr": "ما هي ألوان أسلاك محرك السيرفو SG90 لكل من GND و VCC و Signal؟",
          "options": [
            "Brown=GND, Red=VCC, Orange=Signal",
            "Red=GND, Brown=VCC, Green=Signal",
            "Yellow=GND, Red=Signal, Brown=VCC",
            "Black=Signal, White=GND, Blue=VCC"
          ],
          "correct": 0,
          "expEn": "SG90 wire code: Brown = GND, Red = VCC (4.8–6V), Orange = PWM Signal.",
          "expAr": "البني للأرضي (GND)، الأحمر للباور (VCC)، والبرتقالي لإشارة التحكم (Signal).",
          "level": "easy"
        },
        {
          "q": "For a standard SG90 servo driven at 50 Hz (T = 20 ms), what pulse width and duty cycle command the neutral 90° (0° center) position?",
          "qAr": "لمحرك سيرفو SG90 يعمل على تردد 50 Hz، ما عرض النبضة ونسبة الـ Duty Cycle لزاوية المنتصف 90°؟",
          "options": [
            "1.0 ms (5%)",
            "2.0 ms (10%)",
            "1.5 ms (7.5%)",
            "10 ms (50%)"
          ],
          "correct": 2,
          "expEn": "At 50 Hz (20 ms period): 1 ms (5%) = 0°, 1.5 ms (7.5%) = 90° neutral, 2 ms (10%) = 180°.",
          "expAr": "عند 90° يكون عرض النبضة 1.5 ms أي Duty Cycle = 1.5/20 × 100 = 7.5%.",
          "level": "medium"
        },
        {
          "q": "For a Non-Inverting Op-Amp (Lab 8) with R_f = 20 kΩ and R_in = 10 kΩ, what is the voltage gain?",
          "qAr": "لمكبر عمليات غير عاكس (Non-Inverting Op-Amp) بمقاومات Rf = 20kΩ و Rin = 10kΩ، ما قيمة الكسب (Gain)؟",
          "options": [
            "0.5",
            "2",
            "−2",
            "3"
          ],
          "correct": 3,
          "expEn": "Gain = 1 + (R_f / R_in) = 1 + (20 / 10) = 3.",
          "expAr": "الكسب = 1 + (Rf / Rin) = 1 + 2 = 3.",
          "level": "medium"
        },
        {
          "level": "hard",
          "q": "Using the Lab 8 SG90 servo equation `Duty% = 5 + θ / 36` at `50 Hz` (`T = 20 ms`), what Duty Cycle and pulse width command `θ = 144°`?",
          "qAr": "باستخدام معادلة معمل 8 للسيرفو SG90 (`Duty% = 5 + θ / 36` عند 50Hz)، ما نسبة Duty Cycle وعرض النبضة للزاوية `144°`؟",
          "options": [
            "9.0% (1.80 ms)",
            "7.5% (1.50 ms)",
            "8.0% (1.60 ms)",
            "10.0% (2.00 ms)"
          ],
          "correct": 0,
          "expEn": "Duty = 5 + 144/36 = 5 + 4 = 9.0%. Pulse width = 0.09 × 20 ms = 1.80 ms!",
          "expAr": "Duty = 5 + 144/36 = 9.0%، وعرض النبضة = 0.09 × 20 ms = 1.80 ms."
        },
        {
          "q": "According to the L298N truth table, what happens when IN1 = HIGH and IN2 = HIGH?",
          "qAr": "طبقاً لجدول حقيقة L298N، ماذا يحدث عندما يكون IN1 = 1 و IN2 = 1؟",
          "options": [
            "Driver explodes",
            "Maximum speed forward",
            "Reverse at half speed",
            "Motor OFF (Brake)"
          ],
          "correct": 3,
          "expEn": "Both (0, 0) and (1, 1) stop the motor (0,0 = coast; 1,1 = active brake).",
          "expAr": "يتوقف الموتور (حالة فرملة Brake)، وكذلك عند (0, 0) يتوقف.",
          "level": "trap"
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
        "Sections(Eng Ahmed)/LAB_9.pdf"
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
          "title": "🔥 TWO MASSIVE Lab 9 Stepper Slide Bugs + Stepper vs. Servo Comparison",
          "titleAr": "🔥 خطآن قاتلان في كود الـ Stepper بالسلايد + مقارنة Stepper مقابل Servo",
          "en": "Guaranteed 'Spot the Bug' practical exam questions from Lab 9 slides, plus step-angle math:",
          "ar": "أقوى أسئلة «اكتشف الخطأ» في العملي من سلايد Lab 9 بالإضافة لقانون زاوية الخطوة:",
          "points": [
            {
              "head": "⚠️ Bug #1 — Pin/Coil Order Twitching!",
              "en": "Wiring <code>pins = [IN1, IN2, IN3, IN4]</code> (<code>[A+, A−, B+, B−]</code>) with the slide sequence <code>1100, 0110, 0011, 1001</code> (or <code>1000, 0100, 0010, 0001</code>) energizes <code>A+</code> and <code>A−</code> back-to-back instead of alternating Coil A and Coil B — causing the motor to <strong>twitch/vibrate instead of spinning</strong>! <strong>Fix:</strong> Reorder pins to <code>[IN1, IN3, IN2, IN4]</code> (<code>[A+, B+, A−, B−]</code>) OR reorder the sequence to alternate coils.",
              "ar": "<strong>الخطأ الأول (الاهتزاز بدل الدوران):</strong> ترتيب <code>[IN1, IN2, IN3, IN4]</code> يعني <code>[A+, A−, B+, B−]</code> مع تتابع السلايد بيشغّل طرفي نفس الملف ورا بعض فالموتور يتهز وما يلفش! <strong>الحل:</strong> عدّل ترتيب الأطراف لـ <code>[IN1, IN3, IN2, IN4]</code> (أو بدّل العمودين 2 و3 في جدول التتابع)."
            },
            {
              "head": "⚠️ Bug #2 — 4× Slowdown Loop Bug!",
              "en": "The slide placed <code>time.sleep(delay)</code> <strong>INSIDE</strong> the inner 4-pin loop (<code>for pin, val in zip(pins, step):</code>), sleeping <strong>4 × delay</strong> on every single step! So 200 steps at <code>0.04 s</code> takes <strong>32 seconds instead of 8 seconds</strong>! <strong>Fix:</strong> Unindent <code>time.sleep(delay)</code> one level so it runs ONCE per step.",
              "ar": "<strong>الخطأ الثاني (بطء 4 أضعاف!):</strong> وضع <code>time.sleep(delay)</code> جوه لوب الـ 4 أطراف بيخلي كل خطوة تستنى <strong>4 × delay</strong> (مثلاً 200 خطوة × 0.04ث تاخد 32 ثانية بدل 8 ثواني!). <strong>الحل:</strong> طلع <code>time.sleep(delay)</code> بره اللوب الداخلي."
            },
            {
              "head": "Step Angle Math & Stepper vs. Servo Comparison",
              "en": "• <strong>Slide 4 Example:</strong> 8 stator poles, 6 rotor teeth ⇒ Step Angle = <code>360/6 − 360/8 = 60° − 45° = <strong>15°</strong></code> ⇒ <code>360/15 = <strong>24 steps/rev</strong></code>.<br>• <strong>Standard NEMA 17:</strong> <code>1.8°/step ⇒ <strong>200 steps/rev</strong></code>.<br>• <strong>Stepper vs. Servo:</strong> Stepper = Open-loop (no encoder), very strong holding torque, high power/heat, torque drops at high speed, can lose steps under heavy load. Servo = Closed-loop (pot/encoder), high torque at high speed, cooler, self-corrects errors.",
              "ar": "• <strong>مثال سلايد 4:</strong> 8 أقطاب stator و 6 أسنان rotor ← زاوية الخطوة <code>60° − 45° = 15°</code> (24 خطوة/لفة)؛ وموتور NEMA 17 زاويته <code>1.8°</code> (200 خطوة/لفة).<br>• <strong>الفرق عن السيرفو:</strong> الـ Stepper دائرة مفتوحة (بدون Encoder) بعزم تثبيت عالي لكن عزمه بيقل مع السرعة وممكن يفوّت خطوات، أما السيرفو فدائرة مغلقة يصحح خطأه تلقائياً."
            }
          ]
        }
      ],
      "videos": [
        {
          "lang": "AR",
          "featured": true,
          "duration": "Playlist · 3 Sections",
          "title": "⭐ شرح 3 سكاشن روبوتكس — Unimate Community · جامعة المنوفية",
          "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe6nsomtNSnmo0S-5os31-4f&si=NU6MqadS4fz-MCDM",
          "note": "قائمة شرح عربي من Unimate Community (جامعة المنوفية) تغطي 3 سكاشن من منهج المعامل."
        },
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
            "3 wires; needs 50 Hz PWM",
            "6 wires; unidirectional current",
            "2 wires; runs on AC",
            "4 wires; no center tap so current must reverse direction in each coil"
          ],
          "correct": 3,
          "expEn": "Bipolar steppers have 4 wires (2 coils, no center taps) and require reversing current polarity in each coil via H-bridges (delivering higher torque).",
          "expAr": "له 4 أسلاك بدون طرف أوسط (Center Tap)، فيحتاج لعكس اتجاه التيار في كل ملف باستخدام H-Bridge مما يعطي عزماً أعلى.",
          "level": "easy"
        },
        {
          "q": "Which motor operates OPEN-LOOP with strong holding torque at low speed, but loses torque at high speed and runs hotter?",
          "qAr": "أي محرك يعمل بدائرة مفتوحة (Open-Loop) بعزم تثبيت قوي عند السرعات المنخفضة لكنه يسخن ويفقد عزمه في السرعات العالية؟",
          "options": [
            "Servo Motor",
            "LVDT",
            "Stepper Motor",
            "Potentiometer"
          ],
          "correct": 2,
          "expEn": "Stepper motors are open-loop and stay continuously energized (strong holding torque, more heat, torque drops at high speed).",
          "expAr": "محرك الخطوة (Stepper Motor) يعمل Open-Loop ويسحب تياراً مستمراً فيعطي عزم تثبيت قوي لكنه يسخن ويضعف عزمه مع السرعة العالية.",
          "level": "medium"
        },
        {
          "q": "In the Lab 9 Full-Step sequence `[[1,1,0,0], [0,1,1,0], [0,0,1,1], [1,0,0,1]]`, how do you reverse the stepper rotation direction in Python?",
          "qAr": "في كود الخطوة الكاملة بالمعمل التاسع، كيف نعكس اتجاه دوران محرك الخطوة؟",
          "options": [
            "Iterate through the reversed sequence `step_sequence[::-1]`",
            "Change delay to negative",
            "Disconnect GPIO 12",
            "Set all pins to 1"
          ],
          "correct": 0,
          "expEn": "Reversing the coil energization order (`step_sequence[::-1]`) reverses the rotating magnetic field and motor rotation direction.",
          "expAr": "بعكس ترتيب خطوات تنشيط الملفات باستخدام step_sequence[::-1].",
          "level": "medium"
        },
        {
          "q": "On the 16-pin L293D driver used in Lab 9, what are Pins 8 (VCC2) and 16 (VCC1) connected to?",
          "qAr": "في شريحة L293D ذات الـ 16 طرفاً في المعمل التاسع، بماذا يتصل الطرف 8 (VCC2) والطرف 16 (VCC1)؟",
          "options": [
            "Both connected to GND",
            "Pin 8 = Motor supply (+9V), Pin 16 = Logic supply (3.3V from RPi)",
            "Pin 8 = Signal, Pin 16 = Analog input",
            "Pin 8 = 3.3V, Pin 16 = 24V"
          ],
          "correct": 1,
          "expEn": "On L293D, Pin 16 (VCC1) powers internal logic (3.3V/5V), while Pin 8 (VCC2) supplies higher motor power (+9V battery in Lab 9).",
          "expAr": "الطرف 8 (VCC2) لتغذية الموتور (+9V) والطرف 16 (VCC1) لتغذية الدائرة المنطقية (3.3V من الراسبيري باي).",
          "level": "medium"
        },
        {
          "q": "What bug occurs if `time.sleep(delay)` is mistakenly indented INSIDE the `for pin, val in zip(pins, step):` loop?",
          "qAr": "ماذا يحدث إذا كُتب سطر time.sleep(delay) خطأً داخل حلقة for pin, val in zip(pins, step)؟",
          "options": [
            "Each coil pin updates with a delay between pins (4× slower & staggered switching)",
            "Syntax error",
            "The motor reverses",
            "The motor runs 4× faster"
          ],
          "correct": 0,
          "expEn": "All 4 pins of a step must be updated simultaneously before waiting `delay`; sleeping inside the pin loop pauses after every single pin!",
          "expAr": "تتأخر كل بن عن التانية بمدة delay بدل ما يتحدثوا الأربعة مع بعض، ويبقى الزمن أبطأ 4 مرات!",
          "level": "hard"
        },
        {
          "level": "hard",
          "q": "A Bipolar Stepper Motor (`1.8°/step`) is driven in Full-Step mode with `delay = 5 ms` between consecutive steps. What is its rotational speed in RPM?",
          "qAr": "محرك ستيبر ثنائي القطبية (`1.8°` لكل خطوة) يعمل بوضع Full-Step بتأخير `5 ms` بين كل خطوة والتي تليها. ما سرعته بالـ RPM؟",
          "options": [
            "120 RPM",
            "200 RPM",
            "30 RPM",
            "60 RPM"
          ],
          "correct": 3,
          "expEn": "Steps/rev = 360° / 1.8° = 200 steps. Time per revolution = 200 × 0.005 s = 1.0 second ⇒ 60 revolutions/minute = 60 RPM!",
          "expAr": "عدد الخطوات/لفة = 360/1.8 = 200 خطوة ← زمن اللفة الواحدة = 200 × 0.005 = 1 ثانية ⇐ 60 لفة/دقيقة (60 RPM)!"
        }
      ]
    }
  ],
  "questionBank": [
    {
      "id": "dr-tarek-sensors-q1",
      "source": "Dr. Tarek Classroom Exam/Quiz · Question-1 (Ch. 9 Sensors)",
      "examGroup": "Recent Exam · Ch. 9 Sensors (Dr. Tarek)",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Theory & Calculation",
      "level": "trap",
      "marks": "5 Marks",
      "freq": "Actual Dr. Tarek Exam!",
      "shortLabel": "Strain Gauge Temperature + Dummy Gauge Diagram + 6-Track Absolute Encoder & Gray Code",
      "question": "<strong>Question-1 (5 Marks — Actual Dr. Tarek Exam):</strong><br><strong>A)</strong> How does the change in temperature affect a strain gauge?<br><strong>B)</strong> Explain with the aid of drawing... How to overcome this problem?<br><strong>C)</strong> An Absolute encoder uses <strong>6 tracks</strong>, What is the resolution of that encoder?<br><strong>D)</strong> What is the problem of Absolute encoder? and how to overcome it?",
      "questionAr": "<strong>السؤال الأول (5 درجات — امتحان د. طارق الفعلي على الحساسات):</strong><br><strong>A)</strong> كيف يؤثر تغير درجة الحرارة على مقياس الإجهاد (Strain Gauge)؟<br><strong>B)</strong> اشرح بالرسم كيف نتغلب على هذه المشكلة؟<br><strong>C)</strong> مُشفّر مطلق (Absolute Encoder) يستخدم <strong>6 مسارات (6 tracks)</strong>، ما هي دقّته (Resolution)؟<br><strong>D)</strong> ما هي مشكلة الـ Absolute Encoder؟ وكيف نتغلب عليها؟",
      "answer": "<strong>A) Effect of Temperature Change on a Strain Gauge:</strong><br>1. <strong>Direct Resistance Drift:</strong> Temperature changes alter the electrical resistance of the gauge wire/foil directly (<code>ΔR<sub>T</sub></code>) even with zero applied load.<br>2. <strong>Differential Thermal Expansion (Apparent Strain):</strong> The gauge and the test specimen expand/contract at different thermal rates, inducing false thermal strain indistinguishable from true mechanical strain.<br>3. <strong>Leadwire Resistance Drift:</strong> Temperature changes along connecting leadwires also change wire resistance.<br><br><strong>B) How to Overcome It (with Drawing) — Dummy Gauge in an ADJACENT Bridge Arm:</strong><br>• Mount an identical <strong>Dummy (compensating) gauge <code>R₂</code></strong> on an <strong>unloaded piece of the SAME material</strong> kept at the <strong>SAME temperature</strong> as the active gauge <code>R₁</code>.<br>• Connect <code>R₁</code> (Active: <code>R + ΔR<sub>strain</sub> + ΔR<sub>T</sub></code>) and <code>R₂</code> (Dummy: <code>R + ΔR<sub>T</sub></code>) in <strong>ADJACENT arms</strong> of a Wheatstone Bridge!<br>• Bridge output: <code>V<sub>out</sub> ≈ (V<sub>in</sub> / 4) · (ΔR₁/R − ΔR₂/R) = (V<sub>in</sub> / 4) · [(ΔR<sub>strain</sub> + ΔR<sub>T</sub>) − ΔR<sub>T</sub>] / R = <strong>(V<sub>in</sub> / 4) · (ΔR<sub>strain</sub> / R)</strong></code> — the thermal error <code>ΔR<sub>T</sub></code> <strong>cancels out completely!</strong><br>• <em>(Also: use a 3-wire connection to cancel leadwire resistance changes.)</em><div class=\"diagram-box\"><svg viewBox=\"0 0 680 265\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Wheatstone Bridge with Active and Dummy Strain Gauges in Adjacent Arms\">\n  <style>\n    .w{stroke:#2563eb;stroke-width:2.4;fill:none}\n    .g{stroke:#0d9488;stroke-width:2.4;fill:var(--surface,#fff)}\n    .a{stroke:#dc2626;stroke-width:2.4;fill:var(--surface,#fff)}\n    .r{stroke:#64748b;stroke-width:2.2;fill:var(--surface,#fff)}\n    .t{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .red{font:700 11.5px Inter,sans-serif;fill:#dc2626}\n    .teal{font:700 11.5px Inter,sans-serif;fill:#0d9488}\n  </style>\n  <!-- Title -->\n  <text x=\"340\" y=\"20\" text-anchor=\"middle\" class=\"t\">Temperature Compensation: Active (R₁) &amp; Dummy (R₂) in ADJACENT Arms</text>\n\n  <!-- Diamond Bridge Nodes: Top(220,42), Left(95,135), Right(345,135), Bottom(220,228) -->\n  <line x1=\"220\" y1=\"42\" x2=\"95\" y2=\"135\" class=\"w\"/>\n  <line x1=\"95\" y1=\"135\" x2=\"220\" y2=\"228\" class=\"w\"/>\n  <line x1=\"220\" y1=\"42\" x2=\"345\" y2=\"135\" class=\"w\"/>\n  <line x1=\"345\" y1=\"135\" x2=\"220\" y2=\"228\" class=\"w\"/>\n\n  <!-- R1 Active (Top-Left arm) -->\n  <rect x=\"118\" y=\"68\" width=\"76\" height=\"30\" rx=\"6\" class=\"a\"/>\n  <text x=\"156\" y=\"87\" text-anchor=\"middle\" class=\"red\">R₁ (Active)</text>\n  <text x=\"108\" y=\"60\" text-anchor=\"end\" class=\"s\">R + ΔR_strain + ΔR_T</text>\n\n  <!-- R2 Dummy (Bottom-Left arm — ADJACENT!) -->\n  <rect x=\"118\" y=\"170\" width=\"76\" height=\"30\" rx=\"6\" class=\"g\"/>\n  <text x=\"156\" y=\"189\" text-anchor=\"middle\" class=\"teal\">R₂ (Dummy)</text>\n  <text x=\"108\" y=\"214\" text-anchor=\"end\" class=\"s\">R + ΔR_T (Unloaded)</text>\n\n  <!-- R3 Fixed (Top-Right arm) -->\n  <rect x=\"246\" y=\"68\" width=\"76\" height=\"30\" rx=\"6\" class=\"r\"/>\n  <text x=\"284\" y=\"87\" text-anchor=\"middle\" class=\"t\">R₃ (Fixed)</text>\n\n  <!-- R4 Fixed (Bottom-Right arm) -->\n  <rect x=\"246\" y=\"170\" width=\"76\" height=\"30\" rx=\"6\" class=\"r\"/>\n  <text x=\"284\" y=\"189\" text-anchor=\"middle\" class=\"t\">R₄ (Fixed)</text>\n\n  <!-- Vin Excitation -->\n  <circle cx=\"220\" cy=\"42\" r=\"4.5\" fill=\"#2563eb\"/>\n  <circle cx=\"220\" cy=\"228\" r=\"4.5\" fill=\"#2563eb\"/>\n  <text x=\"220\" y=\"34\" text-anchor=\"middle\" class=\"t\">+V_in</text>\n  <text x=\"220\" y=\"246\" text-anchor=\"middle\" class=\"t\">GND (0 V)</text>\n\n  <!-- Vout Meter across Left & Right -->\n  <circle cx=\"95\" cy=\"135\" r=\"4.5\" fill=\"#2563eb\"/>\n  <circle cx=\"345\" cy=\"135\" r=\"4.5\" fill=\"#2563eb\"/>\n  <line x1=\"95\" y1=\"135\" x2=\"185\" y2=\"135\" stroke=\"#d97706\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/>\n  <line x1=\"255\" y1=\"135\" x2=\"345\" y2=\"135\" stroke=\"#d97706\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/>\n  <circle cx=\"220\" cy=\"135\" r=\"22\" fill=\"var(--surface,#fff)\" stroke=\"#d97706\" stroke-width=\"2.2\"/>\n  <text x=\"220\" y=\"139\" text-anchor=\"middle\" class=\"t\" style=\"fill:#d97706\">V_out</text>\n\n  <!-- Physical Mounting Side Box -->\n  <rect x=\"405\" y=\"45\" width=\"260\" height=\"86\" rx=\"8\" fill=\"rgba(220,38,38,0.06)\" stroke=\"#dc2626\" stroke-width=\"1.6\"/>\n  <text x=\"535\" y=\"66\" text-anchor=\"middle\" class=\"red\">Loaded Specimen (Same Material)</text>\n  <rect x=\"445\" y=\"76\" width=\"180\" height=\"22\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#475569\"/>\n  <rect x=\"505\" y=\"80\" width=\"60\" height=\"14\" rx=\"2\" fill=\"#dc2626\"/>\n  <text x=\"535\" y=\"91\" text-anchor=\"middle\" style=\"font:700 9.5px Inter,sans-serif;fill:#fff\">R₁ Active</text>\n  <text x=\"424\" y=\"91\" class=\"red\">← F</text>\n  <text x=\"630\" y=\"91\" class=\"red\">F →</text>\n  <text x=\"535\" y=\"118\" text-anchor=\"middle\" class=\"s\">Feels: Strain (ε) + Temperature (ΔT)</text>\n\n  <rect x=\"405\" y=\"145\" width=\"260\" height=\"86\" rx=\"8\" fill=\"rgba(13,148,136,0.07)\" stroke=\"#0d9488\" stroke-width=\"1.6\"/>\n  <text x=\"535\" y=\"166\" text-anchor=\"middle\" class=\"teal\">Unloaded Piece (Same Material &amp; ΔT)</text>\n  <rect x=\"445\" y=\"176\" width=\"180\" height=\"22\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#475569\"/>\n  <rect x=\"505\" y=\"180\" width=\"60\" height=\"14\" rx=\"2\" fill=\"#0d9488\"/>\n  <text x=\"535\" y=\"191\" text-anchor=\"middle\" style=\"font:700 9.5px Inter,sans-serif;fill:#fff\">R₂ Dummy</text>\n  <text x=\"535\" y=\"218\" text-anchor=\"middle\" class=\"s\">Feels: Temperature (ΔT) ONLY — No Load!</text>\n</svg></div><strong>C) Resolution of a 6-Track Absolute Encoder:</strong><br>• Number of tracks (bits): <code>n = 6</code>.<br>• Number of unique positions/codes per revolution: <code>N = 2<sup>6</sup> = <strong>64 positions (steps/rev)</strong></code>.<br>• Angular resolution: <code>360° / 2<sup>6</sup> = 360° / 64 = <strong>5.625° per step</strong></code>.<br><br><strong>D) Problem of Absolute Encoder &amp; How to Overcome It:</strong><br>• <strong>Problem (Multi-Bit Transition Ambiguity):</strong> In a standard <strong>natural binary</strong> disk, multiple bits must switch simultaneously at transitions (e.g., <code>3 = 011 → 4 = 100</code> or <code>31 = 011111 → 32 = 100000</code>). Because of tiny mechanical/optical misalignments, bits do not flip at the exact same instant, causing <strong>grossly wrong intermediate readings</strong> (e.g., reading <code>111 = 7</code> or <code>000 = 0</code> instead of <code>4</code>!). <em>(Also higher cost/size since each extra bit adds a whole track &amp; sensor.)</em><br>• <strong>Solution:</strong> Encode the disk using <strong>Gray Code (Reflected Binary Code)</strong> instead of natural binary! In Gray Code, <strong>only ONE single bit changes</strong> between any two adjacent sectors (including wrap-around), completely eliminating multi-bit switching ambiguity (max error ≤ ±1 LSB). Convert Gray Code back to binary in the processor via XOR.",
      "answerAr": "<strong>A) تأثير الحرارة على الـ Strain Gauge:</strong><br>1) تغير المقاومة الكهربية للسلك/الشريحة مباشرة مع الحرارة (<code>ΔR_T</code>) حتى بدون حمل.<br>2) اختلاف معامل التمدد الحراري بين الحساس والجسم المُقاس فيولد إجهاد حراري كاذب (Apparent Strain) يتداخل مع الإجهاد الحقيقي (وكذلك تغير مقاومة أسلاك التوصيل).<br><br><strong>B) الحل بالرسم (قنطرة ويتستون + Dummy Gauge):</strong><br>نركب حساس مطابق تماماً (<strong>Dummy Gauge <code>R₂</code></strong>) على قطعة <strong>غير محمّلة من نفس المادة وفي نفس درجة الحرارة</strong>، ونوصله في <strong>ذراع مجاور (Adjacent Arm)</strong> للحساس الفعّال <code>R₁</code> في قنطرة ويتستون! لأن جهد الخرج يطرح الذراعين المتجاورين (<code>ΔR₁ − ΔR₂</code>)، تأثير الحرارة <code>ΔR_T</code> <strong>يُلغى تماماً</strong> ويفضل الإجهاد الحقيقي فقط! (ومع توصيل 3 أسلاك لإلغاء تأثير حرارة الأسلاك).<br><br><strong>C) دقة Absolute Encoder بـ 6 مسارات (6 tracks):</strong><br>• عدد المواضع المميزة في اللفة = <code>2<sup>6</sup> = <strong>64 موضع</strong></code>.<br>• الدقة الزاوية = <code>360° / 64 = <strong>5.625° لكل خطوة</strong></code>.<br><br><strong>D) مشكلة الـ Absolute Encoder وحلها:</strong><br>• <strong>المشكلة:</strong> في الكود الثنائي العادي (Natural Binary)، أكتر من بت بيتغيروا في نفس اللحظة عند بعض الانتقالات (زي <code>011 ← 100</code> أو <code>011111 ← 100000</code>)، وبسبب عدم محاذاة الحساسات بدقة 100% بتطلع قراءات وسيطة <strong>غلط تماماً</strong>! (بالإضافة للتكلفة وحجم القرص مع زيادة المسارات).<br>• <strong>الحل:</strong> استخدام <strong>كود جراي (Gray Code)</strong> بدلاً من الثنائي العادي، لأن <strong>بت واحد فقط</strong> بيتغير بين أي موضعين متجاورين، فيمنع القراءات الخاطئة تماماً ثم يُحوّل لثنائي داخل المعالج بـ XOR.",
      "note": {
        "en": "Remember Dr. Tarek's Lecture 6 recording warning: ALWAYS place the Dummy Gauge R₂ in an ADJACENT arm (next to R₁) — putting it in the OPPOSITE arm DOUBLES the temperature error instead of canceling it!",
        "ar": "افتكر تحذير د. طارق في ريكورد المحاضرة 6: الـ Dummy Gauge لازم يتحط في الذراع المجاور (Adjacent) عشان يطرح تأثير الحرارة؛ لو حطيته في الذراع المقابل (Opposite) هتضاعف الغلط!"
      }
    },
    {
      "id": "ch9-10-points-master",
      "source": "ACE 322 Final Scope · Exact 10 Required Ch. 9 Points",
      "examGroup": "Recent Exam · Ch. 9 Sensors (Dr. Tarek)",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Theory & Diagrams",
      "level": "medium",
      "marks": "Complete Ch. 9 Scope",
      "freq": "100% On-Syllabus!",
      "shortLabel": "All 10 Required Ch. 9 Points (Switches, Pot, LVDT 3 Core States, Encoders & 3-Wire Drawing)",
      "question": "Summarize ALL 10 required concepts of <strong>Chapter 9 (Sensors)</strong> for the Final Exam (excluding skipped middle derivations):<br>1) Sensor definition &nbsp; 2) Proximity vs. Switches &nbsp; 3) Switch types &nbsp; 4) Potentiometer &amp; uses &nbsp; 5) LVDT &amp; output for all 3 core states &nbsp; 6) Absolute vs. Incremental Optical Encoders &amp; resolutions &nbsp; 7) Strain Gage uses, resistance factors (<code>R = ρL/A</code>), and <strong>3-Wire Leadwire Compensation Drawing</strong>.",
      "questionAr": "ملخص الـ 10 نقط المطلوبة بالضبط في شابتر 9 للفاينال (الحساسات، الفرق بين Proximity و Switches، أنواع الـ Switches، الـ Potentiometer، الـ LVDT وحالات الـ Core الثلاثة، الـ Absolute و Incremental Encoders والـ Resolution، الـ Strain Gage وعوامل تغيرها، ورسمة الـ 3-Wire).",
      "answer": "• <strong>1. Sensor:</strong> Transducer that measures a physical variable and outputs a corresponding electrical signal.<br>• <strong>2. Proximity vs. Switches:</strong> Proximity senses nearby objects <strong>without physical contact</strong> (inductive/capacitive/optical/magnetic → no mechanical wear); Switches require physical mechanical contact.<br>• <strong>3. Switch Types:</strong> Limit switches (end-of-travel), Microswitches, Reed switches (magnetic), Optical/Photoelectric switches (NO / NC / SPDT).<br>• <strong>4. Potentiometer:</strong> Analog variable resistor (voltage divider) used to measure <strong>linear or rotary joint position</strong>.<br>• <strong>5. LVDT &amp; 3 Core States:</strong> 1 AC primary + 2 series-opposing secondaries + movable iron core ⇒ <strong>Center (Null):</strong> <code>V<sub>out</sub> = 0</code> · <strong>Right (+x):</strong> <code>V<sub>out</sub> ∝ +x</code> (0° phase) · <strong>Left (−x):</strong> <code>V<sub>out</sub> ∝ |x|</code> with <strong>180° phase shift</strong> (demodulator detects direction).<br>• <strong>6–8. Encoders &amp; Resolution:</strong> Absolute (<code>N</code> tracks, remembers position, uses <strong>Gray Code</strong>): <code>360° / 2<sup>N</sup></code>. Incremental (<code>M</code> PPR, channels A &amp; B 90° apart for direction, loses position on power-off): <code>360° / M</code> (1X) or <code>360° / (4M)</code> (4X quadrature).<br>• <strong>9–10. Strain Gage &amp; Fixes:</strong> Bonded foil measuring strain/force/torque; <code>R = ρL/A</code> changes with length <code>L</code>, area <code>A</code>, resistivity <code>ρ</code>. Fix <strong>Temperature</strong> with an unloaded <strong>Dummy Gauge in an ADJACENT Wheatstone arm</strong> (see <code>dr-tarek-sensors-q1</code>); fix <strong>Long Leadwires</strong> with a <strong>3-Wire Connection</strong>:<div class=\"diagram-box\"><svg viewBox=\"0 0 650 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"3-Wire Strain Gage Leadwire Temperature Compensation Diagram\">\n  <style>\n    .w{stroke:#2563eb;stroke-width:2.2;fill:none}\n    .lw{stroke:#dc2626;stroke-width:2.2;stroke-dasharray:5 3;fill:none}\n    .b{stroke:#0d9488;stroke-width:2.2;fill:var(--surface,#fff)}\n    .r{stroke:#64748b;stroke-width:2;fill:var(--surface,#fff)}\n    .t{font:700 11.5px Inter,sans-serif;fill:currentColor}\n    .s{font:600 10px Inter,sans-serif;fill:#64748b}\n    .red{font:700 10.5px Inter,sans-serif;fill:#dc2626}\n  </style>\n  <text x=\"325\" y=\"18\" text-anchor=\"middle\" class=\"t\">3-Wire Strain Gage Hookup (Leadwire Temperature Compensation)</text>\n  <!-- Remote Active Gage on left -->\n  <rect x=\"26\" y=\"76\" width=\"110\" height=\"68\" rx=\"8\" class=\"b\"/>\n  <text x=\"81\" y=\"105\" text-anchor=\"middle\" class=\"t\" style=\"fill:#0d9488\">Active Gage R₁</text>\n  <text x=\"81\" y=\"122\" text-anchor=\"middle\" class=\"s\">(Remote Specimen)</text>\n  <!-- 3 Long Leadwires -->\n  <line x1=\"136\" y1=\"88\" x2=\"295\" y2=\"52\" class=\"lw\"/>\n  <text x=\"208\" y=\"59\" text-anchor=\"middle\" class=\"red\">Wire 1 (R_L1) → Arm 1</text>\n  <line x1=\"136\" y1=\"110\" x2=\"295\" y2=\"110\" class=\"w\"/>\n  <text x=\"214\" y=\"103\" text-anchor=\"middle\" class=\"s\">Wire 2 (Meter Lead — I ≈ 0)</text>\n  <line x1=\"136\" y1=\"132\" x2=\"295\" y2=\"168\" class=\"lw\"/>\n  <text x=\"208\" y=\"170\" text-anchor=\"middle\" class=\"red\">Wire 3 (R_L3) → Arm 2</text>\n  <!-- Bridge on right -->\n  <line x1=\"295\" y1=\"52\" x2=\"420\" y2=\"38\" class=\"w\"/>\n  <line x1=\"420\" y1=\"38\" x2=\"545\" y2=\"110\" class=\"w\"/>\n  <line x1=\"545\" y1=\"110\" x2=\"420\" y2=\"182\" class=\"w\"/>\n  <line x1=\"295\" y1=\"168\" x2=\"420\" y2=\"182\" class=\"w\"/>\n  <rect x=\"330\" y=\"158\" width=\"66\" height=\"24\" rx=\"5\" class=\"r\"/>\n  <text x=\"363\" y=\"174\" text-anchor=\"middle\" class=\"t\">R₂</text>\n  <rect x=\"462\" y=\"56\" width=\"66\" height=\"24\" rx=\"5\" class=\"r\"/>\n  <text x=\"495\" y=\"72\" text-anchor=\"middle\" class=\"t\">R₃</text>\n  <rect x=\"462\" y=\"138\" width=\"66\" height=\"24\" rx=\"5\" class=\"r\"/>\n  <text x=\"495\" y=\"154\" text-anchor=\"middle\" class=\"t\">R₄</text>\n  <!-- Vout -->\n  <line x1=\"295\" y1=\"110\" x2=\"395\" y2=\"110\" stroke=\"#d97706\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/>\n  <line x1=\"445\" y1=\"110\" x2=\"545\" y2=\"110\" stroke=\"#d97706\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/>\n  <circle cx=\"420\" cy=\"110\" r=\"20\" fill=\"var(--surface,#fff)\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"420\" y=\"114\" text-anchor=\"middle\" class=\"t\" style=\"fill:#d97706\">V_out</text>\n  <text x=\"420\" y=\"30\" text-anchor=\"middle\" class=\"t\">+V_in</text>\n  <text x=\"420\" y=\"200\" text-anchor=\"middle\" class=\"t\">GND</text>\n  <text x=\"580\" y=\"106\" text-anchor=\"middle\" class=\"s\">R_L1 &amp; R_L3 in</text>\n  <text x=\"580\" y=\"120\" text-anchor=\"middle\" class=\"s\">adjacent arms</text>\n  <text x=\"580\" y=\"134\" text-anchor=\"middle\" class=\"red\">⇒ Cancel out!</text>\n</svg></div>",
      "answerAr": "كل الـ 10 نقط المطلوبة بالترتيب في شابتر 9 (بدون القوانين والإثباتات اللي الدكتور عمل لها Skip) مع رسمة توصيل <strong>الـ 3 أسلاك (3-Wire)</strong> لإلغاء تأثير حرارة مقاومة الأسلاك الطويلة، بجانب رسمة الـ <strong>Dummy Gauge</strong> في السؤال الأول فوق."
    },
    {
      "id": "heba-adc-voltage-final",
      "source": "Eng. Heba Final Alert · Lab 5–6 (Convert Signal to Voltage)",
      "examGroup": "Sections & Labs 1–9",
      "lecture": "Sections 1–9: RPi & Labs",
      "type": "Problem / Calculation",
      "level": "trap",
      "marks": "Guaranteed Final Law!",
      "freq": "Eng. Heba: بيجي على طول!",
      "shortLabel": "Convert Signal to Voltage: ((V_ref_max − V_ref_min)/(2¹² − 1)) × Value + V_ref_min",
      "question": "<strong>🔥 Eng. Heba Guaranteed Final Exam Question (Lab 6 — Convert Signal to Voltage):</strong><br>(a) Write the general formula to convert a 12-bit MCP3208 digital reading (<code>Value</code>) into analog voltage on any range <code>[V<sub>ref min</sub>, V<sub>ref max</sub>]</code>.<br>(b) For a bipolar range of <strong>−5 V to +5 V</strong>, calculate the output voltage for <code>Value = 0</code>, <code>1024</code>, <code>2048</code>, <code>3071</code>, and <code>4095</code>.<br>(c) Show how the formula simplifies for the Raspberry Pi unipolar range <strong>0 V to 3.3 V</strong>, and explain why the denominator is <code>2<sup>12</sup> − 1 = 4095</code> (not 4096).",
      "questionAr": "<strong>🔥 سؤال مضمون في الفاينال (تأكيد م. هبة — Convert Signal to Voltage):</strong><br>(أ) اكتب القانون العام لتحويل القراءة الرقمية (12-bit) إلى جهد على أي مدى <code>[V_ref min, V_ref max]</code>.<br>(ب) احسب الجهد الناتج على مدى <code>[−5V, +5V]</code> لقيم <code>Value = 0, 1024, 2048, 3071, 4095</code>.<br>(ج) اكتب الصورة المبسطة لمدى <code>[0V, 3.3V]</code> واشرح لماذا المقام <code>2¹² − 1 = 4095</code>.",
      "answer": "<strong>(a) General Convert Signal to Voltage Formula (12-bit MCP3208):</strong><br><div class='formula-box'><div class='math-line'>V<sub>out</sub> = <strong>((V<sub>ref max</sub> − V<sub>ref min</sub>) / (2<sup>12</sup> − 1)) × Value + V<sub>ref min</sub></strong></div></div><em>(For any general <code>n</code>-bit ADC, replace <code>2<sup>12</sup> − 1 = 4095</code> with <code>2<sup>n</sup> − 1</code>, e.g., 10-bit → 1023.)</em><br><br><strong>(b) Bipolar Range [−5 V, +5 V] (Span = 5 − (−5) = 10 V):</strong><br><code>V<sub>out</sub> = (10 / 4095) × Value − 5</code><br>• <code>Value = 0</code> → <code><strong>−5.00 V</strong></code> (minimum)<br>• <code>Value = 1024</code> → <code>(10/4095)(1024) − 5 ≈ <strong>−2.50 V</strong></code> (¼ scale)<br>• <code>Value = 2048</code> (midscale 2047.5) → <code><strong>0.00 V</strong></code> (midpoint)<br>• <code>Value = 3071</code> → <code>(10/4095)(3071) − 5 ≈ <strong>+2.50 V</strong></code> (¾ scale)<br>• <code>Value = 4095</code> → <code>10 − 5 = <strong>+5.00 V</strong></code> (maximum)<br><br><strong>(c) Unipolar [0 V, 3.3 V] &amp; Why 4095:</strong><br>• Setting <code>V<sub>ref min</sub> = 0</code> and <code>V<sub>ref max</sub> = 3.3</code> gives <code><strong>V<sub>out</sub> = (3.3 / 4095) × Value</strong></code>.<br>• A 12-bit ADC outputs integers from <code>0</code> to <code>4095</code> (<code>2<sup>12</sup> = 4096</code> levels, so there are <strong>4095 equal steps</strong> between 0 and max — dividing by 4095 guarantees <code>Value = 4095</code> hits <code>V<sub>ref max</sub></code> exactly!).",
      "answerAr": "• <strong>القانون العام:</strong> <code>V = ((V<sub>ref max</sub> − V<sub>ref min</sub>) / (2<sup>12</sup> − 1)) × Value + V<sub>ref min</sub></code>.<br>• <strong>على مدى [−5V, +5V]:</strong> الفرق <code>5 − (−5) = 10V</code> ← <code>V = (10/4095)×Value − 5</code>:<br>عند <code>0</code> ← <code>−5V</code> | عند <code>1024</code> ← <code>−2.5V</code> | عند <code>2048</code> ← <code>0V</code> | عند <code>3071</code> ← <code>+2.5V</code> | عند <code>4095</code> ← <code>+5V</code>.<br>• <strong>ليه المقام 4095 مش 4096؟</strong> لأن الأرقام بتبدأ من 0 لحد 4095 (في 4095 خطوة متساوية)، عشان لما القيمة توصل 4095 يطلع الجهد بالضبط <code>V<sub>ref max</sub></code>! (تقدر تجرب أي رقم فوراً في <strong>Tool 4</strong> بحاسبات الموقع)."
    },
    {
      "id": "fin26-ace351-q2",
      "source": "Final 9/6/2026 · Q2 (ACE 351)",
      "examGroup": "Final 9/6/2026 (ACE 351)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "marks": "10 Marks (5+5)",
      "freq": "Dr. Tarek's Exact Lecture Variation!",
      "shortLabel": "2R + Prismatic L₃ (Variable) Robot D-H — Last Joint Changed from Rotary to Prismatic!",
      "question": "<strong>Final 9th June 2026 · Question (2) [10 Marks] (ACE 351 — Dr. Tarek's requested lecture modification: changing the last joint of the L05 Slide 15 robot from rotary θ<sub>3</sub> to prismatic L<sub>3</sub>!):</strong><br>For the planar 2R + telescopic wrist robot shown (base rotary <code>θ<sub>1</sub></code> with link <code>L<sub>1</sub></code>, elbow rotary <code>θ<sub>2</sub></code> with fixed link <code>L<sub>2</sub></code>, and prismatic telescoping wrist extending along Link 2 with <strong><u>L<sub>3</sub> variable</u></strong>, given <code>X<sub>U</sub></code> horizontally right):<br><strong>2-a)</strong> Choose and draw a suitable coordinate frame for each joint using D-H representation. (5 Marks)<br><strong>2-b)</strong> Fill out the D-H parameters table for that robot. (5 Marks)",
      "questionAr": "امتحان فاينل 9/6/2026 (ACE 351 · السؤال التاني — 10 درجات): نفس المثال الذي طلب د. طارق إعادة حله في المحاضرة بتغيير آخر مفصل من دوراني (θ3) إلى خطي Prismatic (L3 متغير)! (أ) ارسم محاور D-H لكل مفصل (5 درجات)، (ب) املأ جدول معاملات D-H للروبوت (5 درجات).",
      "answer": "<strong>2-a) Frame Assignment (3-DOF RRP):</strong><br>• <strong>Z-Axes:</strong> <code>Z<sub>0</sub></code> (out of page ⊙) at Joint 0 (<code>θ<sub>1</sub></code>); <code>Z<sub>1</sub></code> (out of page ⊙, ∥ <code>Z<sub>0</sub></code>) at Joint 1 (<code>θ<sub>2</sub></code>); <code>Z<sub>2</sub> ≡ Z<sub>H</sub></code> pointing <strong>outward along Link 2 &amp; sliding rod L<sub>3</sub></strong>.<br>• <strong>X-Axes:</strong> <code>X<sub>0</sub> ∥ X<sub>U</sub></code> (right); <code>X<sub>1</sub></code> along Link 1 (since <code>Z<sub>0</sub> ∥ Z<sub>1</sub></code>); <strong><code>Z<sub>1</sub></code> &amp; <code>Z<sub>2</sub></code> INTERSECT at Joint 1</strong> ⇒ place <code>X<sub>2</sub></code> at <code>Z<sub>1</sub> ∩ Z<sub>2</sub></code> perpendicular to Link 2 (+90° CCW, matching L05 Slide 15 ⇒ <code>a<sub>2</sub> = 0</code>!); and because Joint 2 is <strong>PRISMATIC</strong>, <strong><code>X<sub>H</sub> ∥ X<sub>2</sub></code> FOREVER</strong> (no twist/rotation about <code>Z<sub>2</sub></code>)!<div class=\"diagram-box\" style=\"margin:10px 0;\"><svg viewBox=\"0 0 740 390\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"ACE 351 Final 9th June 2026 Q2 2R plus Prismatic L3 Variable Robot D-H Frames\">\n  <defs>\n    <marker id=\"azj26\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"axj26\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"avj26\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"auj26\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .tj26{font:700 12px Inter,sans-serif;fill:currentColor}\n    .sj26{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .zj26{font:700 12.5px Inter,sans-serif;fill:#2563eb}\n    .xj26{font:700 12.5px Inter,sans-serif;fill:#0d9488}\n    .vj26{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .rj26{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .armj26{fill:rgba(59,130,246,.13);stroke:#334155;stroke-width:2}\n    .prmj26{fill:rgba(217,119,6,.20);stroke:#b45309;stroke-width:1.8}\n    .cardj26{fill:rgba(100,116,139,.07);stroke:rgba(100,116,139,.28);stroke-width:1.4;rx:10}\n  </style>\n\n  <!-- Title (ample clear margin above diagram!) -->\n  <text x=\"16\" y=\"22\" class=\"tj26\" style=\"font-size:13.5px;\">Final 9/6/2026 · Q(2) (ACE 351) — 2R + Prismatic L₃ (Variable) D-H Frames</text>\n  <text x=\"16\" y=\"39\" class=\"sj26\">Dr. Tarek's Exact Variation: Last Joint Changed from Rotary (θ₃) → Prismatic (L₃ var)!</text>\n  <line x1=\"16\" y1=\"48\" x2=\"724\" y2=\"48\" stroke=\"rgba(100,116,139,.18)\" stroke-width=\"1\"/>\n\n  <!-- Robot Diagram Group shifted cleanly down +52px so NOTHING touches title! -->\n  <g transform=\"translate(0, 52)\">\n    <!-- Universe Reference Frame (top-left) -->\n    <g stroke=\"#64748b\" stroke-width=\"1.6\">\n      <line x1=\"58\" y1=\"106\" x2=\"106\" y2=\"106\" marker-end=\"url(#auj26)\"/>\n      <line x1=\"58\" y1=\"106\" x2=\"58\" y2=\"62\" marker-end=\"url(#auj26)\"/>\n      <line x1=\"58\" y1=\"106\" x2=\"34\" y2=\"128\" marker-end=\"url(#auj26)\"/>\n    </g>\n    <text x=\"110\" y=\"110\" class=\"sj26\" style=\"font-weight:700;\">X_U</text>\n    <text x=\"50\" y=\"56\" class=\"sj26\">Y_U</text>\n    <text x=\"18\" y=\"138\" class=\"sj26\">Z_U</text>\n\n    <!-- Ground Base Support -->\n    <line x1=\"54\" y1=\"308\" x2=\"150\" y2=\"308\" stroke=\"#64748b\" stroke-width=\"2.2\"/>\n    <path d=\"M62,308 L54,318 M76,308 L68,318 M90,308 L82,318 M104,308 L96,318 M118,308 L110,318 M132,308 L124,318 M146,308 L138,318\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <rect x=\"90\" y=\"274\" width=\"24\" height=\"34\" fill=\"rgba(100,116,139,.15)\" stroke=\"#475569\" stroke-width=\"1.8\"/>\n\n    <!-- Link 1 (L1): from J0 (102, 270) to J1 (232, 210) -->\n    <g transform=\"translate(102,270) rotate(-24.8)\">\n      <rect x=\"0\" y=\"-11\" width=\"144\" height=\"22\" rx=\"11\" class=\"armj26\"/>\n      <line x1=\"16\" y1=\"0\" x2=\"128\" y2=\"0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/>\n    </g>\n    <text x=\"148\" y=\"226\" class=\"tj26\">L₁</text>\n\n    <!-- Link 2 (L2) + Prismatic Telescopic Rod (L3 var): from J1 (232, 210) along -55 deg -->\n    <g transform=\"translate(232,210) rotate(-55)\">\n      <rect x=\"0\" y=\"-12\" width=\"118\" height=\"24\" rx=\"10\" class=\"armj26\"/>\n      <rect x=\"112\" y=\"-6.5\" width=\"66\" height=\"13\" rx=\"3\" class=\"prmj26\"/>\n      <path d=\"M178,-12 C192,-12 195,-4 195,0 C195,4 192,12 178,12\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n      <line x1=\"124\" y1=\"20\" x2=\"174\" y2=\"20\" stroke=\"#d97706\" stroke-width=\"2\" marker-start=\"url(#avj26)\" marker-end=\"url(#avj26)\"/>\n    </g>\n    <!-- Labels placed cleanly in open white space away from Z2 axis! -->\n    <text x=\"206\" y=\"138\" class=\"tj26\">L₂ (const)</text>\n    <text x=\"352\" y=\"120\" class=\"vj26\">L₃ (P var!)</text>\n    <text x=\"354\" y=\"68\" class=\"tj26\">H</text>\n\n    <!-- Joint 0 (J0) Frame -->\n    <line x1=\"102\" y1=\"270\" x2=\"216\" y2=\"270\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#axj26)\"/>\n    <text x=\"222\" y=\"274\" class=\"xj26\">X₀ (∥ X_U)</text>\n    <circle cx=\"102\" cy=\"270\" r=\"14\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <circle cx=\"102\" cy=\"270\" r=\"4.2\" fill=\"#2563eb\"/>\n    <text x=\"68\" y=\"256\" class=\"zj26\">⊙ Z₀</text>\n    <path d=\"M156,270 A54,54 0 0,0 151,247\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#avj26)\"/>\n    <text x=\"164\" y=\"260\" class=\"vj26\">θ₁</text>\n\n    <!-- Joint 1 (J1) Frame -->\n    <line x1=\"232\" y1=\"210\" x2=\"340\" y2=\"160\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#axj26)\"/>\n    <text x=\"346\" y=\"162\" class=\"xj26\">X₁</text>\n    <path d=\"M292,182 A66,66 0 0,0 270,156\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#avj26)\"/>\n    <text x=\"294\" y=\"164\" class=\"vj26\">θ₂</text>\n\n    <!-- Z2 == Z_H along Link 2 & L3 -->\n    <line x1=\"232\" y1=\"210\" x2=\"362\" y2=\"24\" stroke=\"#2563eb\" stroke-width=\"2.5\" marker-end=\"url(#azj26)\"/>\n    <text x=\"368\" y=\"30\" class=\"zj26\">Z₂ ≡ Z_H</text>\n\n    <!-- X2 at Z1 ∩ Z2 (Joint 1), 90 deg CCW (up-left) -->\n    <line x1=\"232\" y1=\"210\" x2=\"156\" y2=\"157\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#axj26)\"/>\n    <text x=\"130\" y=\"156\" class=\"xj26\">X₂</text>\n    <path d=\"M220,201 L228,190 L239,198\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.6\"/>\n    <text x=\"166\" y=\"150\" class=\"vj26\">90°+θ₂</text>\n\n    <!-- Joint 1 Circle on top -->\n    <circle cx=\"232\" cy=\"210\" r=\"14\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <circle cx=\"232\" cy=\"210\" r=\"4.5\" fill=\"#dc2626\"/>\n    <text x=\"248\" y=\"230\" class=\"zj26\">⊙ Z₁</text>\n    <text x=\"248\" y=\"244\" class=\"rj26\">(Z₁ ∩ Z₂!)</text>\n\n    <!-- X_H at Hand H (334, 64) strictly PARALLEL to X2 forever! -->\n    <line x1=\"334\" y1=\"64\" x2=\"274\" y2=\"22\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#axj26)\"/>\n    <text x=\"242\" y=\"26\" class=\"xj26\">X_H</text>\n    <text x=\"162\" y=\"72\" class=\"sj26\" style=\"fill:#0d9488;\">X_H ∥ X₂ forever</text>\n    <text x=\"172\" y=\"86\" class=\"vj26\">⇒ θ₂₋H = 0°!</text>\n  </g>\n\n  <!-- Right-Side Comparison Card (vertically balanced inside 390px height) -->\n  <rect x=\"446\" y=\"74\" width=\"280\" height=\"284\" class=\"cardj26\"/>\n  <text x=\"460\" y=\"98\" class=\"tj26\" style=\"fill:#2563eb;\">🔄 What Changed vs. L05 Slide 15?</text>\n\n  <rect x=\"458\" y=\"110\" width=\"256\" height=\"66\" rx=\"8\" fill=\"rgba(100,116,139,.09)\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1.2\"/>\n  <text x=\"468\" y=\"128\" class=\"sj26\" style=\"font-weight:700;\">L05 Slide 15 (Original — Last Joint Rotary):</text>\n  <text x=\"468\" y=\"147\" class=\"tj26\" style=\"font-size:11.5px;\">Row 2→H: θ = θ₃ (var)  |  d = L₂+L₃ (const)</text>\n  <text x=\"468\" y=\"165\" class=\"sj26\">Variables: θ₁, θ₂, θ₃ (3R)</text>\n\n  <rect x=\"458\" y=\"186\" width=\"256\" height=\"80\" rx=\"8\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"1.5\"/>\n  <text x=\"468\" y=\"205\" class=\"vj26\">★ THIS EXAM Q(2) (Last Joint Prismatic!):</text>\n  <text x=\"468\" y=\"225\" class=\"tj26\" style=\"font-size:11.5px;\">Row 0→1:  θ₁   |   0      | L₁ |   0°</text>\n  <text x=\"468\" y=\"241\" class=\"tj26\" style=\"font-size:11.5px;\">Row 1→2: 90°+θ₂ |   0      |  0 | +90°</text>\n  <text x=\"468\" y=\"257\" class=\"rj26\" style=\"font-size:11.5px;\">Row 2→H:  0°   | L₂+L₃(v) |  0 |   0°</text>\n\n  <rect x=\"458\" y=\"276\" width=\"256\" height=\"68\" rx=\"8\" fill=\"rgba(13,148,136,.09)\" stroke=\"rgba(13,148,136,.35)\" stroke-width=\"1.2\"/>\n  <text x=\"468\" y=\"295\" class=\"xj26\" style=\"font-size:11px;\">✓ Alternate Valid Drawing (X₂ 90° CW):</text>\n  <text x=\"468\" y=\"313\" class=\"sj26\">Row 1→2 becomes: θ₂ − 90° | 0 | 0 | −90°</text>\n  <text x=\"468\" y=\"330\" class=\"sj26\">Both give identical ⁰T_H &amp; hand position!</text>\n</svg></div><strong>2-b) Exact Verified D-H Parameters Table (5 Marks):</strong><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th><th>Why (Key Check)</th></tr></thead><tbody><tr><td>0 → 1</td><td><strong>θ<sub>1</sub></strong> (var)</td><td>0</td><td>L<sub>1</sub></td><td>0°</td><td><code>Z<sub>0</sub> ∥ Z<sub>1</sub></code>; <code>X<sub>1</sub></code> intersects <code>X<sub>0</sub></code> along <code>L<sub>1</sub></code>.</td></tr><tr><td>1 → 2</td><td><strong>90° + θ<sub>2</sub></strong> (var)</td><td>0</td><td><strong>0</strong></td><td><strong>+90°</strong></td><td><code>Z<sub>1</sub> ∩ Z<sub>2</sub></code> at Joint 1 (<code>a=0</code>); <code>X<sub>2</sub></code> is 90° CCW from Link 2; RHR <code>Z<sub>1</sub>→Z<sub>2</sub></code> about <code>X<sub>2</sub></code> = <code>+90°</code>.</td></tr><tr><td>2 → H</td><td><strong>0°</strong> (const!)</td><td><strong>L<sub>2</sub> + L<sub>3</sub></strong> (var!)</td><td>0</td><td>0°</td><td><strong>Prismatic Joint 2!</strong> <code>X<sub>H</sub> ∥ X<sub>2</sub></code> forever ⇒ <code>θ = 0°</code> (NOT <code>θ<sub>3</sub></code>!), total distance along <code>Z<sub>2</sub></code> = <code>L<sub>2</sub> + L<sub>3</sub></code> (variable!).</td></tr></tbody></table></div><strong>Completeness Self-Check:</strong> 3 variables (<code>θ<sub>1</sub>, θ<sub>2</sub>, L<sub>3</sub></code>) = 3 DOF (<code>RRP</code>) ✔; multiplying <code>A<sub>1</sub>A<sub>2</sub>A<sub>3</sub></code> yields exact <code>p<sub>H</sub> = [L<sub>1</sub>C<sub>1</sub> + (L<sub>2</sub>+L<sub>3</sub>)C<sub>12</sub>, L<sub>1</sub>S<sub>1</sub> + (L<sub>2</sub>+L<sub>3</sub>)S<sub>12</sub>, 0]<sup>T</sup></code> ✔.<br><em>Alternate valid drawing:</em> If you point <code>X<sub>2</sub></code> 90° CW (down-right from Link 2), Row <code>1→2</code> becomes <code>(θ<sub>2</sub> − 90°, 0, 0, −90°)</code> and gives the exact same kinematics!",
      "answerAr": "<strong>الفرق الوحيد عن مثال المحاضرة (سلايد 15):</strong> الصف الأول (<code>θ<sub>1</sub>, 0, L<sub>1</sub>, 0°</code>) والصف التاني (<code>90°+θ<sub>2</sub>, 0, 0, +90°</code>) زي ما هما تماماً لأن <code>Z<sub>1</sub></code> و<code>Z<sub>2</sub></code> متقاطعين عند المفصل 1.<br>أما في الصف التالت (<code>2→H</code>): عشان آخر مفصل بقى <strong>خطي Prismatic (<code>L<sub>3</sub></code> متغير)</strong> بدل دوراني (<code>θ<sub>3</sub></code>)، إذن <code>X<sub>H</sub> ∥ X<sub>2</sub></code> دائماً ← بتبقى <strong><code>θ = 0°</code> ثابتة</strong> و <strong><code>d = L<sub>2</sub> + L<sub>3</sub></code> متغيرة</strong>! (ولو رسمت <code>X<sub>2</sub></code> لتحت/يمين 90° مع عقارب الساعة بيبقى الصف التاني <code>θ<sub>2</sub>−90°</code> و<code>α = −90°</code> وصحيح 100% برضو).",
      "level": "trap",
      "note": {
        "en": "<strong>Board Notation Equivalence (<code>L<sub>2</sub>, L<sub>3</sub></code> vs. Slide 14 <code>d<sub>4</sub>, d<sub>3</sub>−d<sub>4</sub></code>):</strong> In Dr. Tarek's Slide 14 board solution (Task 1: Joint 2 ⇒ Prismatic), the fixed link was called <code>d<sub>4</sub></code> (= <code>L<sub>2</sub></code>) and the variable telescopic part was <code>d<sub>3</sub> − d<sub>4</sub></code> (= <code>L<sub>3</sub></code>). Putting <code>X<sub>2</sub></code> at <code>Z<sub>1</sub> ∩ Z<sub>2</sub></code> (Joint 1, official Slide 15 Standard D-H) puts <code>d = 0</code> in Row <code>1→2</code> and <code>d = L<sub>2</sub> + L<sub>3</sub></code> (var) in Row <code>2→H</code> — 100% mathematically exact! If you draw <code>X<sub>2</sub></code> at Joint 2 matching the board sketch, Row <code>1→2</code> shows <code>d = L<sub>2</sub></code> (const) and Row <code>2→H</code> shows <code>d = L<sub>3</sub></code> (var), with <code>θ = 0°</code> in BOTH cases because <code>X<sub>2</sub> ∥ X<sub>H</sub></code> in ALL poses!",
        "ar": "<strong>الربط بين رموز الامتحان (<code>L<sub>2</sub>, L<sub>3</sub></code>) ورموز السبورة (<code>d<sub>4</sub>, d<sub>3</sub>−d<sub>4</sub></code>):</strong> هنا <code>L<sub>2</sub></code> الثابتة هي نفسها <code>d<sub>4</sub></code>، و<code>L<sub>3</sub></code> المتغيرة هي نفسها <code>d<sub>3</sub>−d<sub>4</sub></code>! في Standard D-H القياسي (سلايد 15 بوضع <code>X<sub>2</sub></code> عند تقاطع <code>Z<sub>1</sub>∩Z<sub>2</sub></code>) يكون صف <code>1→2</code> فيه <code>d=0</code> وصف <code>2→H</code> فيه <code>d = L<sub>2</sub>+L<sub>3</sub></code> متغير؛ أما على أسلوب السبورة بنقل <code>X<sub>2</sub></code> عند المفصل 2 فصف <code>1→2</code> فيه <code>d = L<sub>2</sub></code> ثابت وصف <code>2→H</code> فيه <code>d = L<sub>3</sub></code> متغير — وفي الحالتين <strong><code>θ = 0°</code></strong> لأن <code>X<sub>2</sub> ∥ X<sub>H</sub></code> في جميع الأوضاع!"
      }
    },
    {
      "id": "fin26-ace351-q1",
      "source": "Final 9/6/2026 · Q1 (ACE 351)",
      "examGroup": "Final 9/6/2026 (ACE 351)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "marks": "10 Marks (6+2+2)",
      "shortLabel": "6-Step Mixed Pre/Post Transformations on P=(1,2,3)^T & Frame F",
      "question": "<strong>Final 9th June 2026 · Question (1) [10 Marks] (ACE 351):</strong><br>A point <code>P = (1, 2, 3)<sup>T</sup></code> is attached to a frame <code>F</code>. The frame is subjected to the following transformations:<br>1) Rotation of <code>90°</code> about the <strong>O-axis</strong>,<br>2) followed by a translation along <strong>(n, o, a)</strong> of <code>(2, 3, 2)</code> units,<br>3) followed by a rotation of <code>90°</code> about the <strong>X-axis</strong>,<br>4) followed by a translation along <strong>(x, y, z)</strong> of <code>(3, 2, 3)</code> units,<br>5) followed by a rotation of <code>90°</code> about the <strong>A-axis</strong>,<br>6) and finally followed by a translation along <strong>(n, o, a)</strong> of <code>(4, 5, 6)</code> units.<br><strong>1-a)</strong> Write the transformation matrix for each one of these transformations. (6 Marks)<br><strong>1-b)</strong> Write the equation of the final position of point P. (2 Marks)<br><strong>1-c)</strong> Write the equation of the final position of Frame F. (2 Marks)",
      "questionAr": "امتحان فاينل 9/6/2026 (ACE 351 · السؤال الأول — 10 درجات): النقطة P=(1,2,3) مثبتة على الإطار F وتعرضت لـ 6 تحويلات مختلطة (ثابتة ومتحركة). المطلوب: (أ) كتابة مصفوفة كل تحويل (6 درجات)، (ب) معادلة الموضع النهائي للنقطة P (درجتان)، (ج) معادلة الموضع النهائي للإطار F (درجتان) — بدون ضرب مصفوفات!",
      "answer": "<strong>1-a) The 6 Individual 4×4 Matrices (with cos 90° = 0, sin 90° = 1):</strong><br>\n• <strong>T<sub>1</sub> = Rot(o, 90°) [POST · moving]:</strong> <table class=\"mat\"><tbody><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>−1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;\n• <strong>T<sub>2</sub> = Trans<sub>(n,o,a)</sub>(2, 3, 2) [POST · moving]:</strong> <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>2</td></tr><tr><td>0</td><td>1</td><td>0</td><td>3</td></tr><tr><td>0</td><td>0</td><td>1</td><td>2</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br>\n• <strong>T<sub>3</sub> = Rot(X, 90°) [PRE · fixed]:</strong> <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;\n• <strong>T<sub>4</sub> = Trans<sub>(x,y,z)</sub>(3, 2, 3) [PRE · fixed]:</strong> <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>3</td></tr><tr><td>0</td><td>1</td><td>0</td><td>2</td></tr><tr><td>0</td><td>0</td><td>1</td><td>3</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br>\n• <strong>T<sub>5</sub> = Rot(a, 90°) [POST · moving]:</strong> <table class=\"mat\"><tbody><tr><td>0</td><td>−1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;\n• <strong>T<sub>6</sub> = Trans<sub>(n,o,a)</sub>(4, 5, 6) [POST · moving]:</strong> <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>4</td></tr><tr><td>0</td><td>1</td><td>0</td><td>5</td></tr><tr><td>0</td><td>0</td><td>1</td><td>6</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br>\n<strong>Classification:</strong> Fixed (x,y,z → <strong>LEFT</strong>, reverse order) = <code>T<sub>4</sub> · T<sub>3</sub></code>. Moving (n,o,a → <strong>RIGHT</strong>, forward order) = <code>T<sub>1</sub> · T<sub>2</sub> · T<sub>5</sub> · T<sub>6</sub></code>.<br>\n<strong>1-b) Final Position of Point P:</strong> <code><strong>p<sub>new</sub> = T<sub>4</sub> · T<sub>3</sub> · T<sub>1</sub> · T<sub>2</sub> · T<sub>5</sub> · T<sub>6</sub> · p<sub>old</sub></strong></code> (or <code>F<sub>new</sub> · p</code> when <code>F ≠ I</code>; for <code>F = I</code>, step-by-step gives <code>(1,2,3) →<sup>T6</sup> (5,7,9) →<sup>T5</sup> (−7,5,9) →<sup>T2</sup> (−5,8,11) →<sup>T1</sup> (11,8,5) →<sup>T3</sup> (11,−5,8) →<sup>T4</sup> (14,−3,11)<sup>T</sup></code>).<br>\n<strong>1-c) Final Position of Frame F:</strong> <code><strong>F<sub>new</sub> = T<sub>4</sub> · T<sub>3</sub> · F<sub>old</sub> · T<sub>1</sub> · T<sub>2</sub> · T<sub>5</sub> · T<sub>6</sub></strong></code>.",
      "answerAr": "<strong>التصنيف (بدون أي ضرب مصفوفات مطلوب!):</strong><br>• التحويلات الثابتة <code>(x,y,z)</code> تروح <strong>شمال بترتيب عكسي</strong>: <code>T<sub>4</sub> · T<sub>3</sub></code>.<br>• التحويلات المتحركة <code>(n,o,a)</code> تروح <strong>يمين بنفس ترتيبها</strong>: <code>T<sub>1</sub> · T<sub>2</sub> · T<sub>5</sub> · T<sub>6</sub></code>.<br>• إذن <code>F<sub>new</sub> = T<sub>4</sub> · T<sub>3</sub> · F · T<sub>1</sub> · T<sub>2</sub> · T<sub>5</sub> · T<sub>6</sub></code>، و <code>p<sub>new</sub> = T<sub>4</sub> · T<sub>3</sub> · T<sub>1</sub> · T<sub>2</sub> · T<sub>5</sub> · T<sub>6</sub> · p</code>!",
      "level": "hard"
    },
    {
      "id": "fin26-ace351-q4",
      "source": "Final 9/6/2026 · Q4 (ACE 351 · Page 2)",
      "examGroup": "Final 9/6/2026 (ACE 351)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "marks": "10 Marks (6+4)",
      "freq": "Exact 2-Branch Spherical IK + Camera Loop!",
      "shortLabel": "Spherical IK for (−1, −2, 3) [Both Branches!] + Camera on 3rd Link (^E T_obj)",
      "question": "<strong>Final 9th June 2026 · Question (4) [10 Marks] (ACE 351 · Page 2):</strong><br><strong>4-a) [6 Marks]:</strong> Given the Spherical robot transformation matrix T<sub>Sph</sub>(r, β, γ) = <table class=\"mat\"><tbody><tr><td>CβCγ</td><td>−Sγ</td><td>SβCγ</td><td>rSβCγ</td></tr><tr><td>CβSγ</td><td>Cγ</td><td>SβSγ</td><td>rSβSγ</td></tr><tr><td>−Sβ</td><td>0</td><td>Cβ</td><td>rCβ</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>, it is desired to move the hand of that robot to the location <strong>(−1, −2, 3)</strong>. Calculate the parameters of that robot (r, β, γ).<br><strong>4-b) [4 Marks]:</strong> A camera is attached to the <strong>3rd link</strong> of a robot; it observes an object and determines its frame with respect to the camera's frame. If <code><sup>3</sup>T<sub>cam</sub></code>, <code><sup>3</sup>T<sub>H</sub></code>, <code><sup>cam</sup>T<sub>obj</sub></code>, and <code><sup>H</sup>T<sub>E</sub></code> are known, derive the equation that determines the necessary motion for the end-effector to get to the object (<code><sup>E</sup>T<sub>obj</sub></code>).",
      "questionAr": "امتحان فاينل 9/6/2026 (صفحة 2 · السؤال الرابع — 10 درجات): (4-أ) لروبوت كروي مطلوب تحريك اليد للموقع (−1, −2, 3) — احسب معاملات الروبوت (r, β, γ) للفرعين. (4-ب) كاميرا مثبتة على الوصلة الثالثة — اشتق معادلة <sup>E</sup>T<sub>obj</sub> للوصول للجسم.",
      "answer": "<strong>4-a) Verified 2-Branch Spherical IK for (−1, −2, 3):</strong><br>\nEquations: (1) <code>r Sβ Cγ = −1</code>, (2) <code>r Sβ Sγ = −2</code>, (3) <code>r Cβ = 3</code>.<br>\n• <strong>Step 1 (Radius <code>r &gt; 0</code> always!):</strong> <code>r = √((−1)² + (−2)² + 3²) = √14 ≈ <strong>3.7417</strong></code>.<br>\n• <strong>Step 2 (Sign of <code>Cβ</code>):</strong> Since <code>r Cβ = +3</code> &amp; <code>r &gt; 0</code> ⇒ <strong><code>Cβ &gt; 0</code></strong> (β is in Q I or Q IV!).<br>\n• <strong>Step 3 (Two solutions for <code>γ</code>):</strong> Divide (2)÷(1): <code>tan γ = (−2)/(−1) = +2</code> ⇒ <strong><code>γ = 63.43°</code> (Q I)</strong> OR <strong><code>γ = 243.43°</code> (Q III)</strong>.<br>\n• <strong>Branch 1 (<code>γ = 63.43°</code> ⇒ Cγ = +0.4472, Sγ = +0.8944):</strong><br>\n&nbsp;&nbsp;– <code>r Sβ = −1 / 0.4472 = −2.2361</code> ⇒ <code>tan β = (r Sβ)/(r Cβ) = −2.2361 / 3</code> (Cβ &gt; 0, Sβ &lt; 0 ⇒ Q IV) ⇒ <strong><code>β = −36.70°</code></strong>.<br>\n&nbsp;&nbsp;– <strong>Solution 1:</strong> <code>r = 3.74, γ = 63.43°, β = −36.70°</code> ✔<br>\n• <strong>Branch 2 (<code>γ = 243.43°</code> ⇒ Cγ = −0.4472, Sγ = −0.8944):</strong><br>\n&nbsp;&nbsp;– <code>r Sβ = −1 / (−0.4472) = +2.2361</code> ⇒ <code>tan β = +2.2361 / 3</code> (Cβ &gt; 0, Sβ &gt; 0 ⇒ Q I) ⇒ <strong><code>β = +36.70°</code></strong>.<br>\n&nbsp;&nbsp;– <strong>Solution 2:</strong> <code>r = 3.74, γ = 243.43°, β = +36.70°</code> ✔<br><br>\n<strong>4-b) Step-by-Step Camera Loop Derivation (3rd Link):</strong><br>\n1) Closed loop from Robot base R: <code><sup>R</sup>T<sub>3</sub> · <sup>3</sup>T<sub>H</sub> · <sup>H</sup>T<sub>E</sub> · <sup>E</sup>T<sub>obj</sub> = <sup>R</sup>T<sub>3</sub> · <sup>3</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub></code><br>\n2) Pre-multiply both sides by <code>(<sup>R</sup>T<sub>3</sub>)<sup>−1</sup></code>: <code><sup>3</sup>T<sub>H</sub> · <sup>H</sup>T<sub>E</sub> · <sup>E</sup>T<sub>obj</sub> = <sup>3</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub></code><br>\n3) Pre-multiply by <code>(<sup>3</sup>T<sub>H</sub>)<sup>−1</sup></code>, then by <code>(<sup>H</sup>T<sub>E</sub>)<sup>−1</sup></code>:<br>\n⇒ <strong><code><sup>E</sup>T<sub>obj</sub> = (<sup>H</sup>T<sub>E</sub>)<sup>−1</sup> · (<sup>3</sup>T<sub>H</sub>)<sup>−1</sup> · <sup>3</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub></code></strong>.",
      "answerAr": "<strong>(4-أ)</strong> أولاً <code>r = √(1+4+9) = √14 = 3.74</code> (دائماً موجبة)، ومن <code>rCβ = 3</code> نعرف إن <code>Cβ</code> موجبة (الربع الأول أو الرابع). ومن قسمة المعادلتين <code>tan γ = −2/−1 = +2</code> يطلع فرعين:<br>• <strong>الفرع 1:</strong> <code>γ = 63.43°</code> ← <code>rSβ = −2.236</code> ← <strong><code>β = −36.70°</code></strong>.<br>• <strong>الفرع 2:</strong> <code>γ = 243.43°</code> ← <code>rSβ = +2.236</code> ← <strong><code>β = +36.70°</code></strong>.<br><strong>(4-ب)</strong> نكتب المسارين من <code>R</code> ونضرب الطرفين من الشمال في <code>(<sup>R</sup>T<sub>3</sub>)⁻¹</code> ثم <code>(<sup>3</sup>T<sub>H</sub>)⁻¹</code> ثم <code>(<sup>H</sup>T<sub>E</sub>)⁻¹</code> فنحصل على <strong><code><sup>E</sup>T<sub>obj</sub> = (<sup>H</sup>T<sub>E</sub>)⁻¹ · (<sup>3</sup>T<sub>H</sub>)⁻¹ · <sup>3</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub></code></strong>.",
      "level": "hard"
    },
    {
      "id": "fin26-ace351-q5",
      "source": "Final 9/6/2026 · Q5 (a,b) (ACE 351 · Page 2)",
      "examGroup": "Final 9/6/2026 (ACE 351)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Theory / Short Answer",
      "marks": "5 Marks (2+3 · 5-c excluded)",
      "freq": "Repeated in Every Exam!",
      "shortLabel": "JIRA 6 Robot Classes + 2 Robot Programming Modes (5-c Trajectory Excluded)",
      "question": "<strong>Final 9th June 2026 · Question (5) [5 Marks on-syllabus — 5-c Trajectory via-points excluded]:</strong><br><strong>5-a) [2 Marks]:</strong> State the classifications of Robots according to the <strong>Japanese Industrial Robot Association (JIRA)</strong>.<br><strong>5-b) [3 Marks]:</strong> Explain briefly <strong>two</strong> of the programming modes of the robot.",
      "questionAr": "امتحان فاينل 9/6/2026 (صفحة 2 · السؤال الخامس أ و ب — تم استبعاد 5-c Trajectory): (5-أ) اذكر تصنيفات الروبوت طبقاً للجمعية اليابانية JIRA (درجتان). (5-ب) اشرح باختصار اثنين من أوضاع برمجة الروبوت (3 درجات).",
      "answer": "<strong>5-a) JIRA 6 Robot Classifications (Japanese Industrial Robot Association):</strong><br>\n• <strong>Class 1:</strong> Manual Handling Device (Manual Robot — actuated by an operator).<br>\n• <strong>Class 2:</strong> Fixed Sequence Robot (preset, hard-to-change sequence).<br>\n• <strong>Class 3:</strong> Variable Sequence Robot (sequence can be modified easily).<br>\n• <strong>Class 4:</strong> Playback Robot (records human-guided motions and replays them).<br>\n• <strong>Class 5:</strong> Numerical Control (NC) Robot (executes movement instructions from numerical code).<br>\n• <strong>Class 6:</strong> Intelligent Robot (senses its environment and adapts decisions accordingly).<br><br>\n<strong>5-b) Any TWO Robot Programming Modes:</strong><br>\n1. <strong>Physical Setup Mode:</strong> An operator manually sets up limit switches and mechanical stops that control the robot's motion.<br>\n2. <strong>Software Mode:</strong> Program is written offline or online; most sophisticated mode, supporting sensory information, conditional statements (<code>if...then</code>), and branching (requires knowledge of the robot's operating system).<br>\n<em>(Other valid choices: <strong>Lead-Through / Teach Mode</strong> using a teach pendant for Point-to-Point replay, or <strong>Continuous Walk-Through Mode</strong> manually guiding the arm to record the exact continuous trajectory.)</em>",
      "answerAr": "<strong>(5-أ) تصنيف JIRA (6 فئات بالترتيب):</strong> 1) يدوي Manual · 2) تسلسل ثابت Fixed Sequence · 3) تسلسل متغير Variable Sequence · 4) إعادة تشغيل Playback · 5) تحكم رقمي Numerical Control · 6) ذكي Intelligent.<br><strong>(5-ب) أي وضعين للبرمجة مع شرح مختصر:</strong> مثل <strong>Physical Setup</strong> (ضبط مفاتيح حدية يدوياً) و<strong>Software Mode</strong> (برمجة أوفلاين/أونلاين تدعم الحساسات والشروط <code>if...then</code> والتفرع وتتطلب معرفة نظام تشغيل الروبوت).",
      "level": "easy"
    },
    {
      "id": "fin17-q2",
      "source": "Final 4/6/2017 · Part 1 · Q2 (ACE 322 · Dr. Tarek)",
      "examGroup": "Final 4/6/2017 (ACE 322)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "marks": "13 Marks",
      "freq": "Book Pr. 2.20 — Zero-Pose Classic!",
      "shortLabel": "3-DOF Planar RPR Spraying Robot (Pr. 2.20) — Dr. Tarek 3-Row Solution (0–1, 1–2, 2–H) + Zero-Pose",
      "question": "<strong>Final 4/6/2017 · Part 1 (Dr. Tarek Y. Khedr) · Question No. (2) [13 Marks] (= Textbook Pr. 2.20):</strong><br>For the 3-DOF planar RPR spraying robot shown (horizontal base distance <code>l<sub>1</sub></code> from Universe <code>(x<sub>U</sub>, y<sub>U</sub>, z<sub>U</sub>)</code>, rotary base <code>θ<sub>0</sub></code>, telescopic prismatic arm <code>l<sub>2</sub></code>, rotary wrist <code>θ<sub>2</sub></code>, spray nozzle of length <code>l<sub>3</sub></code> with given <code>z<sub>H</sub></code> upward along nozzle and <code>x<sub>H</sub></code> perpendicular left):<br><strong>A)</strong> Draw the suitable coordinate frames for each joint using D-H representation.<br><strong>B)</strong> Fill out the D-H parameters table for that robot.",
      "questionAr": "امتحان فاينل 4/6/2017 (ACE 322 · جزء د. طارق خضر · السؤال الثاني — 13 درجة = مسألة الكتاب Pr. 2.20): روبوت رش مستوي RPR بأبعاد l1 (قاعدة) و l2 (مفصل خطي متغير) و l3 (فوهة رش) — (أ) ارسم محاور D-H لكل مفصل (يفضّل رسم وضع الصفر المفرود!)، (ب) املأ جدول معاملات D-H.",
      "answer": "<strong>💡 Zero-Pose Trick + Dr. Tarek's 3-Row Method (<code>0–1, 1–2, 2–H</code> — NO dummy Frame 3!):</strong> Redraw the bent robot <strong>stretched flat horizontally (<code>θ<sub>0</sub> = 0°, θ<sub>2</sub> = 0°</code>)</strong>. Base offset: <code><sup>U</sup>T<sub>0</sub> = Trans(l<sub>1</sub>, 0, 0)</code>.<br>• <strong>Frames (Dr. Tarek's standard rule — <code>Z<sub>H</sub> ∥ Z<sub>2</sub></code>):</strong> <code>Z<sub>0</sub></code> out of page (<code>∥ Z<sub>U</sub></code>), <code>X<sub>0</sub> ∥ X<sub>U</sub></code>; <code>Z<sub>1</sub></code> outward along telescoping arm <code>l<sub>2</sub></code>, <code>X<sub>1</sub> = Z<sub>0</sub> × Z<sub>1</sub></code> (UP in zero pose ⇒ <code>θ<sub>0</sub>+90°</code>, <code>α=+90°</code>); <code>Z<sub>2</sub></code> out of page at Joint 2, <code>X<sub>2</sub> ∥ X<sub>1</sub></code> forever (<code>d = l<sub>2</sub></code>, <code>α = −90°</code>); <code>Z<sub>H</sub> ∥ Z<sub>2</sub></code> out of page and <code>X<sub>H</sub></code> outward along nozzle <code>l<sub>3</sub></code> (rotate <code>X<sub>2</sub></code> by <code>θ<sub>2</sub> − 90°</code> to align with <code>X<sub>H</sub></code>, then <code>a = l<sub>3</sub></code>, <code>α = 0°</code>)!<div class=\"diagram-box\" style=\"margin:10px 0;\"><svg viewBox=\"0 0 740 420\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Final 4-6-2017 Q2 and Textbook Pr. 2.20 3-DOF Planar RPR Spraying Robot with Zero-Pose Redraw\">\n  <defs>\n    <marker id=\"az220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"ax220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"av220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"au220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .t220{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s220{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .z220{font:700 12px Inter,sans-serif;fill:#2563eb}\n    .x220{font:700 12px Inter,sans-serif;fill:#0d9488}\n    .v220{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .r220{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .arm220{fill:rgba(59,130,246,.12);stroke:#334155;stroke-width:1.8}\n    .prm220{fill:rgba(217,119,6,.18);stroke:#b45309;stroke-width:1.6}\n    .box220{fill:rgba(100,116,139,.06);stroke:rgba(100,116,139,.26);stroke-width:1.3;rx:10}\n  </style>\n\n  <!-- Main Header -->\n  <text x=\"16\" y=\"21\" class=\"t220\" style=\"font-size:13.5px;\">Final 4/6/2017 · Q(2) [13 Marks] (= Pr. 2.20): 3-DOF Planar RPR Spraying Robot</text>\n  <text x=\"16\" y=\"36\" class=\"s220\">Dr. Tarek's 3-Row Method (0–1, 1–2, 2–H — NO Dummy Frame 3!) + Zero-Pose Redraw Trick</text>\n\n  <!-- TOP PANEL: Original Exam Bent Drawing -->\n  <rect x=\"14\" y=\"46\" width=\"712\" height=\"164\" class=\"box220\"/>\n  <text x=\"26\" y=\"64\" class=\"s220\" style=\"font-weight:700;\">1) Original Exam Figure (Bent Pose — l₁ base offset, l₂ prismatic var, l₃ nozzle const):</text>\n\n  <g stroke=\"#64748b\" stroke-width=\"1.5\">\n    <line x1=\"66\" y1=\"164\" x2=\"110\" y2=\"164\" marker-end=\"url(#au220)\"/>\n    <line x1=\"66\" y1=\"164\" x2=\"66\" y2=\"124\" marker-end=\"url(#au220)\"/>\n    <line x1=\"66\" y1=\"164\" x2=\"44\" y2=\"182\" marker-end=\"url(#au220)\"/>\n  </g>\n  <text x=\"114\" y=\"168\" class=\"s220\">X_U</text>\n  <text x=\"58\" y=\"118\" class=\"s220\">Y_U</text>\n  <text x=\"28\" y=\"192\" class=\"s220\">Z_U</text>\n\n  <line x1=\"148\" y1=\"130\" x2=\"148\" y2=\"188\" stroke=\"#475569\" stroke-width=\"2.2\"/>\n  <path d=\"M148,148 L210,148 A13,13 0 0,1 210,174 L148,174 Z\" class=\"arm220\"/>\n  <circle cx=\"210\" cy=\"161\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"66\" y1=\"196\" x2=\"210\" y2=\"196\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\" marker-start=\"url(#au220)\" marker-end=\"url(#au220)\"/>\n  <text x=\"138\" y=\"192\" text-anchor=\"middle\" class=\"s220\" style=\"font-weight:700;\">l₁ (∈ ᵁT₀)</text>\n\n  <g transform=\"translate(210,161) rotate(-23)\">\n    <rect x=\"10\" y=\"-10\" width=\"74\" height=\"20\" rx=\"3\" class=\"arm220\"/>\n    <rect x=\"84\" y=\"-5.5\" width=\"74\" height=\"11\" rx=\"2\" class=\"prm220\"/>\n    <line x1=\"64\" y1=\"0\" x2=\"106\" y2=\"0\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <line x1=\"4\" y1=\"22\" x2=\"154\" y2=\"22\" stroke=\"#d97706\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <text x=\"80\" y=\"36\" text-anchor=\"middle\" class=\"v220\" style=\"font-size:11px;\">l₂ (P var)</text>\n  </g>\n  <path d=\"M234,138 A24,24 0 0,1 234,180\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n  <text x=\"242\" y=\"136\" class=\"v220\" style=\"font-size:11px;\">θ₀</text>\n\n  <rect x=\"351\" y=\"76\" width=\"8\" height=\"24\" rx=\"2\" class=\"arm220\"/>\n  <circle cx=\"355\" cy=\"100\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <path d=\"M339,93 A18,10 0 0,1 371,93\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n  <text x=\"376\" y=\"106\" class=\"v220\" style=\"font-size:11px;\">θ₂</text>\n  <text x=\"376\" y=\"88\" class=\"s220\" style=\"font-weight:700;\">l₃ (const)</text>\n  <line x1=\"355\" y1=\"76\" x2=\"314\" y2=\"76\" stroke=\"#0d9488\" stroke-width=\"2.1\" marker-end=\"url(#ax220)\"/>\n  <text x=\"284\" y=\"80\" class=\"x220\" style=\"font-size:11.5px;\">X_H</text>\n  <line x1=\"355\" y1=\"76\" x2=\"355\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"2.1\" marker-end=\"url(#az220)\"/>\n  <text x=\"364\" y=\"64\" class=\"z220\" style=\"font-size:11.5px;\">Z_H</text>\n\n  <rect x=\"444\" y=\"74\" width=\"268\" height=\"122\" rx=\"8\" fill=\"rgba(217,119,6,.10)\" stroke=\"rgba(217,119,6,.42)\" stroke-width=\"1.3\"/>\n  <text x=\"456\" y=\"94\" class=\"v220\">💡 Zero-Pose Trick + Dr. Tarek's Rule:</text>\n  <text x=\"456\" y=\"114\" class=\"t220\" style=\"font-size:11px;\">1) Redraw STRETCHED FLAT (θ₀=0, θ₂=0)!</text>\n  <text x=\"456\" y=\"133\" class=\"x220\" style=\"font-size:11px;\">2) Stop at 2–H (3 DOF = 3 rows, NO Frame 3!)</text>\n  <text x=\"456\" y=\"151\" class=\"s220\">Set Z_H ∥ Z₂ (⊙ out of page) &amp; X_H along l₃</text>\n  <text x=\"456\" y=\"167\" class=\"s220\">⇒ Row 2–H: θ = θ₂−90°, d = 0, a = l₃, α = 0°!</text>\n  <text x=\"456\" y=\"184\" class=\"r220\" style=\"font-size:10px;\">(Niku manual's Frame 3 is only if Z_H forced along l₃)</text>\n\n  <!-- BOTTOM PANEL: ZERO POSE REDRAW (Dr. Tarek's 3-Row 0-1, 1-2, 2-H!) -->\n  <g transform=\"translate(0, 30)\">\n    <rect x=\"14\" y=\"190\" width=\"712\" height=\"190\" class=\"box220\" style=\"fill:rgba(13,148,136,.05);stroke:rgba(13,148,136,.35);\"/>\n    <text x=\"26\" y=\"209\" class=\"x220\" style=\"font-size:12.5px;\">2) ZERO-POSE REDRAW (θ₀ = 0°, θ₂ = 0°) — Dr. Tarek's 3-Row Frames (0, 1, 2, H · NO Frame 3!)</text>\n\n    <rect x=\"34\" y=\"284\" width=\"66\" height=\"20\" rx=\"4\" fill=\"rgba(100,116,139,.14)\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <text x=\"67\" y=\"320\" text-anchor=\"middle\" class=\"s220\">l₁ (ᵁT₀)</text>\n\n    <rect x=\"100\" y=\"283\" width=\"96\" height=\"22\" rx=\"4\" class=\"arm220\"/>\n    <rect x=\"196\" y=\"288\" width=\"94\" height=\"12\" rx=\"2\" class=\"prm220\"/>\n    <line x1=\"108\" y1=\"320\" x2=\"282\" y2=\"320\" stroke=\"#d97706\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <text x=\"195\" y=\"334\" text-anchor=\"middle\" class=\"v220\">l₂ (var → Row 1–2)</text>\n\n    <rect x=\"290\" y=\"289\" width=\"92\" height=\"10\" rx=\"2\" class=\"arm220\"/>\n    <polygon points=\"382,288 396,294 382,300\" fill=\"#334155\"/>\n    <line x1=\"296\" y1=\"320\" x2=\"390\" y2=\"320\" stroke=\"#0d9488\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-start=\"url(#ax220)\" marker-end=\"url(#ax220)\"/>\n    <text x=\"343\" y=\"334\" text-anchor=\"middle\" class=\"x220\" style=\"font-size:11px;\">a = l₃ (Row 2–H)</text>\n\n    <!-- Frame 0 & Frame 1 at Joint 0 -->\n    <line x1=\"100\" y1=\"294\" x2=\"162\" y2=\"294\" stroke=\"#0d9488\" stroke-width=\"2\" marker-end=\"url(#ax220)\"/>\n    <text x=\"158\" y=\"286\" class=\"x220\" style=\"font-size:11px;\">X₀</text>\n    <line x1=\"100\" y1=\"294\" x2=\"246\" y2=\"294\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <text x=\"234\" y=\"284\" class=\"z220\" style=\"font-size:11.5px;\">Z₁ →</text>\n    <line x1=\"100\" y1=\"294\" x2=\"100\" y2=\"228\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <path d=\"M100,282 L112,282 L112,294\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.4\"/>\n    <text x=\"108\" y=\"238\" class=\"x220\">X₁ ↑</text>\n    <text x=\"108\" y=\"253\" class=\"v220\" style=\"font-size:10.5px;\">θ₀+90°, α=+90°</text>\n    <line x1=\"100\" y1=\"294\" x2=\"62\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"100\" cy=\"294\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <circle cx=\"100\" cy=\"294\" r=\"2\" fill=\"#2563eb\"/>\n    <text x=\"42\" y=\"358\" class=\"z220\">⊙ Z₀</text>\n\n    <!-- Frame 2 at Joint 2 -->\n    <line x1=\"290\" y1=\"294\" x2=\"290\" y2=\"228\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <text x=\"298\" y=\"238\" class=\"x220\">X₂ ↑</text>\n    <text x=\"298\" y=\"253\" class=\"s220\" style=\"font-size:10.2px;\">(X₂ ∥ X₁ forever)</text>\n    <line x1=\"290\" y1=\"294\" x2=\"254\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"290\" cy=\"294\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"234\" y=\"358\" class=\"z220\">⊙ Z₂</text>\n\n    <!-- Frame H at Tip (Z_H || Z2 out of page, X_H along l3!) -->\n    <line x1=\"396\" y1=\"294\" x2=\"454\" y2=\"294\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <text x=\"416\" y=\"284\" class=\"x220\">X_H →</text>\n    <line x1=\"396\" y1=\"294\" x2=\"366\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"396\" cy=\"294\" r=\"4.5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"346\" y=\"358\" class=\"z220\">⊙ Z_H (∥ Z₂)</text>\n    <text x=\"396\" y=\"276\" text-anchor=\"middle\" class=\"t220\" style=\"font-size:11px;\">H</text>\n\n    <!-- Right-Side Dr. Tarek 3-Row Table Card -->\n    <rect x=\"466\" y=\"202\" width=\"248\" height=\"168\" rx=\"8\" fill=\"var(--surface,#fff)\" stroke=\"rgba(37,99,235,.38)\" stroke-width=\"1.4\"/>\n    <text x=\"478\" y=\"221\" class=\"t220\" style=\"fill:#2563eb;font-size:11.5px;\">📋 Dr. Tarek 3-Row Table (0–1, 1–2, 2–H)</text>\n    <text x=\"478\" y=\"241\" class=\"s220\" style=\"font-weight:700;\">Link |    θ     |   d    | a  |   α</text>\n    <line x1=\"476\" y1=\"248\" x2=\"704\" y2=\"248\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1\"/>\n    <text x=\"478\" y=\"268\" class=\"t220\" style=\"font-size:11.2px;\">0–1  | θ₀ + 90° |   0    | 0  | +90°</text>\n    <text x=\"478\" y=\"288\" class=\"v220\" style=\"font-size:11.2px;\">1–2  |    0°    | l₂(v)  | 0  | −90°</text>\n    <text x=\"478\" y=\"308\" class=\"x220\" style=\"font-size:11.2px;\">2–H  | θ₂ − 90° |   0    | l₃ |   0°</text>\n    <line x1=\"476\" y1=\"320\" x2=\"704\" y2=\"320\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1\"/>\n    <text x=\"478\" y=\"338\" class=\"t220\" style=\"font-size:10.5px;fill:#0d9488;\">ᵁT_H = Trans(l₁,0,0) · A₁ · A₂ · A₃ ✔</text>\n    <text x=\"478\" y=\"356\" class=\"s220\" style=\"font-size:9.8px;\">(Exact 3D pos! Book manual used 2-3/3-H only for Z_H∥l₃)</text>\n  </g>\n</svg></div><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th><th>Check</th></tr></thead><tbody><tr><td>0 → 1</td><td><strong>θ<sub>0</sub> + 90°</strong> (var)</td><td>0</td><td>0</td><td><strong>+90°</strong></td><td><code>Z<sub>0</sub>∩Z<sub>1</sub></code> at J0; <code>X<sub>1</sub></code> UP (90° CCW from <code>X<sub>0</sub></code>); RHR <code>Z<sub>0</sub>→Z<sub>1</sub></code> about <code>X<sub>1</sub></code> = <code>+90°</code>.</td></tr><tr><td>1 → 2</td><td>0°</td><td><strong>l<sub>2</sub></strong> (var)</td><td>0</td><td><strong>−90°</strong></td><td>Prismatic <code>l<sub>2</sub></code>; <code>X<sub>2</sub> ∥ X<sub>1</sub></code> forever; RHR <code>Z<sub>1</sub>→Z<sub>2</sub></code> about <code>X<sub>2</sub></code> = <code>−90°</code>.</td></tr><tr><td><strong>2 → H</strong></td><td><strong>θ<sub>2</sub> − 90°</strong> (var)</td><td>0</td><td><strong>l<sub>3</sub></strong> (const)</td><td>0°</td><td><code>Z<sub>H</sub> ∥ Z<sub>2</sub></code> (out of page), <code>X<sub>H</sub></code> along nozzle <code>l<sub>3</sub></code> — <strong>stops cleanly at 2–H (3 DOF = 3 rows!)</strong></td></tr></tbody></table></div><strong>Total FK:</strong> <code><sup>U</sup>T<sub>H</sub> = Trans(l<sub>1</sub>, 0, 0) · A<sub>1</sub> · A<sub>2</sub> · A<sub>3</sub></code> (verified mathematically: yields exact 3D hand position <code>[l<sub>1</sub>+l<sub>2</sub>C<sub>0</sub>+l<sub>3</sub>C<sub>02</sub>, l<sub>2</sub>S<sub>0</sub>+l<sub>3</sub>S<sub>02</sub>, 0]<sup>T</sup></code> for all angles!).",
      "answerAr": "<strong>حل د. طارق المباشر من 3 صفوف فقط (<code>0–1, 1–2, 2–H</code> — بدون Frame 3 وهمي!):</strong><br>• ارسم الروبوت مفروداً في <strong>وضع الصفر (<code>θ<sub>0</sub>=0, θ<sub>2</sub>=0</code>)</strong>؛ والمسافة <code>l<sub>1</sub></code> خارج الجدول في <code><sup>U</sup>T<sub>0</sub> = Trans(l<sub>1</sub>, 0, 0)</code>.<br>• صف <code>0→1</code>: <code>θ<sub>0</sub>+90°</code> و<code>α=+90°</code> · صف <code>1→2</code>: <code>0°, l<sub>2</sub> (var), 0, −90°</code>.<br>• صف <code>2→H</code>: نطبق قاعدة الدكتور <code>Z<sub>H</sub> ∥ Z<sub>2</sub></code> (خارج الصفحة) و<code>X<sub>H</sub></code> على طول الفوهة <code>l<sub>3</sub></code> ← تصبح <strong><code>θ<sub>2</sub>−90°, d=0, a=l<sub>3</sub>, α=0°</code></strong> (3 درجات حرية = 3 صفوف، وتنتهي عند <code>2–H</code>!).",
      "level": "trap",
      "note": {
        "en": "<strong>ℹ️ Why does the printed Niku Solutions Manual (p. 35) show 4 rows (<code>2–3</code> &amp; <code>3–H</code>)?</strong> Only because the textbook author forced <code>z<sub>H</sub></code> along the nozzle <code>l<sub>3</sub></code> (perpendicular to <code>z<sub>2</sub></code> &amp; <code>x<sub>H</sub></code>), which mathematically requires adding a dummy Frame <code>3</code> at Joint 2 (<code>2–3: θ<sub>2</sub>, 0, 0, +90°</code> then <code>3–H: 0, l<sub>3</sub>, 0, 0</code>) to avoid moving along <code>Y</code>. In Dr. Tarek's course, you do <strong>NOT</strong> add dummy Frame 3 — stop cleanly at <strong><code>2–H</code></strong> using the 3-row table above!",
        "ar": "<strong>ℹ️ ليه ملف الـ Solutions Manual المطبوع (ص 35) كاتب 4 صفوف (<code>2–3</code> و <code>3–H</code>)؟</strong> لأن مؤلف الكتاب فرض إن <code>z<sub>H</sub></code> يمشي على طول الفوهة <code>l<sub>3</sub></code> فاضطر يعمل Frame وهمي <code>3</code> عند المفصل 2 عشان ميمشيش على <code>Y</code> الممنوع. أما في <strong>حل د. طارق</strong> مفيش Frame <code>3</code> — آخر صف هو <strong><code>2–H</code></strong> بالجدول الـ 3 صفوف أعلاه!"
      }
    },
    {
      "id": "fin17-q1",
      "source": "Final 4/6/2017 · Part 1 · Q1 (ACE 322 · Dr. Tarek)",
      "examGroup": "Final 4/6/2017 (ACE 322)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "marks": "12 Marks",
      "shortLabel": "4-Step Mixed Pre/Post Transformations on P=(2,1,1)^T & Frame F",
      "question": "<strong>Final 4/6/2017 · Part 1 (Dr. Tarek Y. Khedr) · Question No. (1) [12 Marks]:</strong><br>A point <code>P = (2, 1, 1)<sup>T</sup></code> is attached to a frame <code>F</code>. The frame is subjected to:<br>1) Rotation of <code>90°</code> about the <strong>n-axis</strong>,<br>2) followed by a translation along <strong>(x, y, z)</strong> of <code>(1, 2, 3)</code>,<br>3) followed by a translation along <strong>(n, o, a)</strong> of <code>(6, 5, 4)</code>,<br>4) and finally followed by a rotation of <code>90°</code> about the <strong>O-axis</strong>.<br><strong>A)</strong> Write the transformation matrix for each one.<br><strong>B)</strong> Write the equation for the final position of point P.<br><strong>C)</strong> Write the equation for the final position and orientation of Frame F.",
      "questionAr": "امتحان فاينل 4/6/2017 (جزء د. طارق · السؤال الأول — 12 درجة): النقطة P=(2,1,1) على الإطار F وتعرضت لـ 4 تحويلات مختلطة (نفس أرقام فاينل يناير 2026 بدون الخطوة الرابعة — دليل تكرار د. طارق لامتحاناته!). المطلوب: المصفوفات الأربعة + معادلة P النهائية + معادلة F النهائية.",
      "answer": "<strong>A) The 4 Individual 4×4 Matrices:</strong><br>\n• <strong>T<sub>1</sub> = Rot(n, 90°) [POST]:</strong> <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;\n• <strong>T<sub>2</sub> = Trans<sub>(x,y,z)</sub>(1, 2, 3) [PRE]:</strong> <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td><td>2</td></tr><tr><td>0</td><td>0</td><td>1</td><td>3</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br>\n• <strong>T<sub>3</sub> = Trans<sub>(n,o,a)</sub>(6, 5, 4) [POST]:</strong> <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>6</td></tr><tr><td>0</td><td>1</td><td>0</td><td>5</td></tr><tr><td>0</td><td>0</td><td>1</td><td>4</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;\n• <strong>T<sub>4</sub> = Rot(o, 90°) [POST]:</strong> <table class=\"mat\"><tbody><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>−1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table><br>\n<strong>B) Final Position of Point P:</strong> <code><strong>p<sub>new</sub> = T<sub>2</sub> · T<sub>1</sub> · T<sub>3</sub> · T<sub>4</sub> · p<sub>old</sub></strong></code> (for <code>F = I</code>: <code>(2,1,1) →<sup>T4</sup> (1,1,−2) →<sup>T3</sup> (7,6,2) →<sup>T1</sup> (7,−2,6) →<sup>T2</sup> <strong>(8, 0, 9)<sup>T</sup></strong></code>).<br>\n<strong>C) Final Position &amp; Orientation of Frame F:</strong> <code><strong>F<sub>new</sub> = T<sub>2</sub> · F<sub>old</sub> · T<sub>1</sub> · T<sub>3</sub> · T<sub>4</sub></strong></code>.",
      "answerAr": "التحويل الوحيد الثابت هو <code>T<sub>2</sub></code> (يروح شمال)، والمتحركين <code>T<sub>1</sub>, T<sub>3</sub>, T<sub>4</sub></code> يروحوا يمين بنفس ترتيبهم ← <code>F<sub>new</sub> = T<sub>2</sub> · F · T<sub>1</sub> · T<sub>3</sub> · T<sub>4</sub></code> و <code>p<sub>new</sub> = T<sub>2</sub> · T<sub>1</sub> · T<sub>3</sub> · T<sub>4</sub> · p</code>!",
      "level": "medium"
    },
    {
      "id": "mid22-q1",
      "source": "Midterm 2022 · Q1",
      "examGroup": "Midterm 2022 (ACE 322)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "marks": "6 Marks",
      "shortLabel": "Planar RRP Robot D-H Frames & Table",
      "question": "<strong>Planar 3-DOF RRP Robot</strong> (grounded revolute joint 1 with θ₁ and link L₁ → parallel revolute joint 2 with θ₂ and link L₂ → prismatic extension d₃ along link 2 to gripper):<br>A) Draw the suitable coordinate frames for each joint according to D-H representation.<br>B) Fill out the D-H parameters table for that robot.",
      "questionAr": "للروبوت المستوي RRP الموضح (مفصلين دورانيين θ₁ و θ₂ بأطوال L₁ و L₂ ثم مفصل خطي d₃ بطول الوصلة الثانية): (أ) ارسم محاور D-H لكل مفصل، (ب) املأ جدول معاملات D-H.",
      "answer": "<strong>(A) Frame Assignment:</strong> z₀ and z₁ point out of page (⊙) at joints 1 &amp; 2; x₀ horizontal, x₁ along L₁. Because joint 3 is prismatic, z₂ = z₃ lies ALONG link 2 (direction of d₃). Since z₁ and z₂ intersect at joint 2, x₂ = x₃ = z₁ × z₂ points 90° CCW from link 2 (so a₂ = 0 and L₂ combines with d₃ along z₂!).<br><br><strong>(B) D-H Parameters Table:</strong><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td>θ₁ (var)</td><td>0</td><td>L₁</td><td>0°</td></tr><tr><td>1 → 2</td><td>θ₂ + 90° (var)</td><td>0</td><td>0</td><td>+90°</td></tr><tr><td>2 → 3</td><td>0°</td><td>L₂ + d₃ (var)</td><td>0</td><td>0°</td></tr></tbody></table></div><strong>FK Check:</strong> p<sub>x</sub> = L₁C₁ + (L₂+d₃)C₁₂, p<sub>y</sub> = L₁S₁ + (L₂+d₃)S₁₂, p<sub>z</sub> = 0. Exact!",
      "answerAr": "الفكرة المهمة هنا: لأن المفصل الثالث خطي (Prismatic)، لازم محور z₂ يمشي بطول الوصلة التانية نفسها، فيتقاطع مع z₁ عند المفصل التاني! عشان كده a₂ = 0 والزاوية θ بتاخد إزاحة +90° والالتواء α = +90°، وطول L₂ بيتجمع مع d₃ في عمود d بالصف الثالث.",
      "level": "hard"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "hard"
    },
    {
      "id": "fin22-q2",
      "source": "Final 2022 · Q2",
      "examGroup": "Final 2022 (ACE 322)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "marks": "14 Marks",
      "shortLabel": "3-DOF SCARA (RRP) Robot D-H Frames & Table",
      "question": "For the 3-DOF <strong>SCARA (RRP)</strong> robot shown (column height d₁, arm step d₂, arm 1 length d₃ with θ₁, arm 2 length d₄ with θ₂, vertical downward quill d₅):<br>2.a) Draw the suitable coordinate frames for each joint using D-H representation.<br>2.b) Fill out the D-H parameters table.",
      "questionAr": "لروبوت SCARA الموضح (ارتفاع القاعدة d₁، فرق ارتفاع الذراعين d₂، طول الذراع الأول d₃، الثاني d₄، والإزاحة الرأسية لأسفل d₅): ارسم محاور D-H واملأ الجدول.",
      "answer": "<strong>(2.a) Frames:</strong> z₀ and z₁ point vertically UP along joints 1 &amp; 2; x₁ along arm 1 (d₃), x₂ along arm 2 (d₄); z₂ and z₃ point vertically <strong>DOWN</strong> along the downward quill d₅ (creating α₂ = 180°).<br><strong>(2.b) D-H Table:</strong><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td>θ₁ (var)</td><td>d₁</td><td>d₃</td><td>0°</td></tr><tr><td>1 → 2</td><td>θ₂ (var)</td><td>d₂</td><td>d₄</td><td>180°</td></tr><tr><td>2 → 3</td><td>0°</td><td>d₅ (var)</td><td>0</td><td>0°</td></tr></tbody></table></div><strong>FK Check:</strong> p<sub>x</sub> = d₃C₁ + d₄C₁₂, p<sub>y</sub> = d₃S₁ + d₄S₁₂, p<sub>z</sub> = d₁ + d₂ − d₅.",
      "answerAr": "محاور z₀ و z₁ لأعلى، ومحور z₂ لأسفل مع حركة المفصل الخطي d₅ فتكون زاوية الالتواء <code>α₂ = 180°</code>. (ولو اخترت z₂ لأعلى فتكون <code>α₂ = 0°</code> و <code>d = −d₅</code> وكلاهما صحيح تماماً!).",
      "level": "hard"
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
      "level": "medium"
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
      "level": "medium"
    },
    {
      "id": "fin23-q2",
      "source": "Final 2023 · Q2 = Final 2025 · Q2",
      "examGroup": "Final 2023 (ACE 322)",
      "examGroups": [
        "Final 2023 (ACE 322)",
        "Final 2025 (MEC 403 Shebin)"
      ],
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "marks": "14 Marks (2023) / 10 Marks (2025)",
      "freq": "Repeated Verbatim in 2023 & 2025!",
      "shortLabel": "3-DOF RRR Articulated Arm D-H Frames, Comment & Table",
      "question": "For the 3-DOF <strong>RRR Articulated (Elbow)</strong> robot shown (vertical base rotation θ₁, column height L₁, horizontal shoulder θ₂ with link L₂, parallel elbow θ₃ with link L₃ to hand H):<br>a) Choose &amp; draw suitable D-H coordinate frames and comment on your answer.<br>b) Fill out the D-H parameters table.",
      "questionAr": "هذا السؤال تكرر بالنص في فاينل 2023 وفاينل 2025! لذراع الروبوت 3R المفصلي (θ₁, L₁, θ₂, L₂, θ₃, L₃): ارسم محاور D-H وعلّق على إجابتك واملأ الجدول.",
      "answer": "<strong>(a) Frames &amp; Comment:</strong><br>• z₀ points vertically UP along base axis; x₀ parallel to x<sub>u</sub>.<br>• z₁, z₂, z<sub>H</sub> all point perpendicular to the arm plane (out of page ⊙).<br>• z₀ and z₁ intersect at shoulder ⇒ <code>a₁ = 0</code>, <code>d₁ = L₁</code>, twist <code>α₁ = +90°</code> (right-hand rule about x₁).<br>• z₁ ∥ z₂ ∥ z<sub>H</sub> ⇒ <code>α₂ = α₃ = 0°</code>, <code>d₂ = d₃ = 0</code>, with x₂ along L₂ and x<sub>H</sub> along L₃.<br>• <em>Comment:</em> D-H frames are not unique — pointing z₁,z₂,z<sub>H</sub> INTO the page flips α₁ to −90°, yet produces the identical <sup>0</sup>T<sub>H</sub>!<br><br><strong>(b) D-H Table:</strong><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td>θ₁ (var)</td><td>L₁</td><td>0</td><td>+90°</td></tr><tr><td>1 → 2</td><td>θ₂ (var)</td><td>0</td><td>L₂</td><td>0°</td></tr><tr><td>2 → H</td><td>θ₃ (var)</td><td>0</td><td>L₃</td><td>0°</td></tr></tbody></table></div>",
      "answerAr": "لاحظ إن الورقة اليدوية في ملف 2025 نسيت تكتب الـ Comment! لازم تكتب تعليقك: إن محاور z₁ و z₂ و z_H متوازية وعمودية خارج الصفحة (لو دخلتها لجوه α₁ تبقى −90°)، وتقاطع z₀ مع z₁ خلى a₁=0.",
      "level": "hard"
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
      "level": "medium"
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
      "level": "easy"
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
      "level": "medium"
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
      "level": "hard"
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
      "level": "medium"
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
      "level": "trap"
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
      "level": "hard"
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
      "level": "medium"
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
      "level": "hard"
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
      "level": "trap"
    },
    {
      "id": "ch9-q2",
      "source": "Ch. 9 · Example 9.1 & Bridge",
      "examGroup": "Sensors & Labs Bank",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Problem / Calculation",
      "shortLabel": "Strain Gage Uses, R = ρL/A Factors & Temperature / 3-Wire Compensation",
      "question": "(a) What is an electrical resistance <strong>Strain Gage</strong>, what is it used for in robots, and what 3 physical factors change its resistance (<code>R = ρL/A</code>)?<br>(b) What factors cause <strong>false strain readings</strong>, and how do a <strong>Dummy Gage (Adjacent Arm)</strong> and a <strong>3-Wire Connection</strong> overcome them?",
      "questionAr": "(أ) ما هي الـ Strain Gage وفيمَ تُستخدم في الروبوتات؟ وما العوامل الـ 3 التي تغير في مقاومتها (R = ρL/A)؟<br>(ب) ما أسباب القراءات الخاطئة وكيف نعالجها بالـ Dummy Gauge وتوصيلة 3-Wire؟",
      "answer": "<strong>(a) Definition, Uses &amp; Factors (<code>R = ρL/A</code>):</strong><br>• A <strong>Strain Gage</strong> is a thin metallic foil/wire bonded to a mechanical member whose electrical resistance changes when the member stretches or compresses — used to measure <strong>strain, force, torque, and gripper load</strong>.<br>• From <code><strong>R = ρ · L / A</strong></code>: stretching in tension increases length <code>L</code>, shrinks cross-sectional area <code>A</code>, and slightly alters resistivity <code>ρ</code> (piezoresistive effect), increasing <code>R</code>.<br><br><strong>(b) False Reading Causes &amp; Fixes:</strong><br>1) <strong>Temperature Change:</strong> alters resistance directly (<code>ΔR<sub>T</sub></code>) and causes differential thermal expansion (apparent strain). <strong>Fix:</strong> mount an identical unloaded <strong>Dummy Gage (R₂)</strong> on the <strong>same material at the same temperature</strong> and wire it in an <strong>ADJACENT arm</strong> of the Wheatstone Bridge so <code>ΔR₁ − ΔR₂</code> cancels <code>ΔR<sub>T</sub></code>!<br>2) <strong>Long Leadwires:</strong> temperature changes along 2 long connecting wires add false resistance. <strong>Fix:</strong> use a <strong>3-Wire Connection</strong> placing equal leadwires in adjacent arms (<code>R₁</code> and <code>R₂</code>) so their thermal drifts cancel out, while the 3rd wire connects to the high-impedance meter (<code>I ≈ 0</code>).",
      "answerAr": "<strong>(أ)</strong> الـ Strain Gage شريحة معدنية تُلصق على الجسم وتتغير مقاومتها مع الشد/الضغط لقياس القوة والعزم وحمل المقبض، وتتأثر بـ <strong><code>R = ρL/A</code></strong> (الطول L، المساحة A، المقاومة النوعية ρ).<br><strong>(ب)</strong> أسباب القراءات الكاذبة: (1) <strong>الحرارة</strong> ← علاجها <strong>Dummy Gauge</strong> غير محمّل من نفس المادة وفي نفس الحرارة في <strong>الذراع المجاور</strong> بالقنطرة؛ (2) <strong>مقاومة الأسلاك الطويلة</strong> ← علاجها توصيلة <strong>3-Wire</strong> تضع سلكاً في ذراع <code>R₁</code> وآخر مماثلاً في ذراع <code>R₂</code> ليلغي كل منهما الآخر.",
      "level": "hard"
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
      "level": "trap"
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
      "level": "easy"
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
      "level": "easy"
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
      "level": "easy"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "hard"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "hard"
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
      "level": "hard"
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
      "level": "medium"
    },
    {
      "id": "sh-2-29",
      "source": "Sheet Ch. 2 · Pr. 2.29",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7: D-H Representation",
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
      "level": "hard"
    },
    {
      "id": "sh-2-30",
      "source": "Sheet Ch. 2 · Pr. 2.30",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7: D-H Representation",
      "type": "Problem / Calculation",
      "shortLabel": "Inverse Kinematics of 2-DOF Planar 2R Arm (l1=l2=1 ft)",
      "question": "Given 2-DOF planar arm (l₁=l₂=1 ft) with <sup>0</sup>T<sub>H</sub> = <table class=\"mat\"><tbody><tr><td>−0.2924</td><td>−0.9563</td><td>0</td><td>0.6978</td></tr><tr><td>0.9563</td><td>−0.2924</td><td>0</td><td>0.8172</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>, calculate θ₁ and θ₂.",
      "questionAr": "أوجد زاويتي المفصلين θ₁ و θ₂ لذراع مستوي 2R بمعلومية مصفوفة التحويل العددية.",
      "answer": "1. θ₁ + θ₂ = ATAN2(S₁₂, C₁₂) = ATAN2(0.9563, −0.2924) = <strong>107°</strong>.<br>2. θ₁ = ATAN2(p<sub>y</sub> − l₂S₁₂, p<sub>x</sub> − l₂C₁₂) = ATAN2(−0.1391, 0.9902) = <strong>−8°</strong>.<br>3. θ₂ = 107° − (−8°) = <strong>115°</strong>.",
      "answerAr": "أولاً نوجد مجموع الزاويتين θ₁+θ₂ = 107° من عنصري الدوران، ثم نوجد θ₁ = −8° من معادلتي الموقع، فتكون θ₂ = 115°.",
      "level": "medium"
    },
    {
      "id": "sh-2-31",
      "source": "Sheet Ch. 2 · Pr. 2.31",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "4-DOF SCARA Robot (d1..d5) — Dr. Tarek's Exact 4-Row Solution (vs. Missing-Joint Manual Erratum!)",
      "question": "4-DOF SCARA robot (= Textbook Pr. 2.19 / 2nd Ed. Pr. 2.31: base height <code>d<sub>1</sub></code>, stacked links <code>d<sub>3</sub>, d<sub>4</sub></code> with half-thickness <code>d<sub>2</sub></code>, vertical prismatic quill Joint 2 with stroke <code>d<sub>6</sub></code>, rotary wrist Joint 3 with <code>θ<sub>3</sub></code>, total quill length <code>d<sub>5</sub></code>). Assign D-H frames &amp; fill Dr. Tarek's exact 4-row D-H table.",
      "questionAr": "روبوت SCARA رباعي درجات الحرية (Pr. 2.31 = Pr. 2.19 المحلولة على السبورة): أوجد جدول D-H الكامل من 4 صفوف (لكل مفصل صف مستقل كما شرح د. طارق!).",
      "answer": "<strong>Dr. Tarek's Exact 4-Row Smartboard Table (4 DOF = 4 Joints = 4 Rows · <code>d<sub>1</sub></code> in <code><sup>U</sup>T<sub>0</sub></code>):</strong><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th><th>Why (Dr. Tarek Board Rule)</th></tr></thead><tbody><tr><td>0 → 1</td><td><strong>θ<sub>0</sub></strong> (var)</td><td>0</td><td><strong>d<sub>3</sub></strong></td><td>0°</td><td><code>X<sub>0</sub>, X<sub>1</sub></code> at Link 1 midline intersect ⇒ <code>d=0</code> (NEVER <code>−90°</code>!).</td></tr><tr><td>1 → 2</td><td><strong>θ<sub>1</sub></strong> (var)</td><td><strong>2d<sub>2</sub></strong></td><td><strong>d<sub>4</sub></strong></td><td><strong>180°</strong></td><td>Link 2 stacked on Link 1 ⇒ vertical offset <code>d<sub>2</sub>+d<sub>2</sub>=2d<sub>2</sub></code>; <code>Z<sub>1</sub>↑, Z<sub>2</sub>↓</code> ⇒ <code>180°</code>.</td></tr><tr><td>2 → 3</td><td><strong>0°</strong></td><td><strong>d<sub>6</sub></strong> (var)</td><td>0</td><td>0°</td><td><strong>Prismatic Joint 2!</strong> <code>X<sub>2</sub> ∥ X<sub>3</sub></code> forever (Joint 3 only moves what's AFTER it!).</td></tr><tr><td>3 → H</td><td><strong>θ<sub>3</sub></strong> (var)</td><td><strong>d<sub>5</sub> − d<sub>6</sub></strong></td><td>0</td><td>0°</td><td><strong>Rotary Joint 3!</strong> <code>Z<sub>3</sub>≡Z<sub>2</sub>≡Z<sub>H</sub></code> down; remaining quill = <code>d<sub>5</sub> − d<sub>6</sub></code>.</td></tr></tbody></table></div><strong>Total FK:</strong> <code><sup>U</sup>T<sub>H</sub> = Trans(0, 0, d<sub>1</sub>) · A<sub>1</sub> · A<sub>2</sub> · A<sub>3</sub> · A<sub>4</sub></code>.",
      "answerAr": "<strong>حل د. طارق الصحيح من 4 صفوف (4 درجات حرية = 4 مفاصل = 4 صفوف!):</strong><br>• صف <code>0–1</code>: <code>θ<sub>0</sub>, 0, d<sub>3</sub>, 0°</code> · صف <code>1–2</code>: <code>θ<sub>1</sub>, 2d<sub>2</sub>, d<sub>4</sub>, 180°</code> (بسبب تراكب اللينكين فوق بعض).<br>• صف <code>2–3</code> (المفصل الخطي 2): <code>0°, d<sub>6</sub>, 0, 0°</code> · صف <code>3–H</code> (المفصل الدوراني 3): <code>θ<sub>3</sub>, d<sub>5</sub>−d<sub>6</sub>, 0, 0°</code>!",
      "level": "hard",
      "note": {
        "en": "<strong>⚠️ Printed Solutions Manual (p. 34) Warning:</strong> The Niku Solutions Manual PDF wrongly merged Prismatic Joint 2 &amp; Rotary Joint 3 into ONE row (<code>2–H: θ₃, d₅, 0, 0</code> — missing Joint 3!) and put <code>d = 0</code> instead of <code>2d₂</code>. <strong>NEVER copy the 3-row manual table in Dr. Tarek's exam!</strong> Always use the 4-row table above.",
        "ar": "<strong>⚠️ تحذير مهم من خطأ ملف Solutions Manual المطبوع (ص 34):</strong> ملف الحلول دمج المفصل الخطي 2 والدوراني 3 في صف واحد (<code>2–H: θ₃, d₅</code> — وفيه Joint ناقصة!) وكتب <code>d=0</code> بدل <code>2d₂</code>. <strong>في امتحان د. طارق التزم بجدول الـ 4 صفوف أعلاه فقط!</strong>"
      }
    },
    {
      "id": "sh-2-32",
      "source": "Sheet Ch. 2 · Pr. 2.32",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "D-H Table & Matrices for 3-DOF Spraying Robot (R-P-R)",
      "question": "3-DOF spraying robot (base offset l₁ along x<sub>U</sub>, revolute θ₁, telescoping link l₂, wrist revolute θ₃, nozzle length l₃). Find D-H table &amp; A matrices.",
      "questionAr": "روبوت الرش ثلاثي درجات الحرية (R-P-R): أوجد جدول D-H ومصفوفات A.",
      "answer": "<strong>💡 Zero-Pose Trick + Dr. Tarek's 3-Row Method (<code>0–1, 1–2, 2–H</code> — NO dummy Frame 3!):</strong> Redraw the bent robot <strong>stretched flat horizontally (<code>θ<sub>0</sub> = 0°, θ<sub>2</sub> = 0°</code>)</strong>. Base offset: <code><sup>U</sup>T<sub>0</sub> = Trans(l<sub>1</sub>, 0, 0)</code>.<br>• <strong>Frames (Dr. Tarek's standard rule — <code>Z<sub>H</sub> ∥ Z<sub>2</sub></code>):</strong> <code>Z<sub>0</sub></code> out of page (<code>∥ Z<sub>U</sub></code>), <code>X<sub>0</sub> ∥ X<sub>U</sub></code>; <code>Z<sub>1</sub></code> outward along telescoping arm <code>l<sub>2</sub></code>, <code>X<sub>1</sub> = Z<sub>0</sub> × Z<sub>1</sub></code> (UP in zero pose ⇒ <code>θ<sub>0</sub>+90°</code>, <code>α=+90°</code>); <code>Z<sub>2</sub></code> out of page at Joint 2, <code>X<sub>2</sub> ∥ X<sub>1</sub></code> forever (<code>d = l<sub>2</sub></code>, <code>α = −90°</code>); <code>Z<sub>H</sub> ∥ Z<sub>2</sub></code> out of page and <code>X<sub>H</sub></code> outward along nozzle <code>l<sub>3</sub></code> (rotate <code>X<sub>2</sub></code> by <code>θ<sub>2</sub> − 90°</code> to align with <code>X<sub>H</sub></code>, then <code>a = l<sub>3</sub></code>, <code>α = 0°</code>)!<div class=\"diagram-box\" style=\"margin:10px 0;\"><svg viewBox=\"0 0 740 420\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Final 4-6-2017 Q2 and Textbook Pr. 2.20 3-DOF Planar RPR Spraying Robot with Zero-Pose Redraw\">\n  <defs>\n    <marker id=\"az220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"ax220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"av220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"au220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .t220{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s220{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .z220{font:700 12px Inter,sans-serif;fill:#2563eb}\n    .x220{font:700 12px Inter,sans-serif;fill:#0d9488}\n    .v220{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .r220{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .arm220{fill:rgba(59,130,246,.12);stroke:#334155;stroke-width:1.8}\n    .prm220{fill:rgba(217,119,6,.18);stroke:#b45309;stroke-width:1.6}\n    .box220{fill:rgba(100,116,139,.06);stroke:rgba(100,116,139,.26);stroke-width:1.3;rx:10}\n  </style>\n\n  <!-- Main Header -->\n  <text x=\"16\" y=\"21\" class=\"t220\" style=\"font-size:13.5px;\">Final 4/6/2017 · Q(2) [13 Marks] (= Pr. 2.20): 3-DOF Planar RPR Spraying Robot</text>\n  <text x=\"16\" y=\"36\" class=\"s220\">Dr. Tarek's 3-Row Method (0–1, 1–2, 2–H — NO Dummy Frame 3!) + Zero-Pose Redraw Trick</text>\n\n  <!-- TOP PANEL: Original Exam Bent Drawing -->\n  <rect x=\"14\" y=\"46\" width=\"712\" height=\"164\" class=\"box220\"/>\n  <text x=\"26\" y=\"64\" class=\"s220\" style=\"font-weight:700;\">1) Original Exam Figure (Bent Pose — l₁ base offset, l₂ prismatic var, l₃ nozzle const):</text>\n\n  <g stroke=\"#64748b\" stroke-width=\"1.5\">\n    <line x1=\"66\" y1=\"164\" x2=\"110\" y2=\"164\" marker-end=\"url(#au220)\"/>\n    <line x1=\"66\" y1=\"164\" x2=\"66\" y2=\"124\" marker-end=\"url(#au220)\"/>\n    <line x1=\"66\" y1=\"164\" x2=\"44\" y2=\"182\" marker-end=\"url(#au220)\"/>\n  </g>\n  <text x=\"114\" y=\"168\" class=\"s220\">X_U</text>\n  <text x=\"58\" y=\"118\" class=\"s220\">Y_U</text>\n  <text x=\"28\" y=\"192\" class=\"s220\">Z_U</text>\n\n  <line x1=\"148\" y1=\"130\" x2=\"148\" y2=\"188\" stroke=\"#475569\" stroke-width=\"2.2\"/>\n  <path d=\"M148,148 L210,148 A13,13 0 0,1 210,174 L148,174 Z\" class=\"arm220\"/>\n  <circle cx=\"210\" cy=\"161\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"66\" y1=\"196\" x2=\"210\" y2=\"196\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\" marker-start=\"url(#au220)\" marker-end=\"url(#au220)\"/>\n  <text x=\"138\" y=\"192\" text-anchor=\"middle\" class=\"s220\" style=\"font-weight:700;\">l₁ (∈ ᵁT₀)</text>\n\n  <g transform=\"translate(210,161) rotate(-23)\">\n    <rect x=\"10\" y=\"-10\" width=\"74\" height=\"20\" rx=\"3\" class=\"arm220\"/>\n    <rect x=\"84\" y=\"-5.5\" width=\"74\" height=\"11\" rx=\"2\" class=\"prm220\"/>\n    <line x1=\"64\" y1=\"0\" x2=\"106\" y2=\"0\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <line x1=\"4\" y1=\"22\" x2=\"154\" y2=\"22\" stroke=\"#d97706\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <text x=\"80\" y=\"36\" text-anchor=\"middle\" class=\"v220\" style=\"font-size:11px;\">l₂ (P var)</text>\n  </g>\n  <path d=\"M234,138 A24,24 0 0,1 234,180\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n  <text x=\"242\" y=\"136\" class=\"v220\" style=\"font-size:11px;\">θ₀</text>\n\n  <rect x=\"351\" y=\"76\" width=\"8\" height=\"24\" rx=\"2\" class=\"arm220\"/>\n  <circle cx=\"355\" cy=\"100\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <path d=\"M339,93 A18,10 0 0,1 371,93\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n  <text x=\"376\" y=\"106\" class=\"v220\" style=\"font-size:11px;\">θ₂</text>\n  <text x=\"376\" y=\"88\" class=\"s220\" style=\"font-weight:700;\">l₃ (const)</text>\n  <line x1=\"355\" y1=\"76\" x2=\"314\" y2=\"76\" stroke=\"#0d9488\" stroke-width=\"2.1\" marker-end=\"url(#ax220)\"/>\n  <text x=\"284\" y=\"80\" class=\"x220\" style=\"font-size:11.5px;\">X_H</text>\n  <line x1=\"355\" y1=\"76\" x2=\"355\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"2.1\" marker-end=\"url(#az220)\"/>\n  <text x=\"364\" y=\"64\" class=\"z220\" style=\"font-size:11.5px;\">Z_H</text>\n\n  <rect x=\"444\" y=\"74\" width=\"268\" height=\"122\" rx=\"8\" fill=\"rgba(217,119,6,.10)\" stroke=\"rgba(217,119,6,.42)\" stroke-width=\"1.3\"/>\n  <text x=\"456\" y=\"94\" class=\"v220\">💡 Zero-Pose Trick + Dr. Tarek's Rule:</text>\n  <text x=\"456\" y=\"114\" class=\"t220\" style=\"font-size:11px;\">1) Redraw STRETCHED FLAT (θ₀=0, θ₂=0)!</text>\n  <text x=\"456\" y=\"133\" class=\"x220\" style=\"font-size:11px;\">2) Stop at 2–H (3 DOF = 3 rows, NO Frame 3!)</text>\n  <text x=\"456\" y=\"151\" class=\"s220\">Set Z_H ∥ Z₂ (⊙ out of page) &amp; X_H along l₃</text>\n  <text x=\"456\" y=\"167\" class=\"s220\">⇒ Row 2–H: θ = θ₂−90°, d = 0, a = l₃, α = 0°!</text>\n  <text x=\"456\" y=\"184\" class=\"r220\" style=\"font-size:10px;\">(Niku manual's Frame 3 is only if Z_H forced along l₃)</text>\n\n  <!-- BOTTOM PANEL: ZERO POSE REDRAW (Dr. Tarek's 3-Row 0-1, 1-2, 2-H!) -->\n  <g transform=\"translate(0, 30)\">\n    <rect x=\"14\" y=\"190\" width=\"712\" height=\"190\" class=\"box220\" style=\"fill:rgba(13,148,136,.05);stroke:rgba(13,148,136,.35);\"/>\n    <text x=\"26\" y=\"209\" class=\"x220\" style=\"font-size:12.5px;\">2) ZERO-POSE REDRAW (θ₀ = 0°, θ₂ = 0°) — Dr. Tarek's 3-Row Frames (0, 1, 2, H · NO Frame 3!)</text>\n\n    <rect x=\"34\" y=\"284\" width=\"66\" height=\"20\" rx=\"4\" fill=\"rgba(100,116,139,.14)\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <text x=\"67\" y=\"320\" text-anchor=\"middle\" class=\"s220\">l₁ (ᵁT₀)</text>\n\n    <rect x=\"100\" y=\"283\" width=\"96\" height=\"22\" rx=\"4\" class=\"arm220\"/>\n    <rect x=\"196\" y=\"288\" width=\"94\" height=\"12\" rx=\"2\" class=\"prm220\"/>\n    <line x1=\"108\" y1=\"320\" x2=\"282\" y2=\"320\" stroke=\"#d97706\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <text x=\"195\" y=\"334\" text-anchor=\"middle\" class=\"v220\">l₂ (var → Row 1–2)</text>\n\n    <rect x=\"290\" y=\"289\" width=\"92\" height=\"10\" rx=\"2\" class=\"arm220\"/>\n    <polygon points=\"382,288 396,294 382,300\" fill=\"#334155\"/>\n    <line x1=\"296\" y1=\"320\" x2=\"390\" y2=\"320\" stroke=\"#0d9488\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-start=\"url(#ax220)\" marker-end=\"url(#ax220)\"/>\n    <text x=\"343\" y=\"334\" text-anchor=\"middle\" class=\"x220\" style=\"font-size:11px;\">a = l₃ (Row 2–H)</text>\n\n    <!-- Frame 0 & Frame 1 at Joint 0 -->\n    <line x1=\"100\" y1=\"294\" x2=\"162\" y2=\"294\" stroke=\"#0d9488\" stroke-width=\"2\" marker-end=\"url(#ax220)\"/>\n    <text x=\"158\" y=\"286\" class=\"x220\" style=\"font-size:11px;\">X₀</text>\n    <line x1=\"100\" y1=\"294\" x2=\"246\" y2=\"294\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <text x=\"234\" y=\"284\" class=\"z220\" style=\"font-size:11.5px;\">Z₁ →</text>\n    <line x1=\"100\" y1=\"294\" x2=\"100\" y2=\"228\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <path d=\"M100,282 L112,282 L112,294\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.4\"/>\n    <text x=\"108\" y=\"238\" class=\"x220\">X₁ ↑</text>\n    <text x=\"108\" y=\"253\" class=\"v220\" style=\"font-size:10.5px;\">θ₀+90°, α=+90°</text>\n    <line x1=\"100\" y1=\"294\" x2=\"62\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"100\" cy=\"294\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <circle cx=\"100\" cy=\"294\" r=\"2\" fill=\"#2563eb\"/>\n    <text x=\"42\" y=\"358\" class=\"z220\">⊙ Z₀</text>\n\n    <!-- Frame 2 at Joint 2 -->\n    <line x1=\"290\" y1=\"294\" x2=\"290\" y2=\"228\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <text x=\"298\" y=\"238\" class=\"x220\">X₂ ↑</text>\n    <text x=\"298\" y=\"253\" class=\"s220\" style=\"font-size:10.2px;\">(X₂ ∥ X₁ forever)</text>\n    <line x1=\"290\" y1=\"294\" x2=\"254\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"290\" cy=\"294\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"234\" y=\"358\" class=\"z220\">⊙ Z₂</text>\n\n    <!-- Frame H at Tip (Z_H || Z2 out of page, X_H along l3!) -->\n    <line x1=\"396\" y1=\"294\" x2=\"454\" y2=\"294\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <text x=\"416\" y=\"284\" class=\"x220\">X_H →</text>\n    <line x1=\"396\" y1=\"294\" x2=\"366\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"396\" cy=\"294\" r=\"4.5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"346\" y=\"358\" class=\"z220\">⊙ Z_H (∥ Z₂)</text>\n    <text x=\"396\" y=\"276\" text-anchor=\"middle\" class=\"t220\" style=\"font-size:11px;\">H</text>\n\n    <!-- Right-Side Dr. Tarek 3-Row Table Card -->\n    <rect x=\"466\" y=\"202\" width=\"248\" height=\"168\" rx=\"8\" fill=\"var(--surface,#fff)\" stroke=\"rgba(37,99,235,.38)\" stroke-width=\"1.4\"/>\n    <text x=\"478\" y=\"221\" class=\"t220\" style=\"fill:#2563eb;font-size:11.5px;\">📋 Dr. Tarek 3-Row Table (0–1, 1–2, 2–H)</text>\n    <text x=\"478\" y=\"241\" class=\"s220\" style=\"font-weight:700;\">Link |    θ     |   d    | a  |   α</text>\n    <line x1=\"476\" y1=\"248\" x2=\"704\" y2=\"248\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1\"/>\n    <text x=\"478\" y=\"268\" class=\"t220\" style=\"font-size:11.2px;\">0–1  | θ₀ + 90° |   0    | 0  | +90°</text>\n    <text x=\"478\" y=\"288\" class=\"v220\" style=\"font-size:11.2px;\">1–2  |    0°    | l₂(v)  | 0  | −90°</text>\n    <text x=\"478\" y=\"308\" class=\"x220\" style=\"font-size:11.2px;\">2–H  | θ₂ − 90° |   0    | l₃ |   0°</text>\n    <line x1=\"476\" y1=\"320\" x2=\"704\" y2=\"320\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1\"/>\n    <text x=\"478\" y=\"338\" class=\"t220\" style=\"font-size:10.5px;fill:#0d9488;\">ᵁT_H = Trans(l₁,0,0) · A₁ · A₂ · A₃ ✔</text>\n    <text x=\"478\" y=\"356\" class=\"s220\" style=\"font-size:9.8px;\">(Exact 3D pos! Book manual used 2-3/3-H only for Z_H∥l₃)</text>\n  </g>\n</svg></div><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th><th>Check</th></tr></thead><tbody><tr><td>0 → 1</td><td><strong>θ<sub>0</sub> + 90°</strong> (var)</td><td>0</td><td>0</td><td><strong>+90°</strong></td><td><code>Z<sub>0</sub>∩Z<sub>1</sub></code> at J0; <code>X<sub>1</sub></code> UP (90° CCW from <code>X<sub>0</sub></code>); RHR <code>Z<sub>0</sub>→Z<sub>1</sub></code> about <code>X<sub>1</sub></code> = <code>+90°</code>.</td></tr><tr><td>1 → 2</td><td>0°</td><td><strong>l<sub>2</sub></strong> (var)</td><td>0</td><td><strong>−90°</strong></td><td>Prismatic <code>l<sub>2</sub></code>; <code>X<sub>2</sub> ∥ X<sub>1</sub></code> forever; RHR <code>Z<sub>1</sub>→Z<sub>2</sub></code> about <code>X<sub>2</sub></code> = <code>−90°</code>.</td></tr><tr><td><strong>2 → H</strong></td><td><strong>θ<sub>2</sub> − 90°</strong> (var)</td><td>0</td><td><strong>l<sub>3</sub></strong> (const)</td><td>0°</td><td><code>Z<sub>H</sub> ∥ Z<sub>2</sub></code> (out of page), <code>X<sub>H</sub></code> along nozzle <code>l<sub>3</sub></code> — <strong>stops cleanly at 2–H (3 DOF = 3 rows!)</strong></td></tr></tbody></table></div><strong>Total FK:</strong> <code><sup>U</sup>T<sub>H</sub> = Trans(l<sub>1</sub>, 0, 0) · A<sub>1</sub> · A<sub>2</sub> · A<sub>3</sub></code> (verified mathematically: yields exact 3D hand position <code>[l<sub>1</sub>+l<sub>2</sub>C<sub>0</sub>+l<sub>3</sub>C<sub>02</sub>, l<sub>2</sub>S<sub>0</sub>+l<sub>3</sub>S<sub>02</sub>, 0]<sup>T</sup></code> for all angles!).",
      "answerAr": "<strong>حل د. طارق المباشر من 3 صفوف فقط (<code>0–1, 1–2, 2–H</code> — بدون Frame 3 وهمي!):</strong><br>• ارسم الروبوت مفروداً في <strong>وضع الصفر (<code>θ<sub>0</sub>=0, θ<sub>2</sub>=0</code>)</strong>؛ والمسافة <code>l<sub>1</sub></code> خارج الجدول في <code><sup>U</sup>T<sub>0</sub> = Trans(l<sub>1</sub>, 0, 0)</code>.<br>• صف <code>0→1</code>: <code>θ<sub>0</sub>+90°</code> و<code>α=+90°</code> · صف <code>1→2</code>: <code>0°, l<sub>2</sub> (var), 0, −90°</code>.<br>• صف <code>2→H</code>: نطبق قاعدة الدكتور <code>Z<sub>H</sub> ∥ Z<sub>2</sub></code> (خارج الصفحة) و<code>X<sub>H</sub></code> على طول الفوهة <code>l<sub>3</sub></code> ← تصبح <strong><code>θ<sub>2</sub>−90°, d=0, a=l<sub>3</sub>, α=0°</code></strong> (3 درجات حرية = 3 صفوف، وتنتهي عند <code>2–H</code>!).",
      "level": "hard",
      "note": {
        "en": "<strong>ℹ️ Why does the printed Niku Solutions Manual (p. 35) show 4 rows (<code>2–3</code> &amp; <code>3–H</code>)?</strong> Only because the textbook author forced <code>z<sub>H</sub></code> along the nozzle <code>l<sub>3</sub></code> (perpendicular to <code>z<sub>2</sub></code> &amp; <code>x<sub>H</sub></code>), which mathematically requires adding a dummy Frame <code>3</code> at Joint 2 (<code>2–3: θ<sub>2</sub>, 0, 0, +90°</code> then <code>3–H: 0, l<sub>3</sub>, 0, 0</code>) to avoid moving along <code>Y</code>. In Dr. Tarek's course, you do <strong>NOT</strong> add dummy Frame 3 — stop cleanly at <strong><code>2–H</code></strong> using the 3-row table above!",
        "ar": "<strong>ℹ️ ليه ملف الـ Solutions Manual المطبوع (ص 35) كاتب 4 صفوف (<code>2–3</code> و <code>3–H</code>)؟</strong> لأن مؤلف الكتاب فرض إن <code>z<sub>H</sub></code> يمشي على طول الفوهة <code>l<sub>3</sub></code> فاضطر يعمل Frame وهمي <code>3</code> عند المفصل 2 عشان ميمشيش على <code>Y</code> الممنوع. أما في <strong>حل د. طارق</strong> مفيش Frame <code>3</code> — آخر صف هو <strong><code>2–H</code></strong> بالجدول الـ 3 صفوف أعلاه!"
      }
    },
    {
      "id": "sh-2-33",
      "source": "Sheet Ch. 2 · Pr. 2.33",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "6-DOF Unimation PUMA 562 D-H Table & Numerical ^0 T_6",
      "question": "Unimation PUMA 562 (6-axis robot): base=27\", d₂=6\", a₂=15\", a₃=1\", d₄=18\"; θ = (0°, 45°, 0°, 0°, −45°, 0°). Find D-H table and <sup>0</sup>T<sub>6</sub>.",
      "questionAr": "الروبوت الصناعي الشهير PUMA 562 (ست درجات حرية): أوجد جدول D-H ومصفوفة التحويل العددية <sup>0</sup>T<sub>6</sub>.",
      "answer": "<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0–1</td><td>θ₁ + 90°</td><td>0</td><td>0</td><td>−90°</td></tr><tr><td>1–2</td><td>θ₂</td><td>6\"</td><td>15\"</td><td>0°</td></tr><tr><td>2–3</td><td>θ₃</td><td>0</td><td>1\"</td><td>−90°</td></tr><tr><td>3–4</td><td>θ₄</td><td>18\"</td><td>0</td><td>90°</td></tr><tr><td>4–5</td><td>θ₅</td><td>0</td><td>0</td><td>−90°</td></tr><tr><td>5–6</td><td>θ₆</td><td>0</td><td>0</td><td>0°</td></tr></tbody></table></div><sup>0</sup>T<sub>6</sub> = A₁A₂A₃A₄A₅A₆ = <table class=\"mat\"><tbody><tr><td>0</td><td>1</td><td>0</td><td>−6</td></tr><tr><td>1</td><td>0</td><td>0</td><td>−1.41</td></tr><tr><td>0</td><td>0</td><td>−1</td><td>−24</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> (Height above table = 27 − 24 = 3 in.)",
      "answerAr": "أشهر مثال 6-DOF في كتاب سعيد نيكو! لاحظ إن ارتفاع اليد عن الطاولة = 27 − 24 = 3 بوصة.",
      "level": "hard"
    },
    {
      "id": "sh-2-34",
      "source": "Sheet Ch. 2 · Pr. 2.34 & 2.35",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "4-DOF Horizontal R-P-P-R (2.34) & 4-DOF Tilted-Link 4R (2.35) D-H Tables",
      "question": "Find D-H tables and <sup>U</sup>T<sub>H</sub> for:<br>• <strong>Pr. 2.34:</strong> 4-DOF R-P-P-R (base l₁,l₂,l₃; θ₁ height l₄; slide l₅ with offset l₆; slide l₇; wrist θ₄ height l₈).<br>• <strong>Pr. 2.35:</strong> 4-DOF 4R tilted-link robot (inclined by β, vertical rise l₄+l₅ ⇒ slanted length L* = (l₄+l₅)/sin β).",
      "questionAr": "جداول D-H لمسألتي الشيت 2.34 (رباعي R-P-P-R) و 2.35 (رباعي 4R بذراع مائل بزاوية β).",
      "answer": "<strong>Pr. 2.34 Table:</strong> <code>0–1:(θ₁, l₄, 0, −90°)</code> · <code>1–2:(−90°, l₅, l₆, 90°)</code> · <code>2–3:(90°, l₇, 0, 90°)</code> · <code>3–H:(θ₄, l₈, 0, 0°)</code>. <sup>U</sup>T<sub>H</sub> = Trans(l₁,l₂,l₃)·A₁A₂A₃A₄.<br><br><strong>Pr. 2.35 Table:</strong> <code>0–1:(θ₁, l₂+l₃, 0, −90°)</code> · <code>1–2:(θ₂, l₆+l₇, 0, β)</code> · <code>2–3:(θ₃, L*, 0, −β)</code> · <code>3–H:(θ₄, l₉, 0, 0°)</code> where L*=(l₄+l₅)/sin β. <sup>U</sup>T<sub>H</sub> = Trans(l₁,0,0)·A₁A₂A₃A₄.",
      "answerAr": "في 2.35 لاحظ كيف حوّلنا الارتفاع الرأسي للذراع المائل لطوله الحقيقي على محور z₂ بقسمته على <code>sin β</code>، وزوايا الالتواء هي <code>+β</code> ثم <code>−β</code>.",
      "level": "hard"
    },
    {
      "id": "sh-2-36",
      "source": "Sheet Ch. 2 · Pr. 2.36 & 2.39",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "4-DOF Specialty Robot D-H (2.36) + Analytical Inverse Kinematics (2.39)",
      "question": "For the 4-DOF robot of Pr. 2.36 (base offset l₁,l₂; vertical θ₁ height l₃+l₄; shoulder θ₂ offset l₅; combined telescopic slide l₆+l₇ &amp; roll θ₃ along z₂):<br>(Pr. 2.36) Fill D-H table &amp; <sup>U</sup>T<sub>H</sub>.<br>(Pr. 2.39) Derive the Inverse Kinematics equations for θ₁, θ₂, θ₃.",
      "questionAr": "(2.36) أوجد جدول D-H للروبوت الرباعي. (2.39) اشتق معادلات الكينماتيكس العكسية لـ θ₁ و θ₂ و θ₃.",
      "answer": "<strong>D-H Table (Pr. 2.36):</strong> <code>0–1:(θ₁, l₃+l₄, 0, 90°)</code> · <code>1–2:(θ₂, 0, l₅, −90°)</code> · <code>2–H:(180°+θ₃, l₆+l₇, 0, 0°)</code>. <sup>U</sup>T<sub>H</sub> = Trans(l₁,l₂,0)·A₁A₂A₃.<br><br><strong>Inverse Kinematics (Pr. 2.39):</strong> Premultiply <sup>0</sup>T<sub>H</sub> = A₁A₂A₃ by A₁<sup>−1</sup> → equate elements of <code>A₁<sup>−1</sup>·<sup>0</sup>T<sub>H</sub> = A₂A₃</code>:<br>• From (3,3) or (3,4): <strong><code>θ₁ = tan⁻¹(a<sub>y</sub>/a<sub>x</sub>) = tan⁻¹(p<sub>y</sub>/p<sub>x</sub>)</code></strong><br>• From (1,3) &amp; (2,3): <strong><code>θ₂ = ATAN2(−C₁a<sub>x</sub> − S₁a<sub>y</sub>, a<sub>z</sub>)</code></strong><br>• From (3,1) &amp; (3,2): <strong><code>θ₃ = ATAN2(S₁n<sub>x</sub> − C₁n<sub>y</sub>, S₁o<sub>x</sub> − C₁o<sub>y</sub>)</code></strong>",
      "answerAr": "في الكينماتيكس العكسية التحليلية نضرب الطرفين من اليسار في <code>A₁⁻¹</code> لعزل <code>θ₁</code> ثم نساوي العناصر المتقابلة لاستخراج <code>θ₁, θ₂, θ₃</code> بـ ATAN2.",
      "level": "hard"
    },
    {
      "id": "sh-2-37",
      "source": "Sheet Ch. 2 · Pr. 2.37, 2.38 & 2.40",
      "examGroup": "Sheet Solutions (Ch. 1–2)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "shortLabel": "Ceiling 3-DOF D-H + IK (2.37 & 2.40) + Cylindrical-Base 4-DOF D-H (2.38)",
      "question": "• <strong>Pr. 2.37 &amp; 2.40:</strong> Ceiling-mounted 3-DOF robot (hanging −(l₃+l₄), horizontal slide l₅+l₆+l₇ + roll θ₂). Find D-H table (2.37) and Inverse Kinematics (2.40).<br>• <strong>Pr. 2.38:</strong> 4-DOF cylindrical-base robot (θ₁ + vertical slide l₃, offset l₄, shoulder θ₂ with lateral −l₅, wrist θ₃ along l₆). Find D-H table.",
      "questionAr": "جداول D-H لمسألتي 2.37 و 2.38، ومعادلات الكينماتيكس العكسية لمسألة 2.40.",
      "answer": "<strong>Pr. 2.37 Table:</strong> <code>0–1:(−90°+θ₁, −l₃−l₄, 0, −90°)</code> · <code>1–H:(θ₂, l₅+l₆+l₇, 0, 0°)</code>; <sup>U</sup>T<sub>H</sub> = Trans(l₁,−l₂,0)·A₁A₂.<br><strong>Pr. 2.40 IK (from <sup>0</sup>T<sub>H</sub> = A₁A₂):</strong> <strong><code>θ₁ = ATAN2(a<sub>y</sub>, a<sub>x</sub>)</code></strong>, <strong><code>θ₂ = ATAN2(−n<sub>z</sub>, −o<sub>z</sub>)</code></strong>, and <strong><code>l₅+l₆+l₇ = p<sub>x</sub> / C₁</code></strong>.<br><br><strong>Pr. 2.38 Table:</strong> <code>0–1:(θ₁, l₃, l₄, 90°)</code> · <code>1–2:(90°+θ₂, −l₅, 0, 90°)</code> · <code>2–H:(θ₃, l₆, 0, 0°)</code>; <sup>U</sup>T<sub>H</sub> = Trans(l₁,l₂,0)·A₁A₂A₃.",
      "answerAr": "بدمج الدوران والإزاحة على نفس المحور في صف واحد (زي 2.37 و 2.38) نختصر عدد مصفوفات A وتصبح الكينماتيكس العكسية مباشرة جداً!",
      "level": "hard"
    },
    {
      "id": "rec-lec1-traps",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 1 Recording · Conceptual Traps",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "freq": "Doctor Emphasized",
      "shortLabel": "Welded Links, 6 DOF Proof, P/R Scope & RIA vs. JIRA",
      "question": "Answer these 4 conceptual exam traps emphasized in Lecture 1:<br>A) Two steel links are rigidly welded together at a corner. How many links and joints do they form?<br>B) Why are 6 DOF (not 3 DOF) required in 3D space? Prove with the screwdriver example.<br>C) Why does this course avoid Spherical (S) joints even though one S-joint gives 3 DOF?<br>D) Which Japanese (JIRA) classes are EXCLUDED by the American (RIA) robot definition, and why?",
      "questionAr": "أجب عن 4 أسئلة فخاخ أكد عليها الدكتور في ريكورد المحاضرة 1: (أ) لينكان ملحومان لحاماً ثابتاً يُحسبان كم لينك وكم مفصل؟ (ب) لماذا نحتاج 6 درجات حرية (بمثال المفك والمسمار)؟ (ج) لماذا نتجنب المفصل الكروي (Spherical) في المنهج؟ (د) أي فئات يابانية يستبعدها التعريف الأمريكي (RIA) ولماذا؟",
      "answer": "<strong>(A)</strong> <strong>1 link and 0 joints!</strong> A joint exists ONLY if it permits relative motion between two links.<br><strong>(B)</strong> Reaching a screw at <code>(2,3,4)</code> needs 3 DOF for <strong>position</strong>, but the screwdriver still fails to unscrew if tilted ⇒ need <strong>3 Position + 3 Orientation = 6 DOF</strong>.<br><strong>(C)</strong> Spherical joints are very complex to control; engineering principle: use simpler <strong>Prismatic (P)</strong> &amp; <strong>Rotary (R)</strong> joints whenever they accomplish the task.<br><strong>(D)</strong> <strong>Japanese Classes 1 (Manual) &amp; 2 (Fixed Sequence)</strong> are excluded because RIA requires the robot to be <em>reprogrammable / easily programmed</em> (only Classes 3–6 qualify).",
      "answerAr": "<strong>(أ)</strong> <strong>لينك واحد و0 مفصل</strong> لأن المفصل يشترط السماح بحركة نسبية.<br><strong>(ب)</strong> 3 درجات للمكان (X,Y,Z) و3 للتوجيه؛ الوصول لمكان المسمار بدون توجيه المفك يفشل في فكه.<br><strong>(ج)</strong> لصعوبة وتعقيد التحكم في المفصل الكروي؛ نعتمد على P وR الأسهل تحكماً.<br><strong>(د)</strong> يستبعد <strong>الفئة 1 (اليدوي) و2 (التسلسل الثابت)</strong> لأن التعريف الأمريكي يشترط سهولة إعادة البرمجة (يشمل 3–6 فقط).",
      "level": "trap"
    },
    {
      "id": "rec-lec1-config-prog",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 1 Recording · Config & Programming",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "shortLabel": "3 Configuration Rules, World Origin Myth & Lead-Through vs. Walk-Through",
      "question": "A) State the 3 rules/limitations of Robot Configuration notation (e.g. <code>R2P</code>, <code>3R</code>).<br>B) Must a robot be mounted at the World Frame origin <code>(0,0,0)</code>?<br>C) Distinguish clearly between <strong>Lead-Through</strong> and <strong>Continuous Walk-Through</strong> programming with practical examples.",
      "questionAr": "(أ) اذكر القواعد الـ 3 والقصور في تسمية الـ Configuration (مثل R2P و3R). (ب) هل يشترط تثبيت الروبوت عند نقطة أصل الـ World Frame؟ (ج) قارن بوضوح بين Lead-Through و Continuous Walk-Through مع أمثلة عملية.",
      "answer": "<strong>(A)</strong> 1) List joints strictly from the <strong>Base</strong> outward (order matters: <code>R2P ≠ 2RP</code>). 2) <strong>Exclude the Hand/End-Effector</strong>. 3) Not geometrically unique: two very different robots can both be <code>3R</code> (gives only a preliminary mental picture).<br><strong>(B)</strong> <strong>NO!</strong> It can be mounted anywhere in the hall as long as its base pose relative to World Origin is <em>known</em>.<br><strong>(C)</strong> <strong>Lead-Through (Point-to-Point):</strong> saves discrete target points only; path between points does NOT matter (e.g., unscrewing bolts at A, B, C, detouring around obstacles). <strong>Continuous Walk-Through:</strong> records the exact continuous trajectory where every intermediate point matters (e.g., spray painting, contour cutting, arc welding).",
      "answerAr": "<strong>(أ)</strong> 1) الترتيب من القاعدة (<code>R2P ≠ 2RP</code>). 2) استبعاد الـ Hand. 3) لا يحدد الشكل الهندسي بدقة (روبوتان مختلفان قد يكون كلاهما <code>3R</code>).<br><strong>(ب)</strong> <strong>لا يشترط</strong> طالما موقع القاعدة معروف بالنسبة لنقطة الأصل.<br><strong>(ج)</strong> <strong>Lead-Through:</strong> نقاط منفصلة ولا يهم المسار البيني (فك مسامير). <strong>Continuous Walk-Through:</strong> المسار البيني بالكامل حاسم (القص، اللحام، الرش).",
      "level": "trap"
    },
    {
      "id": "rec-lec2-specs",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 2 Recording · Specs & Calibration",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "freq": "Doctor Emphasized",
      "shortLabel": "Payload Trap, Workspace Parameters & Accuracy Calibration Rule",
      "question": "A) Why is defining <strong>Payload</strong> solely as “the maximum weight a robot can lift” marked WRONG?<br>B) What exact physical parameter determines <strong>Workspace Shape</strong> vs. <strong>Workspace Dimensions (Reach)</strong>?<br>C) A robot commanded to <code>4, 5, 6 cm</code> consistently reaches <code>3, 4, 5 cm</code>. Classify its Accuracy &amp; Repeatability and explain how to fix it (and when a robot CANNOT be fixed).",
      "questionAr": "(أ) لماذا يُحسب تعريف الـ Payload بأنه «أكبر وزن يحمله الروبوت» فقط خطأ؟ (ب) ما المعامل الدقيق الذي يحدد شكل الـ Workspace مقابل أبعاده؟ (ج) روبوت يُطلب منه 4 و5 و6 سم فيصل دائماً لـ 3 و4 و5 سم — صنّف دقته وتكراريته وكيف تعالجه؟ ومتى لا يمكن علاجه؟",
      "answer": "<strong>(A)</strong> Must include the condition: <strong>“…while still remaining able to perform its intended tasks”</strong> (without stalling joints or losing normal performance — weightlifter analogy).<br><strong>(B)</strong> <strong>Workspace Shape</strong> = <strong>Joint TYPES</strong> (prismatic → lines, rotary → arcs/circles). <strong>Workspace Dimensions / Reach</strong> = <strong>Link LENGTHS</strong>. Remember both outer and inner boundaries (dead zone) and the physical ground limit!<br><strong>(C)</strong> <strong>Low Accuracy, HIGH Repeatability</strong> (constant systematic error = <code>−1 cm</code>). <strong>Fixable</strong> via software offset: to reach <code>7 cm</code>, command <code>8 cm</code>! If Repeatability is <strong>LOW</strong> (random scatter), the error CANNOT be compensated and the robot is unusable.",
      "answerAr": "<strong>(أ)</strong> لازم تضيف الشرط: <strong>«مع بقائه قادراً على تنفيذ المهام المطلوبة منه»</strong>.<br><strong>(ب)</strong> <strong>الشكل</strong> = <strong>أنواع المفاصل (Joint Types)</strong>؛ <strong>الأبعاد والـ Reach</strong> = <strong>أطوال اللينكات (Link Lengths)</strong> (ومع مراعاة الـ Dead Zone وحدود الأرض).<br><strong>(ج)</strong> دقة منخفضة لكن <strong>Repeatability عالية</strong> (خطأ ثابت <code>−1 cm</code>) ← يُعالج بإضافة Offset (+1 سم). أما لو الـ Repeatability منخفضة (خطأ عشوائي) فلا يمكن علاجه.",
      "level": "trap"
    },
    {
      "id": "rec-lec2-frame-constraints",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 2 Recording · Slide Fix & 6 Constraints",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Problem / Calculation",
      "marks": "High-Yield",
      "freq": "Slide Errata Fix",
      "shortLabel": "±0.707 Slide Correction, Board Frame Matrix & 6 Constraints",
      "question": "A) Vector <strong>P</strong> has length <code>|P| = 5</code> along unit vector <code>q = [0.5, 0.5, q<sub>z</sub>, 0]<sup>T</sup></code>. Find <strong>ALL</strong> valid solutions for <strong>P</strong> (including scale factor <code>w</code>).<br>B) Construct the 4×4 Frame Matrix <code>F</code> with origin <code>p = (3, 5, 7)</code>, <code>n ∥ +X</code>, and <code>o</code> at <code>45°</code> from <code>+Y</code> toward <code>+Z</code>.<br>C) How many unknowns can be solved at most in a 4×4 orientation block, and when must a mathematical solution branch be rejected?",
      "questionAr": "(أ) متجه P طوله 5 في اتجاه متجه الوحدة <code>q=[0.5, 0.5, qz, 0]ᵀ</code> — أوجد كل الحلول الصحيحة لـ P. (ب) كوّن مصفوفة Frame 4×4 أصلها (3,5,7) وn∥+X وo يميل 45° مع +Y نحو +Z. (ج) ما أقصى عدد مجاهيل يمكن حله في مصفوفة التوجيه ومتى نرفض أحد الحلول؟",
      "answer": "<strong>(A)</strong> <code>0.5² + 0.5² + q<sub>z</sub>² = 1 ⇒ q<sub>z</sub>² = 0.5 ⇒ q<sub>z</sub> = <strong>±0.707</strong></code> (Doctor explicitly corrected the slide for dropping the minus sign!). Multiply by 5 and set <strong><code>w = 1</code></strong> (true vector, NOT 5 or 0):<br><code>P = [2.5, 2.5, <strong>±3.535</strong>, 1]<sup>T</sup></code>.<br><strong>(B)</strong> Using RHR <code>a = n × o</code> rotates 90° from <code>o</code> into the <code>(−Y, +Z)</code> quadrant ⇒ <code>a<sub>y</sub> = <strong>−0.707</strong>, a<sub>z</sub> = +0.707</code>:<div class=\"formula-box\"><div class=\"math-line\">F = <table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>3</td></tr><tr><td>0</td><td>0.707</td><td>−0.707</td><td>5</td></tr><tr><td>0</td><td>0.707</td><td>0.707</td><td>7</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table></div></div><strong>(C)</strong> At most <strong>6 unknowns</strong> (3 unit-length + 3 orthogonality nonlinear equations; <code>&gt;6</code> unsolvable). Keep ALL real non-contradictory solutions; <strong>REJECT</strong> any branch yielding complex/imaginary numbers (e.g. <code>n<sub>x</sub>² = −1</code>).",
      "answerAr": "<strong>(أ)</strong> <code>q<sub>z</sub> = ±0.707</code> (الدكتور صحح السلايد وأكد أخذ الإشارتين معاً!) ثم نضرب في 5 ونضع <strong><code>w = 1</code></strong>: <code>P = [2.5, 2.5, ±3.535, 1]ᵀ</code>.<br><strong>(ب)</strong> بقاعدة اليد اليمنى <code>a = n × o</code> يتجه لربع <code>(−Y, +Z)</code> فتكون <code>a<sub>y</sub> = −0.707</code>.<br><strong>(ج)</strong> حد أقصى <strong>6 مجاهيل</strong> (من 6 معادلات غير خطية)، وتُرفض أي جذور مركبة (Complex).",
      "level": "trap"
    },
    {
      "id": "rec-lec3-hw-ws",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 3 Recording · 3 HW Workspace Solutions",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 1–2: Fundamentals & Workspace",
      "type": "Workspace & Config",
      "marks": "High-Yield",
      "shortLabel": "3 Ch. 1 HW Workspaces (R-P-R, R-R-R & 2D R-P-P CD-Disc Trap)",
      "question": "Determine the exact workspace shape and key dimensions for the 3 Chapter 1 Homework robots solved on the board at the end of Lecture 3:<br>1) <strong>R–P–R:</strong> Base rotary + vertical prismatic (stroke <code>L<sub>2</sub></code>) + top pitch rotary arm (length <code>L<sub>1</sub></code>).<br>2) <strong>R–R–R:</strong> Base rotary + shoulder rotary (<code>L<sub>1</sub></code>) + elbow rotary (<code>L<sub>2</sub></code>).<br>3) <strong>R–P–P (Planar):</strong> Base rotary + two perpendicular horizontal prismatics (<code>L<sub>1</sub>, L<sub>2</sub></code>), no vertical joint.",
      "questionAr": "حدد شكل وأبعاد الـ Workspace لمسائل الواجب الثلاث التي حلها الدكتور في نهاية المحاضرة 3: (1) R–P–R، (2) R–R–R، (3) R–P–P مستوي بدون مفصل رأسي.",
      "answer": "1. <strong>R–P–R:</strong> <strong>Solid Cylinder</strong> (radius <code>L<sub>1</sub></code>, height <code>L<sub>2</sub></code>) topped by a <strong>Hemisphere</strong> (radius <code>L<sub>1</sub></code>), minus the central hollow volume of the robot body.<br>2. <strong>R–R–R:</strong> <strong>Solid Hemisphere</strong> of outer radius <code>L<sub>1</sub> + L<sub>2</sub></code> (ground blocks lower half), minus the central dead zone.<br>3. <strong>R–P–P Planar:</strong> <strong>2D Annulus / CD-disc («سي دي»)</strong> — NOT 3D! Outer radius = <strong><code>√(L<sub>1</sub>² + L<sub>2</sub>²)</code></strong> (right triangle from perpendicular prismatics — <strong>NOT <code>L<sub>1</sub> + L<sub>2</sub></code>!</strong>), minus inner dead circle.",
      "answerAr": "1. <strong>R–P–R:</strong> أسطوانة مصمتة (نصف قطر <code>L<sub>1</sub></code> وارتفاع <code>L<sub>2</sub></code>) تعلوها نصف كرة (نصف قطر <code>L<sub>1</sub></code>) مطروحاً منها الفراغ المركزي لجسم الروبوت.<br>2. <strong>R–R–R:</strong> نصف كرة مصمتة نصف قطرها <code>L<sub>1</sub> + L<sub>2</sub></code> (الأرض تمنع النصف السفلي) مطروحاً منها المنطقة الميتة المركزية.<br>3. <strong>R–P–P المستوي:</strong> <strong>حلقة ثنائية الأبعاد (شكل CD)</strong> وليست 3D! نصف قطرها الخارجي <strong><code>√(L<sub>1</sub>² + L<sub>2</sub>²)</code></strong> (وليس <code>L<sub>1</sub>+L<sub>2</sub></code>!).",
      "level": "trap"
    },
    {
      "id": "rec-lec3-mixed-6",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 3 Recording · 6-Step Mixed Chain",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "marks": "High-Yield",
      "freq": "Doctor's Exact Exam Format",
      "shortLabel": "6 Mixed Transforms: Frame Q vs. Point p (No Manual Multiply)",
      "question": "A point <code>p</code> is attached to frame <code>Q</code>. Apply in order:<br>1) <code>Rot(n, α)</code> &nbsp; 2) <code>Rot(a, β)</code> &nbsp; 3) <code>Trans<sub>xyz</sub>(d<sub>x</sub>,d<sub>y</sub>,d<sub>z</sub>)</code> &nbsp; 4) <code>Rot(o, γ)</code> &nbsp; 5) <code>Rot(a, ε)</code> &nbsp; 6) <code>Trans<sub>xyz</sub>(a,b,c)</code>.<br>A) Classify each <code>T<sub>1</sub>…T<sub>6</sub></code> as <code>Pre</code> or <code>Post</code>.<br>B) Write the exact symbolic equation for <code>Q<sub>new</sub></code>.<br>C) Write the exact symbolic equation for <code>p<sub>new</sub></code> (explaining why <code>p<sub>old</sub></code> CANNOT be placed in the middle!).",
      "questionAr": "نقطة p مرتبطة بالـ Frame Q تعرضت للتحويلات الـ 6 بالترتيب المذكور. (أ) صنّف كل تحويل Pre أم Post. (ب) اكتب معادلة Q_new. (ج) اكتب معادلة p_new مع توضيح لماذا لا يجوز وضع p_old في المنتصف.",
      "answer": "<strong>(A)</strong> <code>T<sub>1</sub></code>=Post, <code>T<sub>2</sub></code>=Post, <code>T<sub>3</sub></code>=<strong>Pre</strong>, <code>T<sub>4</sub></code>=Post, <code>T<sub>5</sub></code>=Post, <code>T<sub>6</sub></code>=<strong>Pre</strong>. (Remember: use <code>4×4</code> matrices, and ONLY <code>Rot(o)/Rot(y)</code> flips <code>±sin</code> signs!)<br><strong>(B) Frame <code>Q</code> (<code>Q<sub>old</sub></code> in middle):</strong><br><code><strong>Q<sub>new</sub> = T<sub>6</sub> · T<sub>3</sub> · Q<sub>old</sub> · T<sub>1</sub> · T<sub>2</sub> · T<sub>4</sub> · T<sub>5</sub></strong></code><br><strong>(C) Point <code>p</code> (<code>T<sub>1</sub></code> in middle, then multiply <code>p<sub>old</sub></code> on the right):</strong><br><code>T<sub>total</sub> = T<sub>6</sub> · T<sub>3</sub> · T<sub>1</sub> · T<sub>2</sub> · T<sub>4</sub> · T<sub>5</sub></code> ⇒ <code><strong>p<sub>new</sub> = T<sub>total</sub> · p<sub>old</sub></strong></code>.<br><strong>Why?</strong> <code>p<sub>old</sub></code> is <code>4×1</code>, so <code>(4×1)·(4×4)</code> is dimensionally illegal! And per Dr. Tarek's exam policy: <strong>STOP here — do NOT multiply all 6 matrices by hand!</strong>",
      "answerAr": "<strong>(أ)</strong> الثابت (Pre): <code>T<sub>3</sub>, T<sub>6</sub></code>؛ المتحرك (Post): <code>T<sub>1</sub>, T<sub>2</sub>, T<sub>4</sub>, T<sub>5</sub></code>.<br><strong>(ب)</strong> للـ Frame نضع <code>Q<sub>old</sub></code> في المنتصف: <code>Q<sub>new</sub> = T<sub>6</sub> T<sub>3</sub> Q<sub>old</sub> T<sub>1</sub> T<sub>2</sub> T<sub>4</sub> T<sub>5</sub></code>.<br><strong>(ج)</strong> للنقطة ممنوع وضع <code>p<sub>old</sub></code> في المنتصف (لأن <code>4×1 · 4×4</code> مستحيل)؛ نضع <code>T<sub>1</sub></code> في المنتصف لبناء <code>T<sub>total</sub></code> ثم <code>p<sub>new</sub> = T<sub>total</sub> · p<sub>old</sub></code>، ونقف هنا بدون ضرب يدوي!",
      "level": "medium"
    },
    {
      "id": "rec-lec4-realign",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 4 Recording · Orientation Trap",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "freq": "Doctor Emphasized",
      "shortLabel": "Resetting Cylindrical/Spherical Hand Orientation (Local vs. Fixed Trap)",
      "question": "After moving a Cylindrical robot <code>T<sub>cyl</sub>(r, α, l)</code> or Spherical robot <code>T<sub>sph</sub>(r, β, γ)</code> to a target point, its hand axes are no longer parallel to fixed <code>X, Y, Z</code>.<br>A) How do you reset the hand's 3×3 orientation back to Identity <code>I</code> <strong>without changing its target position</strong>?<br>B) Why does rotating by <code>−α</code> around fixed <code>Z</code> FAIL?",
      "questionAr": "بعد وصول الروبوت الأسطواني أو الكروي للهدف، كيف نُعيد توجيه اليد لتوازي المحاور الثابتة (مصفوفة الوحدة I) مع بقائها في نفس المكان؟ ولماذا يفشل الدوران بزاوية −α حول محور Z الثابت؟",
      "answer": "<strong>(A)</strong> <strong>Post-multiply</strong> rotations around the <strong>moving/local hand axes</strong>:<br>• Cylindrical: <code>T<sub>cyl</sub> · Rot(a, −α)</code><br>• Spherical: <code>T<sub>sph</sub> · Rot(o, −β) · Rot(a, −γ)</code><br>Local rotations spin the hand <strong>in place</strong>, restoring orientation to <code>I</code> while keeping the 4th (position) column completely unchanged!<br><strong>(B)</strong> Rotating about <strong>fixed <code>Z</code></strong> (pre-multiply) orbits the entire arm back around the World origin, swinging the hand completely <strong>away from the target point</strong>!",
      "answerAr": "<strong>(أ)</strong> نضرب من اليمين (Post) بدورانات حول <strong>المحاور المتحركة</strong>: للأسطواني <code>Rot(a, −α)</code>، وللكروي <code>Rot(o, −β)·Rot(a, −γ)</code>؛ فتدور اليد في مكانها لتعود لمصفوفة الوحدة <code>I</code> مع ثبات موقعها.<br><strong>(ب)</strong> الدوران حول محور <code>Z</code> الثابت يُدير الذراع حول نقطة الأصل فيُبعد اليد عن نقطة الهدف!",
      "level": "trap"
    },
    {
      "id": "rec-lec4-cyl-neg",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 4 Recording · Cylindrical IK Trap",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "marks": "High-Yield",
      "shortLabel": "Cylindrical IK with Negative Coordinate (3, −4, 7) + ASTC Rule",
      "question": "For a Cylindrical robot <code>T<sub>cyl</sub>(r, α, l)</code>, find all joint parameters to reach target <strong><code>(3, −4, 7)</code></strong>. Explain why <code>r</code> must be positive and how the ASTC rule selects the exact quadrant of <code>α</code>.",
      "questionAr": "لروبوت أسطواني مطلوب الوصول للنقطة (3, −4, 7). احسب معاملات المفاصل (r, α, l) ووضح لماذا r موجبة دائماً وكيف تحدد قاعدة ASTC الربع الصحيح للزاوية α.",
      "answer": "Position equations from 4th column of <code>T<sub>cyl</sub></code>: <code>r cos α = 3</code>, <code>r sin α = −4</code>, <code>l = 7</code>.<br>1. <strong>Why <code>r &gt; 0</code>:</strong> Prismatic arm extends positively only (opposite side reached via 180° base rotation).<br>2. <code>tan α = −4/3 &lt; 0 ⇒ α ∈ {Q2, Q4}</code>.<br>3. Since <code>r &gt; 0</code> and <code>r sin α = −4 &lt; 0 ⇒ sin α &lt; 0 ⇒ α ∈ {Q3, Q4}</code> (and <code>cos α &gt; 0 ⇒ {Q1, Q4}</code>).<br>4. Intersection ⇒ <strong><code>α ∈ Q4</code></strong>: <strong><code>α = −53.13° (or 306.87°)</code></strong>, <strong><code>r = √(3² + (−4)²) = 5</code></strong>, <strong><code>l = 7</code></strong>.",
      "answerAr": "المعادلات: <code>r cos α = 3</code>، <code>r sin α = −4</code>، <code>l = 7</code>. بما أن <code>r &gt; 0</code> دائماً: <code>tan α &lt; 0</code> (الربع 2 أو 4) و<code>sin α &lt; 0</code> (الربع 3 أو 4) ← التقاطع هو <strong>الربع الرابع (Q4)</strong>: <code>α = −53.13°</code> (أو <code>306.87°</code>)، <code>r = 5</code>، <code>l = 7</code>.",
      "level": "medium"
    },
    {
      "id": "rec-lec4-sph-2branch",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 4 Recording · Spherical 2-Branch IK",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "marks": "High-Yield",
      "freq": "Exam Classic (See Final 2026 Q4)",
      "shortLabel": "Spherical IK to (3, 4, 7) — Complete 2-Branch Solution",
      "question": "Given the Spherical robot matrix <code>T<sub>sph</sub>(r, β, γ)</code> (GIVEN in exams), solve for <strong>ALL valid joint parameter sets <code>(r, β, γ)</code></strong> to reach target <strong><code>(3, 4, 7)</code></strong>. State the 3 conditions under which a branch is rejected.",
      "questionAr": "بمعلومية مصفوفة الروبوت الكروي المعطاة (Given)، أوجد جميع الحلول الممكنة (الفرعين) للوصول للنقطة (3, 4, 7)، واذكر الشروط الـ 3 التي يُرفض عندها أي فرع.",
      "answer": "Equations: <code>r sinβ cosγ = 3</code>, <code>r sinβ sinγ = 4</code>, <code>r cosβ = 7</code>.<br>• Divide Eq.2/Eq.1: <code>tan γ = 4/3 &gt; 0 ⇒ γ ∈ Q1 (53.13°)</code> OR <code>γ ∈ Q3 (233.13°)</code>. We MUST solve BOTH branches!<br>• <strong>Branch 1 (<code>γ = 53.13°</code>, Q1):</strong> <code>sinγ = +0.8 ⇒ r sinβ = 4/0.8 = +5 &gt; 0</code>. With <code>r &gt; 0</code>: <code>sinβ &gt; 0</code> (Q1,Q2) ∩ <code>cosβ &gt; 0</code> (Q1,Q4) ⇒ <code>β ∈ Q1</code>: <code>tanβ = 5/7 ⇒ β = <strong>35.54°</strong></code>, <code>r = √(3²+4²+7²) = √74 ≈ <strong>8.602</strong></code>.<br>• <strong>Branch 2 (<code>γ = 233.13°</code>, Q3):</strong> <code>sinγ = −0.8 ⇒ r sinβ = 4/(−0.8) = −5 &lt; 0</code>. With <code>r &gt; 0</code>: <code>sinβ &lt; 0</code> (Q3,Q4) ∩ <code>cosβ &gt; 0</code> (Q1,Q4) ⇒ <code>β ∈ Q4</code>: <code>β = <strong>−35.54° (324.46°)</strong></code>, <code>r = <strong>8.602</strong></code>.<br>• <strong>Both branches are valid!</strong> Reject a branch ONLY if it yields: (1) <code>r &lt; 0</code>, (2) complex/imaginary <code>r</code>, or (3) algebraic contradiction (e.g. <code>1 = 2</code>).",
      "answerAr": "بقسمة المعادلة 2 على 1: <code>tan γ = 4/3</code> ← فرعان! <strong>الفرع الأول (Q1):</strong> <code>γ=53.13°, β=35.54°, r=8.602</code>. <strong>الفرع الثاني (Q3):</strong> <code>γ=233.13°, β=−35.54° (324.46°), r=8.602</code>. كلا الفرعين مقبولان، ولا يُرفض فرع إلا إذا أعطى <code>r&lt;0</code> أو جذراً تخيلياً أو تناقضاً رياضياً.",
      "level": "hard"
    },
    {
      "id": "rec-lec4-rpy-euler",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 4 Recording · RPY, Euler & Cartesian",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Theory / Short Answer",
      "marks": "High-Yield",
      "shortLabel": "RPY vs. Euler Order, Zero 4th Column & Non-Origin Cartesian Start",
      "question": "A) Compare the axis sequence &amp; multiplication order of <strong>RPY</strong> vs. <strong>Euler</strong> angles.<br>B) Why is the 4th column of <code>T<sub>RPY</sub></code> always <code>[0, 0, 0, 1]<sup>T</sup></code>?<br>C) How do you combine a Spherical arm with an RPY wrist?<br>D) A Cartesian robot starts at <code>(2, 3, 4)</code> and must move to <code>(5, 6, 7)</code>. What are the required joint displacements?",
      "questionAr": "(أ) قارن بين ترتيب محاور RPY و Euler ونوع الضرب. (ب) لماذا العمود الرابع في RPY دائماً [0,0,0,1]ᵀ؟ (ج) كيف ندمج ذراعاً كروياً مع معصم RPY؟ (د) روبوت ديكارتي يبدأ عند (2,3,4) ويُطلب منه (5,6,7) — ما الإزاحات المطلوبة؟",
      "answer": "<strong>(A)</strong> Both are <strong>moving-frame post-multiplied</strong>: <strong>RPY</strong> = reverse order <strong><code>a → o → n</code></strong> (<code>Rot(a,φ<sub>a</sub>)·Rot(o,φ<sub>o</sub>)·Rot(n,φ<sub>n</sub>)</code>); <strong>Euler</strong> = <strong><code>a → o → a</code></strong>. (Both matrices are GIVEN in exams; 3 arms × 2 wrists = <strong>6</strong> classic configurations).<br><strong>(B)</strong> All 3 rotations occur around the hand's local moving axes, spinning the hand <strong>in place</strong> with zero origin translation.<br><strong>(C)</strong> Post-multiply: <strong><code>T<sub>total</sub> = T<sub>sph</sub> · T<sub>RPY</sub></code></strong>.<br><strong>(D)</strong> Displacement = target − current = <strong><code>(5−2, 6−3, 7−4) = (3, 3, 3)</code></strong>.",
      "answerAr": "<strong>(أ)</strong> كلاهما ضرب Post حول المحاور المتحركة: <strong>RPY</strong> بترتيب معكوس <code>a→o→n</code> و<strong>Euler</strong> بترتيب <code>a→o→a</code> (وكلاهما معطى Given في الامتحان).<br><strong>(ب)</strong> لأن الدورانات حول المحاور المحلية تدور اليد في مكانها بدون إزاحة.<br><strong>(ج)</strong> <code>T<sub>total</sub> = T<sub>sph</sub> · T<sub>RPY</sub></code>.<br><strong>(د)</strong> الإزاحة = الهدف − البداية = <code>(3, 3, 3)</code>.",
      "level": "medium"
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
      "level": "medium"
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
      "level": "trap"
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
      "level": "medium"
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
      "level": "trap"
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
      "level": "medium"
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
      "level": "trap"
    },
    {
      "id": "rec-lec7-rules",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 7–8 Recordings · D-H Exam Policy",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "marks": "Critical Exam Rules",
      "freq": "Guaranteed on Final",
      "shortLabel": "D-H Grading Rule (No Drawing=0), Follow-Through, 4 Common Normals & Self-Check",
      "question": "Summarize Dr. Tarek's 5 golden D-H exam rules from Lectures 7 &amp; 8:<br>1) What is specifically asked on the Final Exam for D-H, and what score does a table WITHOUT frame drawing receive?<br>2) How does <strong>follow-through grading (التصحيح التتابعي)</strong> work?<br>3) What is the instant <strong>completeness self-check</strong>?<br>4) List the <strong>4 geometric cases</strong> for choosing Common Normal <code>X<sub>i</sub></code>.<br>5) Are D-H matrices pre- or post-multiplied, and why is <code>Y</code> never used?",
      "questionAr": "لخّص قواعد د. طارق الذهبية الـ 5 في D-H: (1) المطلوب في الفاينال وحكم الجدول بدون رسم؟ (2) التصحيح التتابعي؟ (3) اختبار التأكد الفوري؟ (4) الحالات الـ 4 للعمودي المشترك X_i؟ (5) نوع الضرب ولماذا لا نستخدم محور Y؟",
      "answer": "1. Final asks for <strong>Frame Drawing + D-H Table («الرسمة والجدول»)</strong>. A table without drawing gets <strong>ZERO (صفر)</strong>!<br>2. <strong>Follow-Through Credit:</strong> An error on an axis loses marks <em>once</em> on the drawing; if your table matches YOUR drawing accurately, you get full marks on the table.<br>3. <strong>Completeness Self-Check:</strong> EVERY internal link constant and EVERY DOF joint variable MUST appear in the table (external base offsets like <code>l<sub>1</sub>,l<sub>2</sub>,l<sub>3</sub></code> or <code>d<sub>1</sub></code> belong to <code><sup>U</sup>T<sub>0</sub></code>).<br>4. <strong>4 Cases for <code>X<sub>i</sub></code>:</strong> (a) <em>Parallel</em> → pick along link intersecting <code>X<sub>i−1</sub></code> (<code>d=0</code>); (b) <em>Coincident</em> → pick parallel at zero pose; (c) <em>Intersecting</em> → cross product via RHR; (d) <em>Skew</em> → 1 unique shortest common normal.<br>5. <strong>POST-MULTIPLIED</strong> (joint frames are moving frames); <code>Y</code> is uniquely fixed by default (<code>Y = Z × X</code>).",
      "answerAr": "1) المطلوب «الرسمة والجدول»، والجدول بدون رسم = <strong>صفر</strong>. 2) التصحيح التتابعي: الجدول يُصحح بناءً على رسمتك. 3) كل ثابت داخلي وكل متغير مفصل لازم يظهر في الجدول. 4) حالات <code>X<sub>i</sub></code>: متوازيين (تقاطع مع السابق لتصفير d)، منطبقين، متقاطعين (ضرب اتجاهي)، متخالفين (أقصر قاطع وحيد). 5) الضرب <strong>Post</strong> ومحور Y محدد تلقائياً.",
      "level": "trap"
    },
    {
      "id": "rec-lec7-ex3",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 7 Recording · Board Ex. 3 & Task 1",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "marks": "High-Yield",
      "shortLabel": "3-DOF RRR Axial Twist (90° + θ₂ Offset) & Prismatic Task 1 Variation",
      "question": "A 3-DOF robot (Dr. Tarek Smartboard Slide 14 · Example 2) has 2 planar rotary joints (<code>θ<sub>1</sub>, θ<sub>2</sub></code> with link <code>a<sub>1</sub></code>) plus a 3rd axial-twist rotary joint (<code>θ<sub>3</sub></code>) rotating around the last link of total length <code>d<sub>3</sub></code> (split at Joint 2 into constant <code>d<sub>4</sub></code> + <code>d<sub>3</sub>−d<sub>4</sub></code>).<br><strong>A)</strong> Assign D-H frames (with the 6 side comments) and build the D-H table showing why <code>90° + θ<sub>2</sub></code> appears.<br><strong>B) Task 1 Modification (Joint 2 ⇒ Prismatic!):</strong> How do the table &amp; variables change if Joint 2 is changed from <strong>Rotary (<code>θ<sub>3</sub></code>)</strong> to <strong>Prismatic</strong> (linear horizontal motion, making <code>d<sub>3</sub></code> variable while <code>d<sub>4</sub></code> stays constant)?",
      "questionAr": "مثال سبورة د. طارق (سلايد 14 · Example 2): روبوت 3-DOF بمفصلين دورانيين (θ1, θ2 وطول a1) ومفصل ثالث دوراني محوري (θ3 بطول كلي d3 مقسوم إلى d4 و d3−d4). (أ) ارسم المحاور واكتب جدول D-H موضحاً سبب 90°+θ2. (ب) تعديل الدكتور (Task 1 — تغيير Joint 2 من Rotary إلى Prismatic): ماذا يتغير في الجدول والمتغيرات؟",
      "answer": "<strong>(A) Original Lecture Example (Joint 2 Rotary <code>θ<sub>3</sub></code>):</strong> Draw the <strong>zero pose</strong> (arm stretched flat, <code>θ<sub>2</sub>=0</code>): <code>X<sub>1</sub> ⊥ X<sub>2</sub></code> ⇒ built-in <strong>+90°</strong> offset (<code>θ<sub>1–2</sub> = 90° + θ<sub>2</sub></code>). Write the 6 board comments (<code>Z<sub>0</sub>⊥a<sub>1</sub></code>, <code>Z<sub>1</sub>∥Z<sub>0</sub></code>, <code>Z<sub>2</sub>≡d<sub>3</sub></code>, <code>Z<sub>H</sub>≡Z<sub>2</sub></code>, <code>X<sub>2</sub>⊥d<sub>3</sub></code>, <code>X<sub>H</sub>∥X<sub>2</sub> @ θ<sub>3</sub>=0</code>).<div class=\"diagram-box\" style=\"margin:10px 0;\"><svg viewBox=\"0 0 740 355\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Dr. Tarek Smartboard Slide 14 Example 2 3-DOF RRR Axial Twist D-H Solution\">\n  <defs>\n    <marker id=\"azs14\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"axs14\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"avs14\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"aus14\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .ts14{font:700 12px Inter,sans-serif;fill:currentColor}\n    .ss14{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .zs14{font:700 12.5px Inter,sans-serif;fill:#2563eb}\n    .xs14{font:700 12.5px Inter,sans-serif;fill:#0d9488}\n    .vs14{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .rs14{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .arms14{fill:rgba(59,130,246,.12);stroke:#334155;stroke-width:1.9}\n    .cards14{fill:rgba(100,116,139,.07);stroke:rgba(100,116,139,.28);stroke-width:1.4;rx:10}\n  </style>\n\n  <!-- Title -->\n  <text x=\"16\" y=\"22\" class=\"ts14\" style=\"font-size:13.5px;\">Dr. Tarek Smartboard · Slide 14 (Example 2): 3-DOF RRR w/ Axial Twist θ₃</text>\n  <text x=\"16\" y=\"38\" class=\"ss14\">Exact Board Drawing + Top Zero-Pose Proof (90°+θ₂) + 6 Mandatory Side Comments</text>\n\n  <!-- Top Mini-Box: Zero-Pose Proof (arm stretched flat, theta2 = 0) -->\n  <rect x=\"16\" y=\"48\" width=\"446\" height=\"58\" rx=\"8\" fill=\"rgba(217,119,6,.08)\" stroke=\"rgba(217,119,6,.4)\" stroke-width=\"1.2\"/>\n  <text x=\"26\" y=\"65\" class=\"vs14\" style=\"font-size:11px;\">📐 Zero-Pose Proof (θ₂ = 0°, arm stretched flat) ⇒ Built-in +90° offset!</text>\n  <rect x=\"44\" y=\"78\" width=\"120\" height=\"12\" rx=\"6\" class=\"arms14\"/>\n  <rect x=\"164\" y=\"78\" width=\"136\" height=\"12\" rx=\"6\" class=\"arms14\"/>\n  <line x1=\"164\" y1=\"84\" x2=\"362\" y2=\"84\" stroke=\"#0d9488\" stroke-width=\"1.9\" marker-end=\"url(#axs14)\"/>\n  <text x=\"368\" y=\"88\" class=\"xs14\" style=\"font-size:11px;\">X₁</text>\n  <line x1=\"300\" y1=\"84\" x2=\"300\" y2=\"54\" stroke=\"#0d9488\" stroke-width=\"1.9\" marker-end=\"url(#axs14)\"/>\n  <path d=\"M300,74 L310,74 L310,84\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.4\"/>\n  <text x=\"310\" y=\"64\" class=\"xs14\" style=\"font-size:11px;\">X₂ (90° from X₁!)</text>\n\n  <!-- Universe Frame U -->\n  <g stroke=\"#64748b\" stroke-width=\"1.5\">\n    <line x1=\"68\" y1=\"160\" x2=\"118\" y2=\"160\" marker-end=\"url(#aus14)\"/>\n    <line x1=\"68\" y1=\"160\" x2=\"68\" y2=\"122\" marker-end=\"url(#aus14)\"/>\n    <line x1=\"68\" y1=\"160\" x2=\"46\" y2=\"180\" marker-end=\"url(#aus14)\"/>\n  </g>\n  <circle cx=\"130\" cy=\"160\" r=\"12\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n  <text x=\"130\" y=\"164\" text-anchor=\"middle\" class=\"ss14\" style=\"font-weight:700;\">X_U</text>\n\n  <!-- Joint Number Badges [0], [1], [2], H -->\n  <rect x=\"26\" y=\"250\" width=\"22\" height=\"22\" rx=\"4\" fill=\"rgba(37,99,235,.14)\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n  <text x=\"37\" y=\"265\" text-anchor=\"middle\" class=\"zs14\" style=\"font-size:11px;\">0</text>\n\n  <rect x=\"174\" y=\"122\" width=\"22\" height=\"22\" rx=\"4\" fill=\"rgba(37,99,235,.14)\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n  <text x=\"185\" y=\"137\" text-anchor=\"middle\" class=\"zs14\" style=\"font-size:11px;\">1</text>\n\n  <rect x=\"330\" y=\"122\" width=\"22\" height=\"22\" rx=\"4\" fill=\"rgba(37,99,235,.14)\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n  <text x=\"341\" y=\"137\" text-anchor=\"middle\" class=\"zs14\" style=\"font-size:11px;\">2</text>\n\n  <text x=\"404\" y=\"138\" text-anchor=\"middle\" class=\"ts14\">H</text>\n\n  <!-- Base Pedestal & Joint 0 (82, 268) -->\n  <rect x=\"68\" y=\"274\" width=\"28\" height=\"26\" rx=\"4\" class=\"arms14\"/>\n  <g transform=\"translate(82,268) rotate(-30)\">\n    <rect x=\"-10\" y=\"-11\" width=\"142\" height=\"22\" rx=\"11\" class=\"arms14\"/>\n  </g>\n  <text x=\"116\" y=\"220\" class=\"ts14\">a₁</text>\n  <!-- Dimension line for a1 -->\n  <line x1=\"72\" y1=\"242\" x2=\"178\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\" marker-start=\"url(#aus14)\" marker-end=\"url(#aus14)\"/>\n\n  <!-- Link 2 (horizontal, J1 at 196,202 to J2 at 340,202) -->\n  <rect x=\"190\" y=\"191\" width=\"150\" height=\"22\" rx=\"10\" class=\"arms14\"/>\n  <!-- Wrist Rod (J2 at 340,202 to H at 402,202) + C-Gripper -->\n  <rect x=\"340\" y=\"196\" width=\"60\" height=\"12\" rx=\"3\" fill=\"rgba(217,119,6,.18)\" stroke=\"#b45309\" stroke-width=\"1.6\"/>\n  <path d=\"M402,190 C414,190 417,198 417,202 C417,206 414,214 402,214\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n  <!-- Top Dimensions: d3 (total J1->H) and d4 (J1->J2) -->\n  <line x1=\"196\" y1=\"150\" x2=\"402\" y2=\"150\" stroke=\"#64748b\" stroke-width=\"1.5\" marker-start=\"url(#aus14)\" marker-end=\"url(#aus14)\"/>\n  <text x=\"299\" y=\"145\" text-anchor=\"middle\" class=\"ts14\">d₃ (total)</text>\n  <line x1=\"196\" y1=\"172\" x2=\"340\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\" marker-start=\"url(#avs14)\" marker-end=\"url(#avs14)\"/>\n  <text x=\"268\" y=\"168\" text-anchor=\"middle\" class=\"vs14\">d₄ (J1→J2)</text>\n\n  <!-- Joint 0 Axes: X0 right, Z0 out-of-page (tilted down-right per Dr. Tarek), theta1 -->\n  <line x1=\"82\" y1=\"268\" x2=\"180\" y2=\"268\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#axs14)\"/>\n  <text x=\"186\" y=\"272\" class=\"xs14\">X₀</text>\n  <line x1=\"82\" y1=\"268\" x2=\"148\" y2=\"332\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#azs14)\"/>\n  <text x=\"154\" y=\"340\" class=\"zs14\">Z₀</text>\n  <path d=\"M138,268 A56,56 0 0,0 130,240\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.9\" marker-end=\"url(#avs14)\"/>\n  <text x=\"144\" y=\"256\" class=\"vs14\">θ₁</text>\n  <circle cx=\"82\" cy=\"268\" r=\"4\" fill=\"#dc2626\"/>\n\n  <!-- Joint 1 Axes: Z1 || Z0, X1 along Link 1 extension, dashed X2 at Z1∩Z2 (Slide 15!) -->\n  <line x1=\"196\" y1=\"202\" x2=\"262\" y2=\"266\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#azs14)\"/>\n  <text x=\"268\" y=\"274\" class=\"zs14\">Z₁ (∥ Z₀)</text>\n  <line x1=\"196\" y1=\"202\" x2=\"278\" y2=\"155\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#axs14)\"/>\n  <text x=\"284\" y=\"156\" class=\"xs14\">X₁</text>\n  <!-- Dashed X2 at Joint 1 (Z1∩Z2 — Official Slide 15!) -->\n  <line x1=\"196\" y1=\"202\" x2=\"196\" y2=\"146\" stroke=\"#0d9488\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\" marker-end=\"url(#axs14)\"/>\n  <text x=\"146\" y=\"186\" class=\"ss14\" style=\"fill:#0d9488;\">X₂ (S15)</text>\n  <!-- theta2 arc -->\n  <path d=\"M242,175 A54,54 0 0,1 250,202\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.9\" marker-end=\"url(#avs14)\"/>\n  <text x=\"256\" y=\"190\" class=\"vs14\">θ₂</text>\n  <circle cx=\"196\" cy=\"202\" r=\"4\" fill=\"#dc2626\"/>\n\n  <!-- Joint 2 Axes: Solid X2 UP at Joint 2, Z2 == Z_H right, theta3 rotary + subtle prismatic Task 1 note -->\n  <line x1=\"340\" y1=\"202\" x2=\"340\" y2=\"144\" stroke=\"#0d9488\" stroke-width=\"2.3\" marker-end=\"url(#axs14)\"/>\n  <path d=\"M328,202 L328,190 L340,190\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.5\"/>\n  <text x=\"348\" y=\"160\" class=\"xs14\">X₂</text>\n  <circle cx=\"340\" cy=\"202\" r=\"3.5\" fill=\"#dc2626\"/>\n\n  <!-- X_H UP at Hand H -->\n  <line x1=\"402\" y1=\"202\" x2=\"402\" y2=\"146\" stroke=\"#0d9488\" stroke-width=\"2.3\" marker-end=\"url(#axs14)\"/>\n  <text x=\"410\" y=\"160\" class=\"xs14\">X_H</text>\n\n  <!-- Z2 == Z_H straight right -->\n  <line x1=\"340\" y1=\"202\" x2=\"462\" y2=\"202\" stroke=\"#2563eb\" stroke-width=\"2.6\" marker-end=\"url(#azs14)\"/>\n  <text x=\"434\" y=\"222\" text-anchor=\"middle\" class=\"zs14\">Z₂ ≡ Z_H</text>\n\n  <!-- Rotary theta3 arrow + Dr. Tarek's sketched Prismatic Task 1 arrow below -->\n  <path d=\"M368,186 A8,18 0 1,1 368,218\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#avs14)\"/>\n  <text x=\"372\" y=\"182\" class=\"vs14\">θ₃ (R)</text>\n  <line x1=\"354\" y1=\"234\" x2=\"394\" y2=\"234\" stroke=\"#dc2626\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-end=\"url(#aus14)\"/>\n  <text x=\"374\" y=\"248\" text-anchor=\"middle\" class=\"rs14\" style=\"font-size:10px;\">Task 1: Change to P!</text>\n\n  <!-- Right-Side Info Panel -->\n  <rect x=\"478\" y=\"48\" width=\"248\" height=\"296\" class=\"cards14\"/>\n\n  <!-- 6 Mandatory Side Comments -->\n  <text x=\"492\" y=\"70\" class=\"ts14\" style=\"fill:#2563eb;\">✍️ 6 Mandatory Board Comments:</text>\n  <rect x=\"490\" y=\"78\" width=\"224\" height=\"66\" rx=\"8\" fill=\"rgba(37,99,235,.07)\" stroke=\"rgba(37,99,235,.28)\" stroke-width=\"1.2\"/>\n  <text x=\"502\" y=\"96\" class=\"ts14\" style=\"font-size:11px;\">Z₀ ⊥ a₁     ·     Z₁ ∥ Z₀</text>\n  <text x=\"502\" y=\"114\" class=\"ts14\" style=\"font-size:11px;\">Z₂ ≡ d₃     ·     Z_H ≡ Z₂</text>\n  <text x=\"502\" y=\"132\" class=\"rs14\" style=\"font-size:11px;\">X₂ ⊥ d₃     ·     X_H ∥ X₂ @ θ₃=0</text>\n\n  <!-- Smartboard Table (Solid X2 at Joint 2) -->\n  <text x=\"492\" y=\"164\" class=\"vs14\">📋 Smartboard Table (X₂ at [2]):</text>\n  <rect x=\"490\" y=\"172\" width=\"224\" height=\"72\" rx=\"8\" fill=\"rgba(217,119,6,.09)\" stroke=\"rgba(217,119,6,.38)\" stroke-width=\"1.2\"/>\n  <text x=\"500\" y=\"189\" class=\"ss14\" style=\"font-weight:700;\">Link  |    θ    |    d    |  a  |  α</text>\n  <text x=\"500\" y=\"205\" class=\"ts14\" style=\"font-size:11px;\">0–1   |   θ₁    |    0    | a₁  |  0°</text>\n  <text x=\"500\" y=\"221\" class=\"ts14\" style=\"font-size:11px;\">1–2   | 90°+θ₂  |   d₄    |  0  | 90°</text>\n  <text x=\"500\" y=\"237\" class=\"ts14\" style=\"font-size:11px;\">2–H   |   θ₃    | d₃ − d₄ |  0  |  0°</text>\n\n  <!-- Task 1: Joint 2 => Prismatic + Slide 15 Standard -->\n  <rect x=\"490\" y=\"252\" width=\"224\" height=\"84\" rx=\"8\" fill=\"rgba(13,148,136,.09)\" stroke=\"rgba(13,148,136,.42)\" stroke-width=\"1.3\"/>\n  <text x=\"500\" y=\"269\" class=\"xs14\" style=\"font-size:10.8px;\">★ Task 1 (Joint 2 ⇒ Prismatic!):</text>\n  <text x=\"500\" y=\"285\" class=\"rs14\" style=\"font-size:10.8px;\">2–H: θ = 0° (X₂∥X_H always!)</text>\n  <text x=\"500\" y=\"301\" class=\"ts14\" style=\"font-size:10.6px;\">d = d₃−d₄ (VAR! d₄ const) · vars: θ₁,θ₂,d₃</text>\n  <text x=\"500\" y=\"317\" class=\"ss14\" style=\"font-size:10px;\">Slide 15 (X₂@Z₁∩Z₂): 1–2 d=0 | 2–H d=d₃(var)</text>\n  <text x=\"500\" y=\"330\" class=\"ss14\" style=\"font-size:9.8px;\">(Drawing + Table ONLY — no A₁A₂A₃ multiply!)</text>\n</svg></div><strong>(B) Before (Rotary <code>θ<sub>3</sub></code>) vs. After (Task 1: Joint 2 ⇒ Prismatic!):</strong><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d (Board @ J2 / Slide 15 @ Z₁∩Z₂)</th><th>a</th><th>α</th><th>Status</th></tr></thead><tbody><tr><td>0 → 1</td><td><strong>θ<sub>1</sub></strong> (var)</td><td>0</td><td>a<sub>1</sub></td><td>0°</td><td>Unchanged</td></tr><tr><td>1 → 2</td><td><strong>θ<sub>2</sub> + 90°</strong> (var)</td><td><code>d<sub>4</sub></code> (const) / <em><code>0</code> (Slide 15)</em></td><td>0</td><td>+90°</td><td>Unchanged (<code>Z<sub>1</sub>∩Z<sub>2</sub></code> at Joint 1)</td></tr><tr><td>2 → H <em>(Original Rotary)</em></td><td><strong>θ<sub>3</sub></strong> (var)</td><td><code>d<sub>3</sub> − d<sub>4</sub></code> (<strong>const</strong>) / <em><code>d<sub>3</sub></code> (const)</em></td><td>0</td><td>0°</td><td>Vars: <code>θ<sub>1</sub>, θ<sub>2</sub>, θ<sub>3</sub></code></td></tr><tr><td><strong>2 → H (Modified Prismatic!)</strong></td><td><strong>0° (const!)</strong></td><td><strong><code>d<sub>3</sub> − d<sub>4</sub></code> (VAR!)</strong> / <em><code>d<sub>3</sub></code> (VAR!)</em></td><td>0</td><td>0°</td><td><strong>Vars: <code>θ<sub>1</sub>, θ<sub>2</sub>, d<sub>3</sub></code></strong> (<code>X<sub>2</sub> ∥ X<sub>H</sub></code> in ALL poses!)</td></tr></tbody></table></div><strong>Why?</strong> Because Joint 2 is now <strong>Prismatic</strong>, it slides horizontally along <code>Z<sub>2</sub></code> without rotating ⇒ <code>X<sub>2</sub> ∥ X<sub>H</sub></code> in <strong>every pose</strong> (<code>θ = 0°</code> constant, no <code>θ<sub>3</sub></code>!), <code>d<sub>4</sub></code> remains constant, and <strong><code>d<sub>3</sub> − d<sub>4</sub></code> becomes a variable</strong> (whereas in the original lecture example it was constant!).",
      "answerAr": "<strong>ملخص التعديل بعد تحويل Joint 2 إلى Prismatic:</strong><br>1) المفصل 2 مش هيلف — هيتحرك حركة خطية أفقية على محور <code>Z<sub>2</sub></code>.<br>2) إذن <strong><code>X<sub>2</sub> ∥ X<sub>H</sub></code> في جميع الأوضاع</strong> ← الزاوية <code>θ</code> في صف <code>2–H</code> أصبحت <strong>ثابتة بصفر (`0°`)</strong> بدل <code>θ<sub>3</sub></code>.<br>3) بينما <code>d<sub>4</sub></code> تظل <strong>قيمة ثابتة</strong>، تصبح <strong><code>d<sub>3</sub> − d<sub>4</sub></code> متغيرة (VAR)</strong> بعد ما كانت ثابتة في مثال المحاضرة ← والمتغيرات الـ 3 للروبوت هي <strong><code>θ<sub>1</sub>, θ<sub>2</sub>, d<sub>3</sub></code></strong> (وفي معيار سلايد 15 بوضع <code>X<sub>2</sub></code> عند <code>Z<sub>1</sub>∩Z<sub>2</sub></code>: صف <code>1–2</code> فيه <code>d=0</code> وصف <code>2–H</code> فيه <code>d = d<sub>3</sub></code> متغير).",
      "level": "hard"
    },
    {
      "id": "rec-lec8-pr218",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 7 (Solving Session) Recording · Ch. 2 Pr. 2.18",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "marks": "Lecture 8 Board Problem",
      "freq": "Solved Live by Dr. Tarek",
      "shortLabel": "Pr. 2.18: 3-DOF Wall-Painting Cylindrical (RPP) Robot D-H",
      "question": "<strong>Textbook Pr. 2.18 (Solved in Lecture 8 Audio 00:48–19:22):</strong> A 3-DOF wall-painting RPP robot has base rotary <code>θ<sub>0</sub></code>, vertical prismatic <code>l<sub>4</sub></code>, horizontal skew arm offset by <code>l<sub>5</sub></code> with prismatic stroke <code>l<sub>6</sub></code>, given <code>x<sub>H</sub></code> pointing downward, and Universe-to-base offsets <code>l<sub>1</sub>, l<sub>2</sub>, l<sub>3</sub></code>.<br>Assign D-H frames, fill the exact D-H table, and explain where <code>l<sub>1</sub>, l<sub>2</sub>, l<sub>3</sub></code> go.",
      "questionAr": "مسألة الكتاب Pr. 2.18 (المحلولة في ريكورد م8): روبوت دهان حوائط RPP بمفصل دوراني θ0 وخطي رأسي l4 وذراع أفقي متخالف بمسافة l5 وشوط l6 مع x_H لأسفل وإزاحات قاعدة l1, l2, l3 — اكتب جدول D-H وأين تذهب l1, l2, l3؟",
      "answer": "<strong>Frames:</strong> <code>z<sub>0</sub>, z<sub>1</sub></code> coincident UP; <code>z<sub>2</sub> = z<sub>H</sub></code> horizontal outward (<code>z<sub>1</sub>, z<sub>2</sub></code> skew by <code>l<sub>5</sub></code>). <code>x<sub>0</sub> ∥ x<sub>U</sub></code>; <code>x<sub>1</sub> ∥ x<sub>0</sub> at θ<sub>0</sub>=0</code>; <code>x<sub>2</sub></code> collinear with <code>x<sub>1</sub></code> forever; <code>x<sub>H</sub></code> given downward (+90° from <code>x<sub>2</sub></code> about <code>z<sub>2</sub></code>).<div class=\"diagram-box\" style=\"margin:10px 0;\"><svg viewBox=\"0 0 740 340\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pr. 2.18 3-DOF Wall-Painting Cylindrical RPP Robot D-H Frames\">\n  <defs>\n    <marker id=\"az218\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"ax218\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"av218\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"ar218\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"au218\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .t218{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s218{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .z218{font:700 12.5px Inter,sans-serif;fill:#2563eb}\n    .x218{font:700 12.5px Inter,sans-serif;fill:#0d9488}\n    .v218{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .r218{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .body218{fill:rgba(59,130,246,.11);stroke:#475569;stroke-width:1.8}\n    .blk218{fill:rgba(13,148,136,.13);stroke:#0f766e;stroke-width:1.8}\n    .card218{fill:rgba(100,116,139,.07);stroke:rgba(100,116,139,.28);stroke-width:1.4;rx:10}\n  </style>\n\n  <!-- Title Bar -->\n  <text x=\"16\" y=\"22\" class=\"t218\" style=\"font-size:13.5px;\">Pr. 2.18 · 3-DOF Wall-Painting RPP Robot (Skew Block Offset l₅)</text>\n  <text x=\"16\" y=\"38\" class=\"s218\">Z₀ ≡ Z₁ (UP)  ·  Z₁, Z₂ Skew by l₅ (α = −90°)  ·  X₂ collinear with X₁  ·  X_H given DOWN (θ = +90°)</text>\n\n  <!-- Base plate & Universe frame -->\n  <polygon points=\"88,288 188,262 248,282 148,308\" fill=\"rgba(100,116,139,.12)\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <!-- Universe Frame U -->\n  <g stroke=\"#64748b\" stroke-width=\"1.6\">\n    <line x1=\"68\" y1=\"294\" x2=\"68\" y2=\"254\" marker-end=\"url(#au218)\"/>\n    <line x1=\"68\" y1=\"294\" x2=\"108\" y2=\"306\" marker-end=\"url(#au218)\"/>\n    <line x1=\"68\" y1=\"294\" x2=\"100\" y2=\"274\" marker-end=\"url(#au218)\"/>\n  </g>\n  <text x=\"54\" y=\"254\" class=\"s218\">Z_U</text>\n  <text x=\"110\" y=\"314\" class=\"s218\">X_U</text>\n  <text x=\"102\" y=\"274\" class=\"s218\">Y_U</text>\n  <text x=\"16\" y=\"328\" class=\"s218\">Base offsets l₁, l₂, l₃ → in ᵁT₀ (outside D-H table)</text>\n\n  <!-- Vertical Rotary Column (Joint 0) -->\n  <rect x=\"154\" y=\"96\" width=\"28\" height=\"186\" rx=\"4\" class=\"body218\"/>\n  <ellipse cx=\"168\" cy=\"96\" rx=\"14\" ry=\"5\" fill=\"rgba(59,130,246,.22)\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n  <ellipse cx=\"168\" cy=\"282\" rx=\"16\" ry=\"6\" fill=\"rgba(59,130,246,.20)\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n\n  <!-- Rotary arrow theta_0 -->\n  <path d=\"M142,256 A28,10 0 1,0 194,256\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#av218)\"/>\n  <text x=\"200\" y=\"260\" class=\"v218\">θ₀ (R)</text>\n\n  <!-- Z0 == Z1 vertical UP -->\n  <line x1=\"168\" y1=\"282\" x2=\"168\" y2=\"54\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#az218)\"/>\n  <text x=\"176\" y=\"66\" class=\"z218\">Z₀ ≡ Z₁</text>\n\n  <!-- X0 parallel to X_U at base -->\n  <line x1=\"168\" y1=\"278\" x2=\"292\" y2=\"314\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax218)\"/>\n  <text x=\"298\" y=\"318\" class=\"x218\">X₀ (∥ X_U)</text>\n\n  <!-- Sliding Block (Joint 1) -->\n  <polygon points=\"140,162 196,148 228,160 172,174\" class=\"blk218\"/>\n  <polygon points=\"140,162 172,174 172,208 140,196\" class=\"blk218\"/>\n  <polygon points=\"172,174 228,160 228,194 172,208\" class=\"blk218\"/>\n  <text x=\"100\" y=\"182\" class=\"s218\">Block</text>\n  <text x=\"92\" y=\"195\" class=\"s218\">(Joint 1)</text>\n\n  <!-- Vertical slide l4 (Prismatic) -->\n  <line x1=\"126\" y1=\"276\" x2=\"126\" y2=\"180\" stroke=\"#d97706\" stroke-width=\"1.9\" stroke-dasharray=\"4 2\" marker-start=\"url(#av218)\" marker-end=\"url(#av218)\"/>\n  <text x=\"92\" y=\"232\" class=\"v218\">l₄ (P)</text>\n\n  <!-- Horizontal Skew Arm (Joint 2) mounted on front-right face of block (offset l5 along X1/X2) -->\n  <!-- Offset highlight line l5 between Z1 (168,180) and Z2 centerline (216,194) -->\n  <line x1=\"168\" y1=\"180\" x2=\"316\" y2=\"222\" stroke=\"#0d9488\" stroke-width=\"2.3\" marker-end=\"url(#ax218)\"/>\n  <circle cx=\"168\" cy=\"180\" r=\"3.5\" fill=\"#2563eb\"/>\n  <circle cx=\"216\" cy=\"194\" r=\"4\" fill=\"#dc2626\"/>\n  <line x1=\"168\" y1=\"180\" x2=\"216\" y2=\"194\" stroke=\"#dc2626\" stroke-width=\"3.2\"/>\n  <text x=\"180\" y=\"220\" class=\"r218\">l₅ (Skew!)</text>\n  <text x=\"322\" y=\"228\" class=\"x218\">X₁, X₂</text>\n  <text x=\"318\" y=\"242\" class=\"s218\">(X₂ ∥ X₁ forever)</text>\n\n  <!-- Horizontal Prismatic Rod along Z2 -->\n  <polygon points=\"205,190 326,120 335,134 214,204\" class=\"body218\"/>\n  <!-- Inner sliding rod -->\n  <polygon points=\"326,123 398,82 404,92 332,133\" fill=\"rgba(217,119,6,.18)\" stroke=\"#b45309\" stroke-width=\"1.6\"/>\n  <circle cx=\"401\" cy=\"87\" r=\"4\" fill=\"#2563eb\"/>\n  <text x=\"410\" y=\"84\" class=\"t218\">H</text>\n\n  <!-- Z2 == Z_H along horizontal rod -->\n  <line x1=\"216\" y1=\"194\" x2=\"438\" y2=\"66\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#az218)\"/>\n  <text x=\"424\" y=\"56\" class=\"z218\">Z₂ ≡ Z_H</text>\n\n  <!-- Stroke l6 (Prismatic) -->\n  <line x1=\"242\" y1=\"160\" x2=\"386\" y2=\"78\" stroke=\"#d97706\" stroke-width=\"1.9\" stroke-dasharray=\"4 2\" marker-start=\"url(#av218)\" marker-end=\"url(#av218)\"/>\n  <text x=\"292\" y=\"108\" class=\"v218\">l₆ (P var)</text>\n\n  <!-- X_H pointing DOWN from H -->\n  <line x1=\"401\" y1=\"87\" x2=\"401\" y2=\"152\" stroke=\"#0d9488\" stroke-width=\"2.3\" marker-end=\"url(#ax218)\"/>\n  <text x=\"408\" y=\"148\" class=\"x218\">X_H (given ↓)</text>\n  <text x=\"408\" y=\"162\" class=\"v218\">θ₂₋H = +90°</text>\n\n  <!-- Right-side Clean Summary Card -->\n  <rect x=\"486\" y=\"48\" width=\"240\" height=\"278\" class=\"card218\"/>\n  <text x=\"502\" y=\"72\" class=\"t218\" style=\"fill:#2563eb;\">📋 Exact Axis &amp; Parameter Map</text>\n\n  <text x=\"502\" y=\"96\" class=\"v218\">3 DOF Variables (3R/P → RPP):</text>\n  <text x=\"508\" y=\"114\" class=\"t218\">• θ₀ (Rotary) · l₄ (P) · l₆ (P)</text>\n\n  <text x=\"502\" y=\"138\" class=\"r218\">Internal Constant (Skew Block):</text>\n  <text x=\"508\" y=\"155\" class=\"t218\">• a₁₋₂ = l₅ (Z₁, Z₂ skew!)</text>\n\n  <text x=\"502\" y=\"179\" class=\"t218\" style=\"fill:#0d9488;\">Key Geometric Checks:</text>\n  <text x=\"508\" y=\"197\" class=\"s218\">• Z₀ ≡ Z₁ (coincident UP)</text>\n  <text x=\"508\" y=\"213\" class=\"s218\">• X₁ ∥ X₀ at θ₀ = 0°</text>\n  <text x=\"508\" y=\"229\" class=\"s218\">• RHR Z₁ → Z₂ about X₂: α = −90°</text>\n  <text x=\"508\" y=\"245\" class=\"s218\">• X₂ ∥ X₁ forever ⇒ θ₁₋₂ = 0°</text>\n  <text x=\"508\" y=\"261\" class=\"s218\">• X_H ↓ about Z₂ ⇒ θ₂₋H = +90°</text>\n\n  <rect x=\"498\" y=\"274\" width=\"216\" height=\"40\" rx=\"7\" fill=\"rgba(13,148,136,.12)\" stroke=\"#0d9488\" stroke-width=\"1.2\"/>\n  <text x=\"606\" y=\"291\" text-anchor=\"middle\" class=\"t218\" style=\"fill:#0d9488;font-size:11px;\">Exam Rule: Drawing + Table ONLY</text>\n  <text x=\"606\" y=\"306\" text-anchor=\"middle\" class=\"s218\" style=\"font-size:10px;\">(No 4×4 matrix multiplication needed)</text>\n</svg></div><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td><strong>θ<sub>0</sub></strong> (var)</td><td><strong>l<sub>4</sub></strong> (var)</td><td>0</td><td>0°</td></tr><tr><td>1 → 2</td><td>0°</td><td>0</td><td><strong>l<sub>5</sub></strong> (const)</td><td><strong>−90°</strong></td></tr><tr><td>2 → H</td><td><strong>+90°</strong> (const)</td><td><strong>l<sub>6</sub></strong> (var)</td><td>0</td><td>0°</td></tr></tbody></table></div><strong>Where are <code>l<sub>1</sub>, l<sub>2</sub>, l<sub>3</sub></code>?</strong> They are fixed base coordinates relative to the Universe frame ⇒ placed in <strong><code><sup>U</sup>T<sub>0</sub></code></strong>, so <code><sup>U</sup>T<sub>H</sub> = <sup>U</sup>T<sub>0</sub> · A<sub>1</sub> A<sub>2</sub> A<sub>3</sub></code> (in the Final Exam, Dr. Tarek only asks for the <strong>drawing + table</strong>, NOT multiplying the 4×4 matrices!).",
      "answerAr": "محاور <code>z<sub>0</sub>, z<sub>1</sub></code> منطبقة لأعلى و<code>z<sub>2</sub></code> أفقي متخالف بمسافة <code>l<sub>5</sub></code>، وبقاعدة اليد اليمنى <code>α = −90°</code>، وبسبب اتجاه <code>x<sub>H</sub></code> لأسفل تظهر <code>θ = +90°</code> ثابتة في الصف الأخير. أما <code>l<sub>1</sub>, l<sub>2</sub>, l<sub>3</sub></code> فتمثل موقع القاعدة في <code><sup>U</sup>T<sub>0</sub></code>.",
      "level": "hard"
    },
    {
      "id": "rec-lec8-pr219",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 7 (Solving Session) Videos · Ch. 2 Pr. 2.19",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "marks": "Lecture 8 Video Solution",
      "freq": "Solved on Smartboard",
      "shortLabel": "Pr. 2.19: 4-DOF SCARA (RRPR) with 2d₂ Stacked Offset & x₂∥x₃ Trap",
      "question": "<strong>Textbook Pr. 2.19 (Solved in Lecture 8 Smartboard Videos 1 &amp; 2):</strong> For the 4-DOF RRPR SCARA robot (rotary base <code>θ<sub>0</sub></code>, rotary elbow <code>θ<sub>1</sub></code>, stacked links <code>d<sub>3</sub>, d<sub>4</sub></code> with half-thickness <code>d<sub>2</sub></code>, vertical prismatic quill total height <code>d<sub>5</sub></code>, rotary wrist <code>θ<sub>3</sub></code>, base height <code>d<sub>1</sub></code>):<br>A) Why is the vertical offset between <code>x<sub>1</sub></code> and <code>x<sub>2</sub></code> equal to <strong><code>2d<sub>2</sub></code></strong> (not 0)?<br>B) Fill Dr. Tarek's exact 4-row D-H table and explain the <code>x<sub>2</sub> ∥ x<sub>3</sub></code> and <code>θ<sub>0</sub> vs. −90°</code> traps.",
      "questionAr": "مسألة Pr. 2.19 (فيديوهات السبورة في م8): روبوت SCARA رباعي درجات الحرية (RRPR). (أ) لماذا الإزاحة الرأسية بين x1 وx2 تساوي 2d2؟ (ب) اكتب الجدول الكامل من 4 صفوف مع توضيح فخ x2∥x3 وفخ θ0 مقابل −90°.",
      "answer": "<strong>(A) Video 1 Sketch:</strong> Link 2 sits <em>stacked on top of</em> Link 1 (not inside a clevis/forked slot), so their midlines are separated by <code>d<sub>2</sub> + d<sub>2</sub> = <strong>2d<sub>2</sub></strong></code>!<div class=\"diagram-box\" style=\"margin:10px 0;\"><svg viewBox=\"0 0 740 365\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pr. 2.19 4-DOF RRPR SCARA Robot D-H Frames and 2d2 Stacked Offset Sketch\">\n  <defs>\n    <marker id=\"az219\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"ax219\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"av219\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"ar219\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"au219\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .t219{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s219{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .z219{font:700 12.5px Inter,sans-serif;fill:#2563eb}\n    .x219{font:700 12.5px Inter,sans-serif;fill:#0d9488}\n    .v219{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .r219{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .l219{fill:rgba(59,130,246,.12);stroke:#475569;stroke-width:1.8}\n    .l2b219{fill:rgba(13,148,136,.13);stroke:#0f766e;stroke-width:1.8}\n    .card219{fill:rgba(100,116,139,.07);stroke:rgba(100,116,139,.28);stroke-width:1.4;rx:10}\n  </style>\n\n  <!-- Title -->\n  <text x=\"16\" y=\"22\" class=\"t219\" style=\"font-size:13.5px;\">Pr. 2.19 · 4-DOF SCARA (RRPR) Robot — Stacked 2d₂ Offset &amp; x₂ ∥ x₃ Trap</text>\n  <text x=\"16\" y=\"38\" class=\"s219\">Z₀, Z₁ UP  ·  Z₂ ≡ Z₃ ≡ Z_H DOWN (α₁₋₂ = 180°, α₂₋₃ = 0°)  ·  X₂ ∥ X₃ forever (θ₂₋₃ = 0°)</text>\n\n  <!-- Base Pedestal & Universe Frame -->\n  <ellipse cx=\"360\" cy=\"274\" rx=\"44\" ry=\"15\" fill=\"rgba(100,116,139,.14)\" stroke=\"#64748b\" stroke-width=\"1.6\"/>\n  <rect x=\"344\" y=\"160\" width=\"32\" height=\"114\" rx=\"3\" class=\"l219\"/>\n  <!-- Universe Frame U -->\n  <g stroke=\"#64748b\" stroke-width=\"1.5\">\n    <line x1=\"360\" y1=\"274\" x2=\"360\" y2=\"238\" marker-end=\"url(#au219)\"/>\n    <line x1=\"360\" y1=\"274\" x2=\"322\" y2=\"292\" marker-end=\"url(#au219)\"/>\n    <line x1=\"360\" y1=\"274\" x2=\"404\" y2=\"290\" marker-end=\"url(#au219)\"/>\n  </g>\n  <text x=\"366\" y=\"246\" class=\"s219\">Z_U</text>\n  <text x=\"304\" y=\"299\" class=\"s219\">X_U</text>\n  <text x=\"408\" y=\"295\" class=\"s219\">Y_U</text>\n  <!-- Base height d1 -->\n  <line x1=\"418\" y1=\"274\" x2=\"418\" y2=\"164\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\" marker-start=\"url(#au219)\" marker-end=\"url(#au219)\"/>\n  <text x=\"424\" y=\"222\" class=\"s219\">d₁</text>\n  <text x=\"424\" y=\"235\" class=\"s219\">(∈ ᵁT₀)</text>\n\n  <!-- Link 1 (d3) from Joint 0 (360,160) to Joint 1 (248,128) -->\n  <polygon points=\"366,146 254,114 242,138 354,170\" class=\"l219\"/>\n  <!-- Link 1 midline X1 -->\n  <line x1=\"360\" y1=\"158\" x2=\"188\" y2=\"108\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax219)\"/>\n  <text x=\"166\" y=\"106\" class=\"x219\">X₁</text>\n  <text x=\"294\" y=\"160\" class=\"s219\">L₁ (d₃)</text>\n\n  <!-- X0 parallel to X_U at Link 1 midline -->\n  <line x1=\"360\" y1=\"158\" x2=\"292\" y2=\"210\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax219)\"/>\n  <text x=\"272\" y=\"222\" class=\"x219\">X₀</text>\n  <text x=\"296\" y=\"226\" class=\"s219\">(∥ X_U)</text>\n\n  <!-- Joint 0: Z0 UP & theta0 -->\n  <line x1=\"360\" y1=\"164\" x2=\"360\" y2=\"56\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#az219)\"/>\n  <text x=\"368\" y=\"66\" class=\"z219\">Z₀</text>\n  <path d=\"M344,100 A18,7 0 1,0 376,100\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#av219)\"/>\n  <text x=\"382\" y=\"102\" class=\"v219\">θ₀ (var!)</text>\n\n  <!-- Link 2 (d4) STACKED ON TOP of Link 1 at Joint 1 (248,112) going to Joint 2 (138,162) -->\n  <polygon points=\"256,96 146,146 134,170 244,120\" class=\"l2b219\"/>\n  <text x=\"184\" y=\"144\" class=\"s219\">L₂ (d₄)</text>\n\n  <!-- 2d2 vertical step at Joint 1 -->\n  <line x1=\"264\" y1=\"128\" x2=\"264\" y2=\"108\" stroke=\"#dc2626\" stroke-width=\"2.6\"/>\n  <text x=\"272\" y=\"122\" class=\"r219\">2d₂!</text>\n\n  <!-- Joint 1: Z1 UP & theta1 -->\n  <line x1=\"248\" y1=\"130\" x2=\"248\" y2=\"56\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#az219)\"/>\n  <text x=\"256\" y=\"66\" class=\"z219\">Z₁</text>\n  <path d=\"M232,84 A18,7 0 1,0 264,84\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#av219)\"/>\n  <text x=\"268\" y=\"86\" class=\"v219\">θ₁</text>\n\n  <!-- Link 2 midline X2 -->\n  <line x1=\"248\" y1=\"108\" x2=\"54\" y2=\"196\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax219)\"/>\n  <text x=\"32\" y=\"202\" class=\"x219\">X₂</text>\n\n  <!-- Vertical Prismatic Quill (Joint 2) + Rotary Wrist (Joint 3) + Hand H -->\n  <rect x=\"130\" y=\"160\" width=\"16\" height=\"62\" rx=\"2\" class=\"l219\"/>\n  <rect x=\"134\" y=\"222\" width=\"8\" height=\"36\" rx=\"1\" fill=\"rgba(217,119,6,.22)\" stroke=\"#b45309\" stroke-width=\"1.5\"/>\n  <circle cx=\"138\" cy=\"258\" r=\"3.5\" fill=\"#2563eb\"/>\n  <text x=\"148\" y=\"264\" class=\"t219\">H</text>\n\n  <!-- Z2 == Z3 == Z_H pointing DOWN -->\n  <line x1=\"138\" y1=\"160\" x2=\"138\" y2=\"342\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#az219)\"/>\n  <text x=\"146\" y=\"336\" class=\"z219\">Z₂ ≡ Z₃ ≡ Z_H (↓)</text>\n\n  <!-- X3 parallel to X2 FOREVER -->\n  <line x1=\"138\" y1=\"222\" x2=\"54\" y2=\"260\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax219)\"/>\n  <text x=\"30\" y=\"266\" class=\"x219\">X₃</text>\n\n  <!-- X_H parallel to X3 at theta3=0 -->\n  <line x1=\"138\" y1=\"258\" x2=\"54\" y2=\"296\" stroke=\"#0d9488\" stroke-width=\"2.2\" marker-end=\"url(#ax219)\"/>\n  <text x=\"24\" y=\"302\" class=\"x219\">X_H</text>\n\n  <!-- Rotary arrow theta3 at Joint 3 -->\n  <path d=\"M123,238 A16,6 0 1,0 153,238\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" marker-end=\"url(#av219)\"/>\n  <text x=\"158\" y=\"242\" class=\"v219\">θ₃ (R)</text>\n\n  <!-- Quill Dimensions: d6 (X2 to X3), d5 - d6 (X3 to XH), total d5 -->\n  <line x1=\"176\" y1=\"160\" x2=\"176\" y2=\"222\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av219)\" marker-end=\"url(#av219)\"/>\n  <text x=\"184\" y=\"196\" class=\"v219\">d₆ (P var)</text>\n\n  <line x1=\"88\" y1=\"181\" x2=\"88\" y2=\"281\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-start=\"url(#au219)\" marker-end=\"url(#au219)\"/>\n  <text x=\"64\" y=\"232\" class=\"s219\" style=\"font-weight:700;\">d₅</text>\n  <text x=\"172\" y=\"284\" class=\"s219\">3→H: d = d₅ − d₆</text>\n\n  <!-- Right-Side Panel: Video 1 Side-View Sketch (2d2 vs Clevis) -->\n  <rect x=\"478\" y=\"48\" width=\"248\" height=\"304\" class=\"card219\"/>\n  <text x=\"492\" y=\"70\" class=\"t219\" style=\"fill:#2563eb;\">🧱 Video 1 Sketch: Why d = 2d₂?</text>\n\n  <!-- Case 1: Stacked Links (SCARA) -->\n  <rect x=\"492\" y=\"82\" width=\"220\" height=\"84\" rx=\"8\" fill=\"rgba(220,38,38,.06)\" stroke=\"rgba(220,38,38,.35)\" stroke-width=\"1.2\"/>\n  <text x=\"502\" y=\"99\" class=\"r219\">1) Stacked Links (SCARA) ⇒ d = 2d₂</text>\n  <!-- Bottom Link 1 -->\n  <rect x=\"514\" y=\"132\" width=\"96\" height=\"22\" rx=\"3\" class=\"l219\"/>\n  <line x1=\"504\" y1=\"143\" x2=\"620\" y2=\"143\" stroke=\"#0d9488\" stroke-width=\"1.3\" stroke-dasharray=\"4 2\"/>\n  <!-- Top Link 2 -->\n  <rect x=\"572\" y=\"110\" width=\"96\" height=\"22\" rx=\"3\" class=\"l2b219\"/>\n  <line x1=\"562\" y1=\"121\" x2=\"678\" y2=\"121\" stroke=\"#0d9488\" stroke-width=\"1.3\" stroke-dasharray=\"4 2\"/>\n  <!-- Joint Pin -->\n  <line x1=\"592\" y1=\"104\" x2=\"592\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <!-- 2d2 Arrow -->\n  <line x1=\"686\" y1=\"121\" x2=\"686\" y2=\"143\" stroke=\"#dc2626\" stroke-width=\"2\" marker-start=\"url(#ar219)\" marker-end=\"url(#ar219)\"/>\n  <text x=\"692\" y=\"136\" class=\"r219\">2d₂</text>\n\n  <!-- Case 2: Clevis / Forked Joint -->\n  <rect x=\"492\" y=\"176\" width=\"220\" height=\"72\" rx=\"8\" fill=\"rgba(13,148,136,.07)\" stroke=\"rgba(13,148,136,.35)\" stroke-width=\"1.2\"/>\n  <text x=\"502\" y=\"193\" class=\"t219\" style=\"fill:#0d9488;font-size:11px;\">2) Clevis / Forked Joint ⇒ d = 0</text>\n  <!-- Forked U-Link -->\n  <path d=\"M514,206 L594,206 L594,213 L576,213 L576,227 L594,227 L594,234 L514,234 Z\" class=\"l219\"/>\n  <!-- Inner Link 2 centered on same midline -->\n  <rect x=\"580\" y=\"214\" width=\"88\" height=\"12\" rx=\"2\" class=\"l2b219\"/>\n  <line x1=\"504\" y1=\"220\" x2=\"678\" y2=\"220\" stroke=\"#0d9488\" stroke-width=\"1.4\" stroke-dasharray=\"4 2\"/>\n  <line x1=\"588\" y1=\"201\" x2=\"588\" y2=\"239\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"684\" y=\"224\" class=\"x219\" style=\"font-size:11px;\">d=0</text>\n\n  <!-- Critical Exam Traps Summary -->\n  <text x=\"494\" y=\"270\" class=\"t219\" style=\"font-size:11.5px;\">⚡ 3 Exam Traps on Pr. 2.19:</text>\n  <text x=\"494\" y=\"288\" class=\"s219\">• Row 0→1: θ₀ (NOT −90° 3D trap!)</text>\n  <text x=\"494\" y=\"305\" class=\"s219\">• Row 2→3: θ = 0° (X₂ ∥ X₃ forever), d = d₆</text>\n  <text x=\"494\" y=\"322\" class=\"s219\">• Row 3→H: θ = θ₃, d = d₅ − d₆</text>\n  <text x=\"494\" y=\"339\" class=\"s219\">• Z₃ pointed ↓ along Z₂ ⇒ α = 0°</text>\n</svg></div><strong>(B) Exact Smartboard Table</strong> (with <code>d<sub>1</sub></code> in <code><sup>U</sup>T<sub>0</sub></code>, <code>z<sub>3</sub></code> pointed DOWN along <code>z<sub>2</sub>, z<sub>H</sub></code> to keep <code>α = 0°</code>, and variable quill stroke named <code>d<sub>6</sub></code>):<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td>0 → 1</td><td><strong>θ<sub>0</sub></strong> (var)</td><td>0</td><td>d<sub>3</sub></td><td>0°</td></tr><tr><td>1 → 2</td><td><strong>θ<sub>1</sub></strong> (var)</td><td><strong>2d<sub>2</sub></strong></td><td>d<sub>4</sub></td><td><strong>180°</strong></td></tr><tr><td>2 → 3</td><td><strong>0°</strong></td><td><strong>d<sub>6</sub></strong> (var)</td><td>0</td><td>0°</td></tr><tr><td>3 → H</td><td><strong>θ<sub>3</sub></strong> (var)</td><td><strong>d<sub>5</sub> − d<sub>6</sub></strong></td><td>0</td><td>0°</td></tr></tbody></table></div><strong>Traps:</strong> 1) Row <code>0→1</code> is <code>θ<sub>0</sub></code> (NEVER <code>−90°</code> — 3D snapshot illusion!). 2) Row <code>2→3</code> has <code>θ = 0°</code> (<code>x<sub>2</sub> ∥ x<sub>3</sub></code> forever because Joint 2 is prismatic and Joint 3 only moves what is AFTER it!) and <code>d = d<sub>6</sub></code> (NOT <code>d<sub>5</sub></code>!), so <code>d<sub>6</sub> + (d<sub>5</sub> − d<sub>6</sub>) = d<sub>5</sub></code>.",
      "answerAr": "<strong>(أ)</strong> لأن اللينك 2 متراكب فوق اللينك 1 فتكون المسافة بين منتصفيهما <code>d<sub>2</sub> + d<sub>2</sub> = 2d<sub>2</sub></code> (بعكس المفصل الشوكي حيث <code>d=0</code>).<br><strong>(ب)</strong> الصف الأول <code>θ<sub>0</sub></code> وليس <code>−90°</code>؛ الصف الثاني <code>2d<sub>2</sub></code> و<code>180°</code>؛ الصف الثالث <code>θ=0</code> لأن <code>x<sub>2</sub>∥x<sub>3</sub></code> دائماً والمفصل 3 يحرك ما بعده فقط!",
      "level": "trap"
    },
    {
      "id": "rec-lec8-pr220",
      "isComprehensiveBank": true,
      "source": "🎙️ Lec 7 Practice & Final 4/6/2017 Q2 · Ch. 2 Pr. 2.20",
      "examGroup": "🎙️ Doctor's Recording Bank (Lecs 1–7)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "marks": "Dr. Tarek Practice Problem",
      "shortLabel": "Pr. 2.20: 3-DOF Planar RPR Spraying Robot (Verified D-H Solution)",
      "question": "<strong>Textbook Pr. 2.20 (Chapter 2 p. 81 — left by Dr. Tarek for student hand practice):</strong> A special 3-DOF planar RPR spraying robot sits at horizontal distance <code>l<sub>1</sub></code> from Universe frame <code>(x<sub>U</sub>, y<sub>U</sub>, z<sub>U</sub>)</code>: rotary base joint 0 (<code>θ<sub>0</sub></code>), telescopic prismatic link 1 (variable <code>l<sub>2</sub></code>), rotary wrist joint 2 (<code>θ<sub>2</sub></code>), and spray nozzle of length <code>l<sub>3</sub></code> with given <code>z<sub>H</sub></code> along the nozzle and <code>x<sub>H</sub></code> perpendicular to the nozzle in the plane.<br>Assign frames, build the verified D-H table, and write <code><sup>U</sup>T<sub>H</sub></code>.",
      "questionAr": "مسألة Pr. 2.20 (صفحة 81 التي تركها د. طارق للتدريب): روبوت رش مستوي RPR يبعد l1 عن أصل الـ Universe بمفصل دوراني θ0 ثم خطي متغير l2 ثم دوراني θ2 وفوهة رش طولها l3 — عيّن المحاور واكتب جدول D-H ومعادلة U_T_H.",
      "answer": "<strong>💡 Zero-Pose Trick + Dr. Tarek's 3-Row Method (<code>0–1, 1–2, 2–H</code> — NO dummy Frame 3!):</strong> Redraw the bent robot <strong>stretched flat horizontally (<code>θ<sub>0</sub> = 0°, θ<sub>2</sub> = 0°</code>)</strong>. Base offset: <code><sup>U</sup>T<sub>0</sub> = Trans(l<sub>1</sub>, 0, 0)</code>.<br>• <strong>Frames (Dr. Tarek's standard rule — <code>Z<sub>H</sub> ∥ Z<sub>2</sub></code>):</strong> <code>Z<sub>0</sub></code> out of page (<code>∥ Z<sub>U</sub></code>), <code>X<sub>0</sub> ∥ X<sub>U</sub></code>; <code>Z<sub>1</sub></code> outward along telescoping arm <code>l<sub>2</sub></code>, <code>X<sub>1</sub> = Z<sub>0</sub> × Z<sub>1</sub></code> (UP in zero pose ⇒ <code>θ<sub>0</sub>+90°</code>, <code>α=+90°</code>); <code>Z<sub>2</sub></code> out of page at Joint 2, <code>X<sub>2</sub> ∥ X<sub>1</sub></code> forever (<code>d = l<sub>2</sub></code>, <code>α = −90°</code>); <code>Z<sub>H</sub> ∥ Z<sub>2</sub></code> out of page and <code>X<sub>H</sub></code> outward along nozzle <code>l<sub>3</sub></code> (rotate <code>X<sub>2</sub></code> by <code>θ<sub>2</sub> − 90°</code> to align with <code>X<sub>H</sub></code>, then <code>a = l<sub>3</sub></code>, <code>α = 0°</code>)!<div class=\"diagram-box\" style=\"margin:10px 0;\"><svg viewBox=\"0 0 740 420\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Final 4-6-2017 Q2 and Textbook Pr. 2.20 3-DOF Planar RPR Spraying Robot with Zero-Pose Redraw\">\n  <defs>\n    <marker id=\"az220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"ax220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n    <marker id=\"av220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#d97706\"/></marker>\n    <marker id=\"au220\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#64748b\"/></marker>\n  </defs>\n  <style>\n    .t220{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s220{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .z220{font:700 12px Inter,sans-serif;fill:#2563eb}\n    .x220{font:700 12px Inter,sans-serif;fill:#0d9488}\n    .v220{font:700 11.5px Inter,sans-serif;fill:#d97706}\n    .r220{font:700 11px Inter,sans-serif;fill:#dc2626}\n    .arm220{fill:rgba(59,130,246,.12);stroke:#334155;stroke-width:1.8}\n    .prm220{fill:rgba(217,119,6,.18);stroke:#b45309;stroke-width:1.6}\n    .box220{fill:rgba(100,116,139,.06);stroke:rgba(100,116,139,.26);stroke-width:1.3;rx:10}\n  </style>\n\n  <!-- Main Header -->\n  <text x=\"16\" y=\"21\" class=\"t220\" style=\"font-size:13.5px;\">Final 4/6/2017 · Q(2) [13 Marks] (= Pr. 2.20): 3-DOF Planar RPR Spraying Robot</text>\n  <text x=\"16\" y=\"36\" class=\"s220\">Dr. Tarek's 3-Row Method (0–1, 1–2, 2–H — NO Dummy Frame 3!) + Zero-Pose Redraw Trick</text>\n\n  <!-- TOP PANEL: Original Exam Bent Drawing -->\n  <rect x=\"14\" y=\"46\" width=\"712\" height=\"164\" class=\"box220\"/>\n  <text x=\"26\" y=\"64\" class=\"s220\" style=\"font-weight:700;\">1) Original Exam Figure (Bent Pose — l₁ base offset, l₂ prismatic var, l₃ nozzle const):</text>\n\n  <g stroke=\"#64748b\" stroke-width=\"1.5\">\n    <line x1=\"66\" y1=\"164\" x2=\"110\" y2=\"164\" marker-end=\"url(#au220)\"/>\n    <line x1=\"66\" y1=\"164\" x2=\"66\" y2=\"124\" marker-end=\"url(#au220)\"/>\n    <line x1=\"66\" y1=\"164\" x2=\"44\" y2=\"182\" marker-end=\"url(#au220)\"/>\n  </g>\n  <text x=\"114\" y=\"168\" class=\"s220\">X_U</text>\n  <text x=\"58\" y=\"118\" class=\"s220\">Y_U</text>\n  <text x=\"28\" y=\"192\" class=\"s220\">Z_U</text>\n\n  <line x1=\"148\" y1=\"130\" x2=\"148\" y2=\"188\" stroke=\"#475569\" stroke-width=\"2.2\"/>\n  <path d=\"M148,148 L210,148 A13,13 0 0,1 210,174 L148,174 Z\" class=\"arm220\"/>\n  <circle cx=\"210\" cy=\"161\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <line x1=\"66\" y1=\"196\" x2=\"210\" y2=\"196\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\" marker-start=\"url(#au220)\" marker-end=\"url(#au220)\"/>\n  <text x=\"138\" y=\"192\" text-anchor=\"middle\" class=\"s220\" style=\"font-weight:700;\">l₁ (∈ ᵁT₀)</text>\n\n  <g transform=\"translate(210,161) rotate(-23)\">\n    <rect x=\"10\" y=\"-10\" width=\"74\" height=\"20\" rx=\"3\" class=\"arm220\"/>\n    <rect x=\"84\" y=\"-5.5\" width=\"74\" height=\"11\" rx=\"2\" class=\"prm220\"/>\n    <line x1=\"64\" y1=\"0\" x2=\"106\" y2=\"0\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <line x1=\"4\" y1=\"22\" x2=\"154\" y2=\"22\" stroke=\"#d97706\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <text x=\"80\" y=\"36\" text-anchor=\"middle\" class=\"v220\" style=\"font-size:11px;\">l₂ (P var)</text>\n  </g>\n  <path d=\"M234,138 A24,24 0 0,1 234,180\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n  <text x=\"242\" y=\"136\" class=\"v220\" style=\"font-size:11px;\">θ₀</text>\n\n  <rect x=\"351\" y=\"76\" width=\"8\" height=\"24\" rx=\"2\" class=\"arm220\"/>\n  <circle cx=\"355\" cy=\"100\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <path d=\"M339,93 A18,10 0 0,1 371,93\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n  <text x=\"376\" y=\"106\" class=\"v220\" style=\"font-size:11px;\">θ₂</text>\n  <text x=\"376\" y=\"88\" class=\"s220\" style=\"font-weight:700;\">l₃ (const)</text>\n  <line x1=\"355\" y1=\"76\" x2=\"314\" y2=\"76\" stroke=\"#0d9488\" stroke-width=\"2.1\" marker-end=\"url(#ax220)\"/>\n  <text x=\"284\" y=\"80\" class=\"x220\" style=\"font-size:11.5px;\">X_H</text>\n  <line x1=\"355\" y1=\"76\" x2=\"355\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"2.1\" marker-end=\"url(#az220)\"/>\n  <text x=\"364\" y=\"64\" class=\"z220\" style=\"font-size:11.5px;\">Z_H</text>\n\n  <rect x=\"444\" y=\"74\" width=\"268\" height=\"122\" rx=\"8\" fill=\"rgba(217,119,6,.10)\" stroke=\"rgba(217,119,6,.42)\" stroke-width=\"1.3\"/>\n  <text x=\"456\" y=\"94\" class=\"v220\">💡 Zero-Pose Trick + Dr. Tarek's Rule:</text>\n  <text x=\"456\" y=\"114\" class=\"t220\" style=\"font-size:11px;\">1) Redraw STRETCHED FLAT (θ₀=0, θ₂=0)!</text>\n  <text x=\"456\" y=\"133\" class=\"x220\" style=\"font-size:11px;\">2) Stop at 2–H (3 DOF = 3 rows, NO Frame 3!)</text>\n  <text x=\"456\" y=\"151\" class=\"s220\">Set Z_H ∥ Z₂ (⊙ out of page) &amp; X_H along l₃</text>\n  <text x=\"456\" y=\"167\" class=\"s220\">⇒ Row 2–H: θ = θ₂−90°, d = 0, a = l₃, α = 0°!</text>\n  <text x=\"456\" y=\"184\" class=\"r220\" style=\"font-size:10px;\">(Niku manual's Frame 3 is only if Z_H forced along l₃)</text>\n\n  <!-- BOTTOM PANEL: ZERO POSE REDRAW (Dr. Tarek's 3-Row 0-1, 1-2, 2-H!) -->\n  <g transform=\"translate(0, 30)\">\n    <rect x=\"14\" y=\"190\" width=\"712\" height=\"190\" class=\"box220\" style=\"fill:rgba(13,148,136,.05);stroke:rgba(13,148,136,.35);\"/>\n    <text x=\"26\" y=\"209\" class=\"x220\" style=\"font-size:12.5px;\">2) ZERO-POSE REDRAW (θ₀ = 0°, θ₂ = 0°) — Dr. Tarek's 3-Row Frames (0, 1, 2, H · NO Frame 3!)</text>\n\n    <rect x=\"34\" y=\"284\" width=\"66\" height=\"20\" rx=\"4\" fill=\"rgba(100,116,139,.14)\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <text x=\"67\" y=\"320\" text-anchor=\"middle\" class=\"s220\">l₁ (ᵁT₀)</text>\n\n    <rect x=\"100\" y=\"283\" width=\"96\" height=\"22\" rx=\"4\" class=\"arm220\"/>\n    <rect x=\"196\" y=\"288\" width=\"94\" height=\"12\" rx=\"2\" class=\"prm220\"/>\n    <line x1=\"108\" y1=\"320\" x2=\"282\" y2=\"320\" stroke=\"#d97706\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-start=\"url(#av220)\" marker-end=\"url(#av220)\"/>\n    <text x=\"195\" y=\"334\" text-anchor=\"middle\" class=\"v220\">l₂ (var → Row 1–2)</text>\n\n    <rect x=\"290\" y=\"289\" width=\"92\" height=\"10\" rx=\"2\" class=\"arm220\"/>\n    <polygon points=\"382,288 396,294 382,300\" fill=\"#334155\"/>\n    <line x1=\"296\" y1=\"320\" x2=\"390\" y2=\"320\" stroke=\"#0d9488\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" marker-start=\"url(#ax220)\" marker-end=\"url(#ax220)\"/>\n    <text x=\"343\" y=\"334\" text-anchor=\"middle\" class=\"x220\" style=\"font-size:11px;\">a = l₃ (Row 2–H)</text>\n\n    <!-- Frame 0 & Frame 1 at Joint 0 -->\n    <line x1=\"100\" y1=\"294\" x2=\"162\" y2=\"294\" stroke=\"#0d9488\" stroke-width=\"2\" marker-end=\"url(#ax220)\"/>\n    <text x=\"158\" y=\"286\" class=\"x220\" style=\"font-size:11px;\">X₀</text>\n    <line x1=\"100\" y1=\"294\" x2=\"246\" y2=\"294\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <text x=\"234\" y=\"284\" class=\"z220\" style=\"font-size:11.5px;\">Z₁ →</text>\n    <line x1=\"100\" y1=\"294\" x2=\"100\" y2=\"228\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <path d=\"M100,282 L112,282 L112,294\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.4\"/>\n    <text x=\"108\" y=\"238\" class=\"x220\">X₁ ↑</text>\n    <text x=\"108\" y=\"253\" class=\"v220\" style=\"font-size:10.5px;\">θ₀+90°, α=+90°</text>\n    <line x1=\"100\" y1=\"294\" x2=\"62\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"100\" cy=\"294\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <circle cx=\"100\" cy=\"294\" r=\"2\" fill=\"#2563eb\"/>\n    <text x=\"42\" y=\"358\" class=\"z220\">⊙ Z₀</text>\n\n    <!-- Frame 2 at Joint 2 -->\n    <line x1=\"290\" y1=\"294\" x2=\"290\" y2=\"228\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <text x=\"298\" y=\"238\" class=\"x220\">X₂ ↑</text>\n    <text x=\"298\" y=\"253\" class=\"s220\" style=\"font-size:10.2px;\">(X₂ ∥ X₁ forever)</text>\n    <line x1=\"290\" y1=\"294\" x2=\"254\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"290\" cy=\"294\" r=\"5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"234\" y=\"358\" class=\"z220\">⊙ Z₂</text>\n\n    <!-- Frame H at Tip (Z_H || Z2 out of page, X_H along l3!) -->\n    <line x1=\"396\" y1=\"294\" x2=\"454\" y2=\"294\" stroke=\"#0d9488\" stroke-width=\"2.4\" marker-end=\"url(#ax220)\"/>\n    <text x=\"416\" y=\"284\" class=\"x220\">X_H →</text>\n    <line x1=\"396\" y1=\"294\" x2=\"366\" y2=\"346\" stroke=\"#2563eb\" stroke-width=\"2.3\" marker-end=\"url(#az220)\"/>\n    <circle cx=\"396\" cy=\"294\" r=\"4.5\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"346\" y=\"358\" class=\"z220\">⊙ Z_H (∥ Z₂)</text>\n    <text x=\"396\" y=\"276\" text-anchor=\"middle\" class=\"t220\" style=\"font-size:11px;\">H</text>\n\n    <!-- Right-Side Dr. Tarek 3-Row Table Card -->\n    <rect x=\"466\" y=\"202\" width=\"248\" height=\"168\" rx=\"8\" fill=\"var(--surface,#fff)\" stroke=\"rgba(37,99,235,.38)\" stroke-width=\"1.4\"/>\n    <text x=\"478\" y=\"221\" class=\"t220\" style=\"fill:#2563eb;font-size:11.5px;\">📋 Dr. Tarek 3-Row Table (0–1, 1–2, 2–H)</text>\n    <text x=\"478\" y=\"241\" class=\"s220\" style=\"font-weight:700;\">Link |    θ     |   d    | a  |   α</text>\n    <line x1=\"476\" y1=\"248\" x2=\"704\" y2=\"248\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1\"/>\n    <text x=\"478\" y=\"268\" class=\"t220\" style=\"font-size:11.2px;\">0–1  | θ₀ + 90° |   0    | 0  | +90°</text>\n    <text x=\"478\" y=\"288\" class=\"v220\" style=\"font-size:11.2px;\">1–2  |    0°    | l₂(v)  | 0  | −90°</text>\n    <text x=\"478\" y=\"308\" class=\"x220\" style=\"font-size:11.2px;\">2–H  | θ₂ − 90° |   0    | l₃ |   0°</text>\n    <line x1=\"476\" y1=\"320\" x2=\"704\" y2=\"320\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1\"/>\n    <text x=\"478\" y=\"338\" class=\"t220\" style=\"font-size:10.5px;fill:#0d9488;\">ᵁT_H = Trans(l₁,0,0) · A₁ · A₂ · A₃ ✔</text>\n    <text x=\"478\" y=\"356\" class=\"s220\" style=\"font-size:9.8px;\">(Exact 3D pos! Book manual used 2-3/3-H only for Z_H∥l₃)</text>\n  </g>\n</svg></div><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>Link</th><th>θ</th><th>d</th><th>a</th><th>α</th><th>Check</th></tr></thead><tbody><tr><td>0 → 1</td><td><strong>θ<sub>0</sub> + 90°</strong> (var)</td><td>0</td><td>0</td><td><strong>+90°</strong></td><td><code>Z<sub>0</sub>∩Z<sub>1</sub></code> at J0; <code>X<sub>1</sub></code> UP (90° CCW from <code>X<sub>0</sub></code>); RHR <code>Z<sub>0</sub>→Z<sub>1</sub></code> about <code>X<sub>1</sub></code> = <code>+90°</code>.</td></tr><tr><td>1 → 2</td><td>0°</td><td><strong>l<sub>2</sub></strong> (var)</td><td>0</td><td><strong>−90°</strong></td><td>Prismatic <code>l<sub>2</sub></code>; <code>X<sub>2</sub> ∥ X<sub>1</sub></code> forever; RHR <code>Z<sub>1</sub>→Z<sub>2</sub></code> about <code>X<sub>2</sub></code> = <code>−90°</code>.</td></tr><tr><td><strong>2 → H</strong></td><td><strong>θ<sub>2</sub> − 90°</strong> (var)</td><td>0</td><td><strong>l<sub>3</sub></strong> (const)</td><td>0°</td><td><code>Z<sub>H</sub> ∥ Z<sub>2</sub></code> (out of page), <code>X<sub>H</sub></code> along nozzle <code>l<sub>3</sub></code> — <strong>stops cleanly at 2–H (3 DOF = 3 rows!)</strong></td></tr></tbody></table></div><strong>Total FK:</strong> <code><sup>U</sup>T<sub>H</sub> = Trans(l<sub>1</sub>, 0, 0) · A<sub>1</sub> · A<sub>2</sub> · A<sub>3</sub></code> (verified mathematically: yields exact 3D hand position <code>[l<sub>1</sub>+l<sub>2</sub>C<sub>0</sub>+l<sub>3</sub>C<sub>02</sub>, l<sub>2</sub>S<sub>0</sub>+l<sub>3</sub>S<sub>02</sub>, 0]<sup>T</sup></code> for all angles!).",
      "answerAr": "<strong>حل د. طارق المباشر من 3 صفوف فقط (<code>0–1, 1–2, 2–H</code> — بدون Frame 3 وهمي!):</strong><br>• ارسم الروبوت مفروداً في <strong>وضع الصفر (<code>θ<sub>0</sub>=0, θ<sub>2</sub>=0</code>)</strong>؛ والمسافة <code>l<sub>1</sub></code> خارج الجدول في <code><sup>U</sup>T<sub>0</sub> = Trans(l<sub>1</sub>, 0, 0)</code>.<br>• صف <code>0→1</code>: <code>θ<sub>0</sub>+90°</code> و<code>α=+90°</code> · صف <code>1→2</code>: <code>0°, l<sub>2</sub> (var), 0, −90°</code>.<br>• صف <code>2→H</code>: نطبق قاعدة الدكتور <code>Z<sub>H</sub> ∥ Z<sub>2</sub></code> (خارج الصفحة) و<code>X<sub>H</sub></code> على طول الفوهة <code>l<sub>3</sub></code> ← تصبح <strong><code>θ<sub>2</sub>−90°, d=0, a=l<sub>3</sub>, α=0°</code></strong> (3 درجات حرية = 3 صفوف، وتنتهي عند <code>2–H</code>!).",
      "level": "hard",
      "freq": "Came in Final 4/6/2017 (13 Marks)!",
      "note": {
        "en": "<strong>ℹ️ Why does the printed Niku Solutions Manual (p. 35) show 4 rows (<code>2–3</code> &amp; <code>3–H</code>)?</strong> Only because the textbook author forced <code>z<sub>H</sub></code> along the nozzle <code>l<sub>3</sub></code> (perpendicular to <code>z<sub>2</sub></code> &amp; <code>x<sub>H</sub></code>), which mathematically requires adding a dummy Frame <code>3</code> at Joint 2 (<code>2–3: θ<sub>2</sub>, 0, 0, +90°</code> then <code>3–H: 0, l<sub>3</sub>, 0, 0</code>) to avoid moving along <code>Y</code>. In Dr. Tarek's course, you do <strong>NOT</strong> add dummy Frame 3 — stop cleanly at <strong><code>2–H</code></strong> using the 3-row table above!",
        "ar": "<strong>ℹ️ ليه ملف الـ Solutions Manual المطبوع (ص 35) كاتب 4 صفوف (<code>2–3</code> و <code>3–H</code>)؟</strong> لأن مؤلف الكتاب فرض إن <code>z<sub>H</sub></code> يمشي على طول الفوهة <code>l<sub>3</sub></code> فاضطر يعمل Frame وهمي <code>3</code> عند المفصل 2 عشان ميمشيش على <code>Y</code> الممنوع. أما في <strong>حل د. طارق</strong> مفيش Frame <code>3</code> — آخر صف هو <strong><code>2–H</code></strong> بالجدول الـ 3 صفوف أعلاه!"
      }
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
      "level": "easy"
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
      "level": "trap"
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
      "level": "medium"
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
      "level": "easy"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "medium"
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
      "level": "trap"
    },
    {
      "id": "fin26-jan-q4a",
      "source": "Final 1/1/2026 (MEC 403/ECE 409) · Q4-a",
      "examGroup": "Final 1/1/2026 (MEC 403)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "level": "trap",
      "marks": "6 Marks",
      "freq": "2-Branch Spherical IK",
      "shortLabel": "Spherical Robot IK to Location (1, −2, 3) — Both Branches",
      "question": "Given the transformation matrix of a Spherical robot <code>T<sub>Sph</sub>(r, β, γ)</code> with position column <code>[rSβCγ, rSβSγ, rCβ]<sup>T</sup></code>, it is desired to move the hand to the location <strong>(1, −2, 3)</strong>. Calculate the joint parameters <code>(r, β, γ)</code> of that robot.",
      "questionAr": "أوجد متغيرات المفصل (r, β, γ) لروبوت كروي لتحريك يده إلى النقطة (1, −2, 3).",
      "answer": "<strong>Step 1 — Equate Position Column:</strong><br><code>r Sβ Cγ = 1</code> &nbsp;(1) &nbsp;|&nbsp; <code>r Sβ Sγ = −2</code> &nbsp;(2) &nbsp;|&nbsp; <code>r Cβ = 3</code> &nbsp;(3).<br><strong>Step 2 — Radius r (Always Positive):</strong><br><code>r = √(1² + (−2)² + 3²) = √14 ≈ <strong>3.742</strong></code>.<br><strong>Step 3 — Two Solutions for γ (180° apart):</strong><br>Dividing (2)/(1): <code>tan γ = −2 / 1 = −2</code> ⇒ <code><strong>γ₁ = −63.43°</strong></code> (or <code>296.57°</code>, Q4) &nbsp;OR&nbsp; <code><strong>γ₂ = 116.57°</strong></code> (Q2).<br><strong>Step 4 — Corresponding β for Each Branch (since rCβ = +3 &gt; 0, β is in Q1 or Q4):</strong><br>• <strong>Branch 1 (γ₁ = −63.43°):</strong> <code>Cγ₁ = +1/√5 = +0.4472</code> ⇒ <code>rSβ = 1/0.4472 = +√5 ≈ +2.236</code>. With <code>rCβ = +3</code>: <code>tan β = √5/3</code> ⇒ <code><strong>β₁ = +36.70°</strong></code>.<br>• <strong>Branch 2 (γ₂ = 116.57°):</strong> <code>Cγ₂ = −0.4472</code> ⇒ <code>rSβ = −√5 ≈ −2.236</code>. With <code>rCβ = +3</code> ⇒ <code><strong>β₂ = −36.70°</strong></code>.<br><strong>Final Two Valid Position Solutions:</strong><br>1) <code>(r, β, γ) = (3.742, +36.70°, −63.43°)</code> &nbsp;|&nbsp; 2) <code>(r, β, γ) = (3.742, −36.70°, 116.57°)</code>.<br><em>Verification:</em> <code>3.742·sin(36.70°)·cos(−63.43°) = 1.00</code>, <code>y = −2.00</code>, <code>z = 3.00 ✓</code>.",
      "answerAr": "• <code>r = √(1 + 4 + 9) = √14 ≈ 3.742</code>.<br>• <code>tan γ = −2/1 = −2</code> ← بتدينا زاويتين: <code>γ₁ = −63.43°</code> (ربع رابع) أو <code>γ₂ = 116.57°</code> (ربع تاني).<br>• بما إن <code>rCβ = +3</code> موجب، إذن <code>β</code> في الربع الأول أو الرابع:<br>1) مع <code>γ₁ = −63.43°</code>: <code>rSβ = +2.236</code> ← <strong><code>β₁ = +36.70°</code></strong>.<br>2) مع <code>γ₂ = 116.57°</code>: <code>rSβ = −2.236</code> ← <strong><code>β₂ = −36.70°</code></strong>.<br>كلا الحلين صحيحين للوصول للنقطة (1, −2, 3) وواحد فقط بيحقق التوجيه المطلوب."
    },
    {
      "id": "fin25-jan-q2",
      "source": "Final 11/1/2025 Q2 & Dr. Tarek L05 Slide 14–15",
      "examGroup": "Final 11/1/2025 (MEC 403)",
      "lecture": "Lec 7: D-H Representation",
      "type": "D-H Modeling",
      "level": "trap",
      "marks": "10 Marks (5+5)",
      "freq": "Official Slide 15 & 2025 Exam!",
      "shortLabel": "3-DOF Planar RR + Roll Hand D-H (The 90° + θ₂ Trap!)",
      "question": "For the 3-DOF robot shown in <strong>Dr. Tarek L05 Slide 14–15</strong> and <strong>Final 11/1/2025 Q2</strong> (two planar revolute joints <code>θ₁, θ₂</code> with link <code>L₁</code>, followed by link <code>L₂</code> ending in a <strong>rolling hand joint <code>θ₃</code></strong> along the link axis of length <code>L₃</code>):<br>2-a) Draw a suitable coordinate frame for each joint using D-H representation.<br>2-b) Fill out the D-H parameters table.",
      "questionAr": "للروبوت ذي الـ 3 درجات حرية (مفصلان مستويان θ₁ و θ₂ ثم مفصل التفاف Roll بزاوية θ₃ على محور اللينك — سلايد 15 من L05 وفاينل 11/1/2025): ارسم المحاور واكتب جدول D-H.",
      "answer": "<strong>Step 1 — Z-Axes &amp; X-Axes Assignment (Official Slide 15):</strong><br>• <code>Z₀</code> and <code>Z₁</code> are parallel (perpendicular out of the page). <code>Z₂</code> and <code>Z<sub>H</sub></code> run along the roll axis of link 2/3.<br>• <code>X₀ ∥ X<sub>u</sub></code> (horizontal right). <code>X₁</code> lies along link <code>L₁</code> (common normal of parallel <code>Z₀, Z₁</code>).<br>• <strong>CRITICAL STEP:</strong> <code>Z₁</code> (out of page) and <code>Z₂</code> (along link 2) <strong>INTERSECT at Joint 1</strong>! Their common normal <code>X₂</code> is perpendicular to BOTH — i.e., in the page pointing perpendicular to link 2 (90° ahead of link 2!). Therefore the rotation from <code>X₁</code> to <code>X₂</code> about <code>Z₁</code> is <strong><code>90° + θ₂</code></strong>, and <code>a = 0</code>!<br>• <code>X<sub>H</sub> ∥ X₂</code> at the Hand tip <code>H</code> (distance <code>d₃ = L₂ + L₃</code> along <code>Z₂</code>).<br><br><div class='table-wrap'><table class='study-table'><thead><tr><th>Joints</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody><tr><td><strong>0 – 1</strong></td><td><code>θ₁</code></td><td><code>0</code></td><td><code>L₁</code> (or <code>a₁</code>)</td><td><code>0°</code></td></tr><tr><td><strong>1 – 2</strong></td><td><strong><code>90° + θ₂</code></strong></td><td><code>0</code></td><td><strong><code>0</code></strong></td><td><strong><code>90°</code></strong></td></tr><tr><td><strong>2 – H</strong></td><td><code>θ₃</code></td><td><strong><code>L₂ + L₃</code></strong> (or <code>d₃</code>)</td><td><code>0</code></td><td><code>0°</code></td></tr></tbody></table></div>",
      "answerAr": "• <code>Z₀ ∥ Z₁</code> عموديين على الورقة، بينما <code>Z₂</code> و <code>Z_H</code> على امتداد محور اللينك التاني (محور الـ Roll).<br>• <strong>التركة كلها هنا:</strong> <code>Z₁</code> و <code>Z₂</code> <strong>متقاطعان عند مفصل 1</strong>! إذن <code>X₂</code> عمودي على اللينك التاني داخل الورقة، فتصبح زاوية الدوران من <code>X₁</code> إلى <code>X₂</code> هي <strong><code>90° + θ₂</code></strong>، والمسافة <code>a = 0</code>، والالتواء <code>α = 90°</code>، وفي الصف الأخير <code>2–H</code> نتحرك مسافة <code>d = L₂ + L₃</code> (أو <code>d₃</code>) على محور <code>Z₂</code>.",
      "note": {
        "en": "Errata Alert on circulated 'Previous exams..pdf' p. 23 handwritten solution: that student mistakenly wrote a = L₂ in row 1–2 and θ = 90° in row 2–H. Always follow Dr. Tarek's official Slide 15 (FEE-Robotics-2021-L05.pdf p. 15), ch.2 p. 11, and Al-Zatona p. 32: row 1–2 has a = 0 and row 2–H has θ = θ₃, d = L₂ + L₃ (d₃)!",
        "ar": "تنبيه تصحيح مهم: الحل اليدوي في صفحة 23 من ملف الامتحانات السابقة غلط وكتب a = L₂ في صف 1–2 وكتب θ = 90° في صف 2–H! الحل الرسمي المعتمد من سلايد 15 (د. طارق) وch.2 ص 11 والزيتونة ص 32 هو اللي في الجدول فوق."
      }
    },
    {
      "id": "mid24-nov-q2a",
      "source": "Midterm 20/11/2024 (MEC 403) · Q2-a",
      "examGroup": "Midterm 20/11/2024 (MEC 403)",
      "lecture": "Lec 4: Position & Orientation IK",
      "type": "Problem / Calculation",
      "level": "medium",
      "marks": "4 Marks",
      "shortLabel": "Cylindrical Robot IK to p = (−1, 2, 3)^T (Quadrant II Check)",
      "question": "Given the Cylindrical robot matrix <code>T<sub>cyl</sub>(r, α, ℓ)</code>, calculate the joint variables <code>(r, α, ℓ)</code> to place the origin of the hand frame at <strong>p = (−1, 2, 3)<sup>T</sup></strong>.",
      "questionAr": "أوجد متغيرات المفصل (r, α, ℓ) لروبوت أسطواني لوضع أصل محور اليد عند النقطة p = (−1, 2, 3)^T.",
      "answer": "<strong>Equate Position Column:</strong> <code>r Cα = −1</code>, <code>r Sα = 2</code>, <code>ℓ = 3</code>.<br>• <strong>ℓ = 3</strong> directly.<br>• <strong>r = √((−1)² + 2²) = √5 ≈ 2.236</strong> (always positive!).<br>• <strong>Quadrant Check:</strong> Since <code>r &gt; 0</code>, we need <code>Cα &lt; 0</code> and <code>Sα &gt; 0</code> ⇒ <strong>Quadrant II</strong>!<br>• <code>tan α = 2 / (−1) = −2</code> ⇒ Calculator gives <code>−63.43°</code> (Q4 — <strong>REJECT!</strong>). Add <code>180°</code>: <code><strong>α = 180° − 63.43° = 116.57°</strong></code>.<br>• <strong>Answer:</strong> <code>(r, α, ℓ) = (2.236, 116.57°, 3)</code>. <em>Check:</em> <code>2.236·cos(116.57°) = −1.00</code>, <code>2.236·sin(116.57°) = +2.00 ✓</code>.",
      "answerAr": "<code>ℓ = 3</code>، و<code>r = √(1 + 4) = √5 ≈ 2.236</code>.<br>بما إن <code>r &gt; 0</code> إذن <code>cos α</code> سالبة و<code>sin α</code> موجبة ← <strong>الربع الثاني!</strong><br>الآلة بتدي <code>tan⁻¹(−2) = −63.43°</code> (مرفوضة لأنها ربع رابع)، نجمع 180° ← <strong><code>α = 116.57°</code></strong>."
    },
    {
      "id": "extra-enc-gray-quad",
      "source": "Ch. 9 Practice Pack · Encoders, Gray Code & 4X Quadrature",
      "examGroup": "Ch. 9 & Ch. 5 Practice Pack",
      "lecture": "Lec 5–6: Sensors (Ch. 9)",
      "type": "Problem / Calculation",
      "level": "medium",
      "marks": "High-Yield Ch. 9",
      "shortLabel": "Absolute Encoder Track Sizing (≤0.4°), Gray 1011→Binary XOR & 500 PPR 4X Quadrature",
      "question": "<strong>(a)</strong> How many tracks <code>N</code> does an Absolute Encoder need to achieve angular resolution <code>≤ 0.4°</code>?<br><strong>(b)</strong> Convert 4-bit Gray code <strong><code>1011</code></strong> to Natural Binary and find its exact angle sector.<br><strong>(c)</strong> A <strong>500 PPR</strong> incremental encoder runs in <strong>4X quadrature mode</strong>. Find its resolution, and determine rotation direction if the falling edge of channel B (<code>B↓</code>) occurs while <code>A = 1</code>.",
      "questionAr": "<strong>(a)</strong> كم عدد المسارات اللازمة لـ Absolute Encoder لدقة <code>≤ 0.4°</code>؟ <strong>(b)</strong> حوّل كود Gray <code>1011</code> إلى Binary وحدد مدى زاويته. <strong>(c)</strong> احسب دقة Incremental Encoder بقيمة 500 PPR في وضع 4X وحدد الاتجاه عند <code>B↓</code> بينما <code>A = 1</code>.",
      "answer": "<strong>(a) Track Sizing:</strong> <code>360° / 2<sup>N</sup> ≤ 0.4° ⇒ 2<sup>N</sup> ≥ 900</code>. Since <code>2<sup>9</sup> = 512 &lt; 900</code> and <code>2<sup>10</sup> = 1024 ≥ 900</code> ⇒ <strong><code>N = 10 tracks (bits)</code></strong> (actual resolution = <code>360°/1024 = 0.3516°</code>).<br><strong>(b) Gray 1011 → Natural Binary (XOR Chain):</strong> <code>B₃ = 1</code>, <code>B₂ = 1⊕0 = 1</code>, <code>B₁ = 1⊕1 = 0</code>, <code>B₀ = 0⊕1 = 1</code> ⇒ <code><strong>1101₂ = 13₁₀</strong></code>. Sector size = <code>360°/16 = 22.5°</code> ⇒ Angle range = <code>13×22.5°</code> to <code>14×22.5° = <strong>292.5° – 315°</strong></code>.<br><strong>(c) 4X Quadrature:</strong> Total counts/rev = <code>4 × 500 = 2000</code> ⇒ Resolution = <code>360° / 2000 = <strong>0.18°/count</strong></code>. Falling edge <code>B↓</code> while <code>A = 1</code> ⇒ <strong>CCW (Counterclockwise)</strong>!",
      "answerAr": "<strong>(a)</strong> نحتاج <code>2^N ≥ 900</code> ← إذن <strong>10 مسارات</strong> (دقة 0.3516°).<br><strong>(b)</strong> بالـ XOR المتسلسل: <code>1011 Gray = 1101 Binary = 13</code> ← الزاوية من <code>292.5°</code> إلى <code>315°</code>.<br><strong>(c)</strong> في وضع 4X: <code>4 × 500 = 2000</code> نبضة/لفة ← الدقة <code>0.18°</code>، وعند هبوط B بينما A=1 فالاتجاه <strong>عكس عقارب الساعة (CCW)</strong>."
    },
    {
      "id": "lab-bug-hunt-master",
      "source": "Sections 2–9 Practical Exam · Master 'Spot the Slide Bug' Bank",
      "examGroup": "Sections & Labs 1–9",
      "lecture": "Sections 1–9: RPi & Labs",
      "type": "Code / Lab",
      "level": "trap",
      "marks": "15 Real Slide Bugs!",
      "freq": "Guaranteed Lab Exam Q!",
      "shortLabel": "All 15 Real Printed Bugs in Sections 2–9 Lab Slides (Find & Fix)",
      "question": "List and fix the most critical <strong>printed code bugs</strong> that appear in the official Sections 2–9 Raspberry Pi Lab slides (especially Labs 5, 6, 8, and 9 — favorite 'Find the Error' exam questions!).",
      "questionAr": "ما هي أهم الأخطاء المطبوعة في أكواد سلايدات المعامل (من سكشن 2 إلى 9) وكيف نصححها؟ (أشهر سؤال في امتحان العملي!)",
      "answer": "• <strong>Sec 2–3:</strong> <code>except keyboardInterrupt</code> → <code>KeyboardInterrupt</code>; <code>ture</code>/<code>Pin_led</code> → <code>True</code>/<code>pin_led</code>; Light sensor HIGH/LOW text swapped.<br>• <strong>Sec 4:</strong> <code>stewarnings</code> → <code>setwarnings</code>; <code>Ture</code> → <code>True</code>; unindented <code>else:</code>.<br>• <strong>Sec 5 (Ultrasonic + SPI):</strong> <code>((T/2)*((temp*.6)+331)</code> misses closing <code>)</code> AND returns <strong>meters</strong> (missing <strong><code>* 100</code></strong> for cm!); <code>While True:</code> → <code>while True:</code>; <code>ReadChannel3208(4)</code> reads wrong channel (circuit uses CH0); <code>time.sleep(100)</code> sleeps 100 seconds.<br>• <strong>Sec 6 (PWM — 5 Bugs!):</strong> <code>//</code> C-comments → <code>#</code>; missing <code>GPIO.setup(PWM_PIN, GPIO.OUT)</code> + <code>ledpin</code> typo; <code>duty = val/4095</code> (or <code>voltage/3.3</code>) missing <strong><code>* 100</code></strong> (LED stays dim!); <code>sleep(100)</code> → <code>0.1</code>; missing loop indentation.<br>• <strong>Sec 8 (Servo — 2 Bugs!):</strong> <code>pulse=(0.001+(angle/180)*(.002-.001)</code> misses closing <code>)</code>; <code>range(0, 180, 20)</code> stops at <strong>160°</strong> (must be <code>181</code>!).<br>• <strong>Sec 9 (Stepper — 2 Massive Bugs!):</strong> (1) <code>[IN1,IN2,IN3,IN4]</code> with <code>1100,0110...</code> makes motor <strong>twitch</strong> instead of spinning — reorder pins to <code>[IN1,IN3,IN2,IN4]</code>; (2) <code>time.sleep(delay)</code> inside 4-pin loop makes stepper run <strong>4× too slow</strong> — move it outside the inner loop!",
      "answerAr": "أخطر أخطاء السلايدات اللي بتيجي في «صحح الكود»: (سكشن 5) قانون المسافة ناقص قوس وناقص <code>* 100</code> فبيطلع بالمتر مش بالسم؛ (سكشن 6) كومنت <code>//</code> ونسيان <code>* 100</code> في الديوتي سايكل و <code>sleep(100)</code>؛ (سكشن 8) <code>range(0,180,20)</code> بيقف عند 160° بس؛ (سكشن 9) ترتيب أطراف الـ Stepper بيخليه يتهز بدل ما يلف، ووضع <code>time.sleep(delay)</code> جوه لوب الـ 4 أطراف بيبطّأه 4 أضعاف!"
    },
    {
      "id": "kin-ex2-2-12",
      "source": "Kinematics.pdf (Eng. Ganna Summary) · Ex. 2.2 & Ex. 2.12",
      "examGroup": "Eng. Ganna Kinematics.pdf Pack",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "level": "medium",
      "marks": "Book Ex. 2.2 & 2.12",
      "shortLabel": "Unit Vector q_z = ±0.743 (Ex. 2.2) & Numerical Inverse Matrix T⁻¹ (Ex. 2.12)",
      "question": "<strong>(A) Example 2.2:</strong> A vector <code>P</code> is <strong>5 units long</strong> along unit vector <code>q<sub>unit</sub> = [0.371, 0.557, q<sub>z</sub>, 0]<sup>T</sup></code>. Find <code>q<sub>z</sub></code> and write <code>P</code> in matrix form.<br><strong>(B) Example 2.12:</strong> Calculate the inverse <code>T⁻¹</code> of <code>T</code> where <code>n = [0.5, 0.866, 0]<sup>T</sup></code>, <code>o = [0, 0, 1]<sup>T</sup></code>, <code>a = [0.866, −0.5, 0]<sup>T</sup></code>, and <code>p = [3, 2, 5]<sup>T</sup></code>.",
      "questionAr": "<strong>(أ) مثال 2.2:</strong> أوجد <code>q_z</code> في متجه الوحدة <code>[0.371, 0.557, q_z, 0]^T</code> ثم اكتب المتجه <code>P</code> بطول 5 وحدات.<br><strong>(ب) مثال 2.12:</strong> احسب معكوس المصفوفة <code>T⁻¹</code> عددياً بالخطوات (من ملخص م. جنة Kinematics.pdf).",
      "answer": "<strong>(A) Example 2.2:</strong><br>• Unit length: <code>0.371² + 0.557² + q<sub>z</sub>² = 1 ⇒ 0.44789 + q<sub>z</sub>² = 1 ⇒ q<sub>z</sub> = ±√0.55211 = <strong>±0.743</strong></code>.<br>• Multiply by 5 (with <code>w = 1</code>): <code><strong>P = [1.855, 2.785, ±3.715, 1]<sup>T</sup></strong></code>.<br><br><strong>(B) Example 2.12 (Exact Inverse T⁻¹):</strong><br>• <code>−p·n = −(3×0.5 + 2×0.866 + 5×0) = −(1.5 + 1.732) = <strong>−3.232</strong></code><br>• <code>−p·o = −(0 + 0 + 5×1) = <strong>−5</strong></code><br>• <code>−p·a = −(3×0.866 + 2×(−0.5) + 0) = −(2.598 − 1) = <strong>−1.598</strong></code><br><table class='mat'><tbody><tr><td>0.5</td><td>0.866</td><td>0</td><td>−3.232</td></tr><tr><td>0</td><td>0</td><td>1</td><td>−5</td></tr><tr><td>0.866</td><td>−0.5</td><td>0</td><td>−1.598</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>",
      "answerAr": "<strong>مثال 2.2:</strong> <code>q_z = ±0.743</code> وبضربها في 5 نحصل على <code>[1.855, 2.785, ±3.715, 1]^T</code>.<br><strong>مثال 2.12:</strong> نعمل Transpose لمصفوفة الدوران 3×3 ونحسب العمود الرابع: <code>−3.232</code> و <code>−5</code> و <code>−1.598</code>."
    },
    {
      "id": "kin-ex2-10-rhr",
      "source": "Kinematics.pdf (Eng. Ganna Summary) · Ex. 2.10, Q-2.6 & Errata Fixes",
      "examGroup": "Eng. Ganna Kinematics.pdf Pack",
      "lecture": "Lec 3: Transformations & Inverse",
      "type": "Problem / Calculation",
      "level": "trap",
      "marks": "Errata Fixed!",
      "freq": "Mixed Pre/Post Exam Style!",
      "shortLabel": "Mixed 4-Step Chain (Ex. 2.10) + 4 Errata Fixed in Kinematics.pdf",
      "question": "<strong>Example 2.10 (Kinematics.pdf p. 6):</strong> Frame <code>B</code> undergoes: (1) <code>Rot(x, 90°)</code>, (2) <code>Trans<sub>noa</sub>(0, 0, 3)</code> along a-axis, (3) <code>Rot(z, 90°)</code>, (4) <code>Trans<sub>noa</sub>(0, 5, 0)</code> along o-axis. Write the symbolic equations for <code>B<sub>new</sub></code> and attached point <code>P<sub>new</sub></code> (with <code>p = (1, 5, 4)<sup>T</sup></code>), and list the key errata to watch for in <code>Kinematics.pdf</code>.",
      "questionAr": "<strong>مثال 2.10 (ملخص م. جنة ص 6):</strong> اكتب المعادلات الرمزية لـ <code>B_new</code> و <code>P_new</code> للتحويلات الأربعة المختلطة، مع أهم 4 تصحيحات لملاحظات مكتوبة في ملف <code>Kinematics.pdf</code>.",
      "answer": "<strong>Example 2.10 Exact Symbolic Equations:</strong><br>• Fixed operations: <code>T₁ = Rot(x, 90°)</code>, then <code>T₃ = Rot(z, 90°)</code> → PRE-multiply in reverse: <code>T₃ · T₁</code>.<br>• Moving operations: <code>T₂ = Trans<sub>noa</sub>(0, 0, 3)</code>, then <code>T₄ = Trans<sub>noa</sub>(0, 5, 0)</code> → POST-multiply in order: <code>T₂ · T₄</code>.<br>• <strong>Frame:</strong> <code><strong>B<sub>new</sub> = T₃ · T₁ · B<sub>old</sub> · T₂ · T₄</strong></code> &nbsp;|&nbsp; <strong>Point:</strong> <code><strong>P<sub>new</sub> = T₃ · T₁ · T₂ · T₄ · P<sub>old</sub></strong></code>.",
      "answerAr": "التحويلات الثابتة على اليسار بالعكس (<code>T₃·T₁</code>) والمتحركة على اليمين بالترتيب (<code>T₂·T₄</code>)، إذن <code>B_new = T₃·T₁·B_old·T₂·T₄</code> و <code>P_new = T₃·T₁·T₂·T₄·P_old</code>.",
      "note": {
        "en": "4 Important Errata Fixed in Kinematics.pdf: (1) p. 4 Quiz Q-2.6: ONLY n = o × a = [0, +1, 0]^T is right-handed (reject [0, −1, 0]^T!). (2) p. 7 Loop equation line 2 put (^U T_R)⁻¹ on the right by typo before correcting it on line 3 (^R T_U on the left!). (3) p. 11 Printed Euler line had typo Rot(n, ψ) instead of Rot(a, ψ) (Euler is a→o→a!). (4) p. 14 5-DOF Articulated D-H row 3–4 wrote +90° instead of checking RHR (with Z₃ out of page & Z₄ up around +X₄ right, α = −90°!). Also pp. 16–18 (Lec 7 Trajectory) are EXCLUDED from your syllabus!",
        "ar": "4 تصحيحات مهمة لملخص Kinematics.pdf: (1) ص 4 كويز Q-2.6: الحل الوحيد الصحيح هو [0, +1, 0] بقاعدة اليد اليمنى o×a (السالب مرفوض!). (2) ص 7 معادلة ^R T_H: معكوس ^U T_R يُضرب من اليسار مش اليمين. (3) ص 11 السطر المطبوع في Euler كتب Rot(n,ψ) بالغلط والصح Rot(a,ψ). (4) ص 14 صف 3–4 في الروبوت الـ 5-DOF راجع إشارة α بقاعدة اليد اليمنى (−90° لما Z₃ خارج من الورقة وZ₄ لفوق). وجزء Lec 7 (ص 16–18 Trajectory) غير مقرر!"
      }
    }
  ],
  "cheatsheet": [
    {
      "id": "doctor-recording-rules",
      "short": "🎙️ Doctor's Exam Rules",
      "title": "0. 🎙️ Master Exam Policies, GIVEN Matrices & Omissions (Extracted from All 7 Lectures + D-H Solving Recording)",
      "titleAr": "0. 🎙️ خلاصة قواعد الامتحان والمحذوفات والمصفوفات المعطاة (من جميع الريكوردات 1–8)",
      "en": "• <strong>GIVEN in Exam (Do NOT Memorize — Lec 4):</strong> Spherical matrix <code>T<sub>sph</sub></code>, <code>RPY</code> matrix, and <code>Euler</code> matrix are <strong>GIVEN</strong>! Focus on understanding how to use them for IK.<br>• <strong>NO Manual Multiplication of Long 4×4 Chains (Lec 3 &amp; 4):</strong> Write each <code>4×4</code> matrix + final ordered symbolic equation (or isolate unknown in Camera chain) and <strong>STOP</strong>!<br>• <strong>Mandatory 4×4 Matrices (Lec 3):</strong> Always use <code>4×4</code> homogeneous matrices (never <code>3×3</code>); ONLY <code>Rot(y)</code>/<code>Rot(o)</code> flips <code>±sin</code> signs.<br>• <strong>Ch. 9 Part 2 Strain Gage Derivations (Lec 6):</strong> Complex equations (Eqs. 9.3–9.36: Gage factor derivation, dynamic bridge, Hooke/rosette stresses) are <strong>read-only / NOT for derivation</strong>! Master ONLY <code>R = ρL/A</code>, Wheatstone balance <code>R<sub>1</sub>/R<sub>2</sub> = R<sub>3</sub>/R<sub>4</sub></code>, Active vs. Passive, 3-wire &amp; Active+Dummy (90° physical mounting). Sensors end at Strain Gages!<br>• <strong>D-H Final Exam Rule (Lec 7 (+ D-H Solving Session)):</strong> Final asks for <strong>Frame Drawing + D-H Table («الرسمة والجدول»)</strong>. Table without drawing = <strong>ZERO</strong>! Follow-through credit applies if table matches YOUR drawing. Self-check: every internal constant &amp; DOF variable MUST appear in table.<br>• <strong>Sections Confirmed Included (Lec 4 &amp; 6):</strong> Sections &amp; Labs are included in Midterm &amp; Final exams.<br>• <strong>Slide Fix (Lec 2):</strong> In <code>q<sub>z</sub>² = 0.5</code>, keep BOTH roots <strong><code>±0.707</code></strong> (slide missed the minus sign!).<br>• <strong>Top Traps:</strong> Welded links = 1 link (Lec 1) · Payload requires task-ability condition (Lec 2) · Frame vs. Point mixed transforms (Lec 3) · Local-axis re-alignment &amp; 2-branch Spherical IK (Lec 4) · LVDT is NOT proximity (Lec 5) · <code>x<sub>2</sub>∥x<sub>3</sub></code> forever &amp; <code>2d<sub>2</sub></code> stacked SCARA (Lec 7 (Solving Session)).",
      "ar": "• <strong>معطاة (GIVEN) في الامتحان (م4):</strong> مصفوفات <code>Spherical</code> و<code>RPY</code> و<code>Euler</code> معطاة ولا تُحفظ.<br>• <strong>ممنوع ضرب المصفوفات الطويلة يدوياً (م3، م4):</strong> اكتب كل مصفوفة <code>4×4</code> والمعادلة النهائية بالترتيب الصح وقف!<br>• <strong>معادلات Strain Gages في الفصل 9 (م6):</strong> الاستنتاجات والقوانين المعقدة (Eqs. 9.3–9.36) <strong>للعلم فقط وليست للاستنتاج</strong>؛ ركّز على <code>R=ρL/A</code> واتزان ويتستون و3 أسلاك وActive/Dummy بزاوية 90° فيزيائياً. وجزء الـ Sensors ينتهي هنا!<br>• <strong>قانون D-H في الفاينال (م7، م8):</strong> المطلوب <strong>«الرسمة والجدول»</strong>، والجدول بدون رسم = <strong>صفر</strong> (مع التصحيح التتابعي لو الجدول مطابق لرسمتك)، وكل المتغيرات والأطوال الداخلية لازم تظهر في الجدول.<br>• <strong>السكاشن داخلة في الفاينال (م4، م6)</strong> · <strong>تصحيح السلايد (م2):</strong> خذ الجذرين <code>±0.707</code> · <strong>فخ م5:</strong> الـ LVDT ليس Proximity Sensor."
    },
    {
      "id": "exam-map",
      "short": "🔥 Exam Pattern & Traps",
      "title": "1. Past Exams Pattern & Top Exam-Day Traps (2022–2026)",
      "titleAr": "1. خريطة الامتحانات المتكررة وأهم الكمائن ليلة الامتحان",
      "en": "Every exam by Dr. Tarek Khedr follows a very consistent pattern:<br>• <strong>Guaranteed Question 1:</strong> Mixed Fixed (x,y,z) + Moving (n,o,a) transformations → matrices, <code>p<sub>new</sub></code> equation, and <code>F<sub>new</sub></code> equation (appeared in <strong>ALL 6 exams!</strong>).<br>• <strong>Guaranteed D-H Question:</strong> Draw frames + D-H table (3R Articulated in Final 2023 &amp; 2025; SCARA in Final 2022; Planar RRP in Mid 2022).<br>• <strong>High-Frequency Theory:</strong> 7 Robot Components, 4 Programming Modes, Configurations &amp; Workspaces, Closed-Loop Feedback Block Diagram.<br>• <strong>High-Frequency Math:</strong> Matrix Inverse <code>T⁻¹</code>, Camera Equation <code><sup>E</sup>T<sub>obj</sub></code>, Cylindrical/Spherical IK (check quadrant!), Ch. 9 Required Sensors (Encoders &amp; Strain Gauge Drawings — Trajectory Planning is EXCLUDED!).",
      "ar": "<strong>أهم 4 كمائن اوعى تقع فيها في الامتحان:</strong><br>1. في التحويلات المختلطة: الثابت (x,y,z) <strong>شمال</strong>، والمتحرك (n,o,a) <strong>يمين</strong>.<br>2. في <code>T⁻¹</code>: ما تنساش <strong>إشارة السالب</strong> قبل نواتج الضرب القياسي <code>−(p·n), −(p·o), −(p·a)</code>.<br>3. في الأسطواني والكروي: اعمل <strong>فحص الربع (Quadrant Check)</strong>! مثلاً <code>(1, −1, 2)</code> في الربع الرابع <code>α = −45°</code> مش <code>135°</code>!<br>4. في المسار التكعيبي (30°→50° في 4s): أقصى سرعة عند <code>t=2s</code> هي <strong><code>7.5°/s</code></strong> (مش 5.875 زي الورقة اليدوية الغلط!)."
    },
    {
      "id": "ch1-basics",
      "short": "Ch.1: Basics & Configs",
      "title": "2. Chapter 1: Classifications, 7 Components, DOF, Configs & Specs",
      "titleAr": "2. الفصل الأول: التصنيفات، المكونات الـ 7، التكوينات، والمواصفات",
      "en": "• <strong>Classifications:</strong> JIRA (1 Manual, 2 Fixed Seq, 3 Variable Seq, 4 Playback, 5 NC, 6 Intelligent) | RIA (<strong>Classes 3–6 only</strong>) | AFR (Types A, B, C, D).<br>• <strong>7 Components:</strong> Manipulator (bones), End Effector (hand), Actuators (muscles), Controller (cerebellum), Sensors (eyes/ears), Processor (brain), Software (the book: OS + Robotic + Application).<br>• <strong>DOF:</strong> 3D rigid body = <strong>6 DOF</strong> (3 pos + 3 orient). End effector NOT counted. &gt;6 DOF = redundant (infinite solutions). Human arm = <strong>7 DOF</strong> (3+1+3).<br>• <strong>Specs:</strong> <strong>Repeatability</strong> (random error) is MUCH MORE IMPORTANT than <strong>Precision</strong> (fixed error, correctable).<br>• <strong>Workspace:</strong> Shape depends on <strong>configuration (joints)</strong>; dimensions depend on <strong>link lengths &amp; joint limits</strong>.",
      "ar": "• <strong>أوضاع البرمجة الـ 4:</strong> Physical Setup (مفاتيح حدية) · Lead-Through/Teach (نقطة لنقطة بدون تحكم في المسار البيني) · Continuous Walk-Through (تسجيل المسار بالكامل) · Software Mode (كود وحساسات وشروط).<br>• <strong>التكوينات الـ 5:</strong> Cartesian <code>3P</code> (صندوق) · Cylindrical <code>R2P</code> (أسطوانة مفرغة) · Spherical <code>2RP</code> (كرة مفرغة) · Articulated <code>3R</code> (الأكثر شيوعاً) · SCARA (مفاصل دورانية أفقية متوازية + مفصل رأسي P).",
      "extraHtml": "<div class=\"diagram-box\"><svg viewBox=\"0 0 760 190\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Robot Workspaces\">\n  <style>\n    .t{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s{font:600 11px Inter,sans-serif;fill:#64748b}\n    .sh{fill:#3b82f6;fill-opacity:.16;stroke:#2563eb;stroke-width:2}\n    .sh2{fill:#0d9488;fill-opacity:.16;stroke:#0d9488;stroke-width:2}\n    .dash{stroke:#94a3b8;stroke-width:1.4;stroke-dasharray:4 3;fill:none}\n  </style>\n  <!-- Cartesian -->\n  <g transform=\"translate(20,18)\">\n    <polygon points=\"25,45 115,45 140,22 50,22\" class=\"sh\"/>\n    <rect x=\"25\" y=\"45\" width=\"90\" height=\"75\" class=\"sh\"/>\n    <polygon points=\"115,45 140,22 140,97 115,120\" class=\"sh\"/>\n    <line x1=\"50\" y1=\"22\" x2=\"50\" y2=\"97\" class=\"dash\"/>\n    <line x1=\"25\" y1=\"120\" x2=\"50\" y2=\"97\" class=\"dash\"/>\n    <line x1=\"50\" y1=\"97\" x2=\"140\" y2=\"97\" class=\"dash\"/>\n    <text x=\"82\" y=\"144\" text-anchor=\"middle\" class=\"t\">Cartesian (3P)</text>\n    <text x=\"82\" y=\"160\" text-anchor=\"middle\" class=\"s\">Rectangular Box</text>\n  </g>\n  <!-- Cylindrical -->\n  <g transform=\"translate(205,18)\">\n    <ellipse cx=\"80\" cy=\"36\" rx=\"52\" ry=\"16\" class=\"sh2\"/>\n    <ellipse cx=\"80\" cy=\"36\" rx=\"18\" ry=\"6\" fill=\"var(--surface,#fff)\" stroke=\"#0d9488\" stroke-width=\"1.6\"/>\n    <path d=\"M28,36 L28,108 A52,16 0 0,0 132,108 L132,36\" class=\"sh2\"/>\n    <line x1=\"62\" y1=\"36\" x2=\"62\" y2=\"108\" class=\"dash\"/>\n    <line x1=\"98\" y1=\"36\" x2=\"98\" y2=\"108\" class=\"dash\"/>\n    <text x=\"80\" y=\"144\" text-anchor=\"middle\" class=\"t\">Cylindrical (R2P)</text>\n    <text x=\"80\" y=\"160\" text-anchor=\"middle\" class=\"s\">Hollow Cylinder</text>\n  </g>\n  <!-- Spherical -->\n  <g transform=\"translate(390,18)\">\n    <circle cx=\"80\" cy=\"72\" r=\"52\" class=\"sh\"/>\n    <circle cx=\"80\" cy=\"72\" r=\"20\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/>\n    <ellipse cx=\"80\" cy=\"72\" rx=\"52\" ry=\"15\" class=\"dash\"/>\n    <polygon points=\"80,72 58,120 102,120\" fill=\"var(--surface,#fff)\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n    <text x=\"80\" y=\"144\" text-anchor=\"middle\" class=\"t\">Spherical (2RP)</text>\n    <text x=\"80\" y=\"160\" text-anchor=\"middle\" class=\"s\">Hollow Sphere</text>\n  </g>\n  <!-- Articulated -->\n  <g transform=\"translate(575,18)\">\n    <path d=\"M80,20 C128,20 142,68 124,104 C112,122 96,120 92,100 L92,76 C92,62 68,62 68,76 L68,100 C64,120 48,122 36,104 C18,68 32,20 80,20 Z\" class=\"sh2\"/>\n    <rect x=\"68\" y=\"96\" width=\"24\" height=\"24\" rx=\"3\" fill=\"#64748b\" fill-opacity=\".35\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n    <text x=\"80\" y=\"144\" text-anchor=\"middle\" class=\"t\">Articulated (3R)</text>\n    <text x=\"80\" y=\"160\" text-anchor=\"middle\" class=\"s\">Complex Dome</text>\n  </g>\n</svg></div>"
    },
    {
      "id": "ch2-transforms",
      "short": "Ch.2: Matrices & T⁻¹",
      "title": "3. Homogeneous Matrices, Order Rule, Inverse T⁻¹ & Camera Loop",
      "titleAr": "3. مصفوفات التحويل، قاعدة الترتيب، المعكوس T⁻¹، ومعادلة الكاميرا",
      "en": "Rot(x/n) &amp; Rot(z/a) have <code>−Sθ</code> above the diagonal; <strong>Rot(y/o) is reversed</strong> (<code>+Sθ</code> top-right, <code>−Sθ</code> bottom-left)!",
      "ar": "احفظ مصفوفات الدوران الـ 3 وقانون المعكوس وقاعدة الضرب (الثابت شمال والمتحرك يمين):",
      "extraHtml": "<div class=\"diagram-box\"><svg viewBox=\"0 0 740 135\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Fixed Pre-Multiply vs Moving Post-Multiply Order Rule\">\n  <style>\n    .t{font:700 13px Inter,sans-serif;fill:currentColor}\n    .s{font:600 11.5px Inter,sans-serif;fill:#64748b}\n    .fbox{fill:rgba(37,99,235,.13);stroke:#2563eb;stroke-width:2;rx:10}\n    .mbox{fill:rgba(13,148,136,.13);stroke:#0d9488;stroke-width:2;rx:10}\n    .cbox{fill:rgba(124,58,237,.14);stroke:#7c3aed;stroke-width:2;rx:10}\n  </style>\n  <rect x=\"14\" y=\"18\" width=\"248\" height=\"96\" class=\"fbox\"/>\n  <text x=\"138\" y=\"45\" text-anchor=\"middle\" class=\"t\" style=\"fill:#2563eb\">← PRE-MULTIPLY (LEFT)</text>\n  <text x=\"138\" y=\"67\" text-anchor=\"middle\" class=\"t\">Fixed Axes (x, y, z)</text>\n  <text x=\"138\" y=\"88\" text-anchor=\"middle\" class=\"s\">Latest fixed move goes furthest LEFT</text>\n  <text x=\"138\" y=\"104\" text-anchor=\"middle\" class=\"s\">... · T_fixed2 · T_fixed1</text>\n\n  <rect x=\"282\" y=\"34\" width=\"176\" height=\"64\" class=\"cbox\"/>\n  <text x=\"370\" y=\"62\" text-anchor=\"middle\" class=\"t\" style=\"fill:#7c3aed\">Initial Frame B_old</text>\n  <text x=\"370\" y=\"82\" text-anchor=\"middle\" class=\"s\">(Omit if B_old = I)</text>\n\n  <rect x=\"478\" y=\"18\" width=\"248\" height=\"96\" class=\"mbox\"/>\n  <text x=\"602\" y=\"45\" text-anchor=\"middle\" class=\"t\" style=\"fill:#0d9488\">POST-MULTIPLY (RIGHT) →</text>\n  <text x=\"602\" y=\"67\" text-anchor=\"middle\" class=\"t\">Moving Axes (n, o, a)</text>\n  <text x=\"602\" y=\"88\" text-anchor=\"middle\" class=\"s\">Latest moving move goes furthest RIGHT</text>\n  <text x=\"602\" y=\"104\" text-anchor=\"middle\" class=\"s\">T_mov1 · T_mov2 · ...</text>\n</svg></div><div class=\"formula-box\"><div class=\"math-line\">Rot(x/n,θ)=<table class=\"mat\"><tbody><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>Cθ</td><td>−Sθ</td><td>0</td></tr><tr><td>0</td><td>Sθ</td><td>Cθ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp; Rot(y/o,θ)=<table class=\"mat\"><tbody><tr><td>Cθ</td><td>0</td><td>Sθ</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>−Sθ</td><td>0</td><td>Cθ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp; Rot(z/a,θ)=<table class=\"mat\"><tbody><tr><td>Cθ</td><td>−Sθ</td><td>0</td><td>0</td></tr><tr><td>Sθ</td><td>Cθ</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table></div><div class=\"math-line\" style=\"margin-top:10px;\">T<sup>−1</sup> = <table class=\"mat\"><tbody><tr><td>n<sub>x</sub></td><td>n<sub>y</sub></td><td>n<sub>z</sub></td><td>−(p·n)</td></tr><tr><td>o<sub>x</sub></td><td>o<sub>y</sub></td><td>o<sub>z</sub></td><td>−(p·o)</td></tr><tr><td>a<sub>x</sub></td><td>a<sub>y</sub></td><td>a<sub>z</sub></td><td>−(p·a)</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;&nbsp;|&nbsp;&nbsp; <b>Camera on Link k:</b> &nbsp; <sup>E</sup>T<sub>obj</sub> = (<sup>H</sup>T<sub>E</sub>)<sup>−1</sup> (<sup>k</sup>T<sub>H</sub>)<sup>−1</sup> · <sup>k</sup>T<sub>cam</sub> · <sup>cam</sup>T<sub>obj</sub></div></div>"
    },
    {
      "id": "ch2-pos-orient",
      "short": "Ch.2: Cyl/Sph/RPY/Euler",
      "title": "4. Cylindrical, Spherical, RPY & Euler Matrices + Inverse Formulas",
      "titleAr": "4. مصفوفات الأسطواني والكروي و RPY و Euler وحلولها العكسية",
      "en": "• <strong>Cylindrical:</strong> <code>T<sub>cyl</sub> = Trans(0,0,ℓ)·Rot(z,α)·Trans(r,0,0)</code> · Restore: <code>·Rot(a,−α)</code> · IK: <code>ℓ=p<sub>z</sub>, r=√(p<sub>x</sub>²+p<sub>y</sub>²), α=ATAN2(p<sub>y</sub>,p<sub>x</sub>)</code>.<br>• <strong>Spherical:</strong> <code>T<sub>sph</sub> = Rot(z,γ)·Rot(y,β)·Trans(0,0,r)</code> · Restore: <code>·Rot(o,−β)·Rot(a,−γ)</code> · IK: <code>r=√(p<sub>x</sub>²+p<sub>y</sub>²+p<sub>z</sub>²), cos β=p<sub>z</sub>/r, tan γ=p<sub>y</sub>/p<sub>x</sub></code> (element (3,2) is always 0!).<br>• <strong>RPY (a→o→n):</strong> <code>Rot(a,φ<sub>a</sub>)·Rot(o,φ<sub>o</sub>)·Rot(n,φ<sub>n</sub>)</code> · <code>φ<sub>a</sub>=ATAN2(n<sub>y</sub>,n<sub>x</sub>)</code>, <code>φ<sub>o</sub>=ATAN2(−n<sub>z</sub>, n<sub>x</sub>Cφ<sub>a</sub>+n<sub>y</sub>Sφ<sub>a</sub>)</code>.<br>• <strong>Euler (a→o→a):</strong> <code>Rot(a,φ)·Rot(o,θ)·Rot(a,ψ)</code> · <code>φ=ATAN2(a<sub>y</sub>,a<sub>x</sub>)</code>, <code>θ=ATAN2(a<sub>x</sub>Cφ+a<sub>y</sub>Sφ, a<sub>z</sub>)</code>.",
      "ar": "تذكّر: في RPY و Euler الدورانات كلها حول المحاور المتحركة <code>(n, o, a)</code> حتى لا يتغير موقع نقطة الأصل. ولروبوت 6 محاور نضرب مصفوفة الموقع × مصفوفة التوجيه.",
      "extraHtml": "<div class=\"formula-box\"><div class=\"math-line\">T<sub>cyl</sub>=<table class=\"mat\"><tbody><tr><td>Cα</td><td>−Sα</td><td>0</td><td>rCα</td></tr><tr><td>Sα</td><td>Cα</td><td>0</td><td>rSα</td></tr><tr><td>0</td><td>0</td><td>1</td><td>ℓ</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table> &nbsp;&nbsp; T<sub>sph</sub>=<table class=\"mat\"><tbody><tr><td>CβCγ</td><td>−Sγ</td><td>SβCγ</td><td>rSβCγ</td></tr><tr><td>CβSγ</td><td>Cγ</td><td>SβSγ</td><td>rSβSγ</td></tr><tr><td>−Sβ</td><td>0</td><td>Cβ</td><td>rCβ</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table></div></div>"
    },
    {
      "id": "ch2-dh",
      "short": "Ch.2: D-H Table & A_n",
      "title": "5. Denavit–Hartenberg (D-H) 4 Steps, Parameters & Standard Matrix A_{n+1}",
      "titleAr": "5. جدول ومصفوفة دينافيت-هارتنبرج (D-H) والقواعد الأربع",
      "en": "1. Number joints 0 → H. &nbsp; 2. Assign Z along rotation axis (R) or sliding axis (P); Z<sub>H</sub> ∥ prev Z.<br>3. X<sub>n</sub> = common normal from Z<sub>n−1</sub> to Z<sub>n</sub> (Intersecting ⇒ a=0, X⊥plane; Parallel ⇒ along link; X<sub>0</sub> ∥ X<sub>u</sub>).<br>4. Parameters (n → n+1): <strong>θ</strong> (rot Z<sub>n</sub>: X<sub>n</sub>∥X<sub>n+1</sub>, R-var) · <strong>d</strong> (trans Z<sub>n</sub>: X<sub>n</sub>=X<sub>n+1</sub>, P-var) · <strong>a</strong> (trans X<sub>n+1</sub>: O<sub>n</sub>=O<sub>n+1</sub>) · <strong>α</strong> (rot X<sub>n+1</sub>: Z<sub>n</sub>=Z<sub>n+1</sub>).<br><strong>Never move along Y!</strong> Total: <code><sup>0</sup>T<sub>H</sub> = A<sub>1</sub>A<sub>2</sub>…A<sub>n</sub></code>.",
      "ar": "ترتيب المعاملات ثابت دائماً: <code>θ → d → a → α</code>. تأكد دائماً أن عدد المتغيرات في الجدول = عدد درجات الحرية (DOF) وأنه لا توجد أي حركة على محور Y!",
      "extraHtml": "<div class=\"diagram-box\" style=\"padding:12px;\">\n  <img src=\"assets/dh-cheatsheet.jpg\" alt=\"D-H Representation Cheat Sheet — Matrix, 4 Parameters (Z_old→Z_new, X_old→X_new) & Prismatic (P) Rule\" style=\"width:100%;max-width:700px;height:auto;border-radius:10px;border:1px solid var(--border);display:block;margin:0 auto;\" loading=\"lazy\" />\n  <div class=\"diagram-caption\">📄 ورقة ملخص D-H البصرية السريعة (تعمل أوفلاين): المصفوفة القياسية + قاعدة Old → New + ملاحظة المفصل الخطي Prismatic (P)</div>\n</div><div class=\"formula-box\"><div class=\"math-line\">A<sub>n+1</sub> = <table class=\"mat\"><tbody><tr><td>Cθ</td><td>−Sθ Cα</td><td>Sθ Sα</td><td>a Cθ</td></tr><tr><td>Sθ</td><td>Cθ Cα</td><td>−Cθ Sα</td><td>a Sθ</td></tr><tr><td>0</td><td>Sα</td><td>Cα</td><td>d</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table></div></div><div class=\"diagram-box\" style=\"margin-top:12px;\"><svg viewBox=\"0 0 740 270\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Right-Hand Rule for 3D Robot Frames (n x o = a) and D-H Angle Signs (+theta, +alpha)\">\n  <defs>\n    <marker id=\"arhrX\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#2563eb\"/></marker>\n    <marker id=\"arhrY\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"arhrZ\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#7c3aed\"/></marker>\n    <marker id=\"arhrP\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#0d9488\"/></marker>\n  </defs>\n  <style>\n    .trhr{font:700 12px Inter,sans-serif;fill:currentColor}\n    .srhr{font:600 10.5px Inter,sans-serif;fill:#64748b}\n    .xrhr{font:700 13px Inter,sans-serif;fill:#2563eb}\n    .yrhr{font:700 13px Inter,sans-serif;fill:#dc2626}\n    .zrhr{font:700 13px Inter,sans-serif;fill:#7c3aed}\n    .prhr{font:700 11.5px Inter,sans-serif;fill:#0d9488}\n    .crhr{fill:rgba(100,116,139,.07);stroke:rgba(100,116,139,.28);stroke-width:1.4;rx:10}\n    .hand{fill:#f1d3b3;stroke:#475569;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}\n  </style>\n\n  <!-- Title -->\n  <text x=\"16\" y=\"22\" class=\"trhr\" style=\"font-size:13.5px;\">🤚 Right-Hand Rule (قاعدة اليد اليمنى) — Frames, Cross Products &amp; D-H Angle Signs</text>\n\n  <!-- LEFT CARD: 3-Finger Cross Product Rule (x × y = z | n × o = a) -->\n  <rect x=\"14\" y=\"34\" width=\"352\" height=\"224\" class=\"crhr\"/>\n  <text x=\"28\" y=\"55\" class=\"trhr\" style=\"fill:#2563eb;\">1) 3-Finger Frame Rule (a × b = z · n × o = a)</text>\n\n  <!-- Dashed axis extensions -->\n  <line x1=\"214\" y1=\"62\" x2=\"214\" y2=\"214\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/>\n  <line x1=\"34\" y1=\"128\" x2=\"312\" y2=\"164\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/>\n  <line x1=\"68\" y1=\"200\" x2=\"306\" y2=\"112\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/>\n\n  <!-- Colored Orthogonal Arrows -->\n  <!-- Z / a x b UP (Purple) -->\n  <line x1=\"214\" y1=\"118\" x2=\"214\" y2=\"68\" stroke=\"#7c3aed\" stroke-width=\"3.2\" marker-end=\"url(#arhrZ)\"/>\n  <text x=\"226\" y=\"82\" class=\"zrhr\">z = a × b</text>\n  <text x=\"226\" y=\"96\" class=\"srhr\">Thumb (الإبهام) → a / X_n</text>\n\n  <!-- X / a LEFT-UP (Blue) -->\n  <line x1=\"118\" y1=\"138\" x2=\"48\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"3.2\" marker-end=\"url(#arhrX)\"/>\n  <text x=\"26\" y=\"122\" class=\"xrhr\">x (a)</text>\n  <text x=\"24\" y=\"146\" class=\"srhr\">Index (السبابة)</text>\n\n  <!-- Y / b DOWN-LEFT (Red) -->\n  <line x1=\"134\" y1=\"176\" x2=\"78\" y2=\"196\" stroke=\"#dc2626\" stroke-width=\"3.2\" marker-end=\"url(#arhrY)\"/>\n  <text x=\"36\" y=\"198\" class=\"yrhr\">y (b)</text>\n  <text x=\"24\" y=\"212\" class=\"srhr\">Middle (الوسطى)</text>\n\n  <!-- Clean Stylized Right Hand (Index pointing left, Middle pointing down-left, Thumb pointing up) -->\n  <path class=\"hand\" d=\"M294,162 L252,148 C242,144 236,134 232,120 C229,110 218,108 214,116 C211,123 216,136 216,144 C216,148 206,146 196,144 L126,134 C116,133 114,144 124,148 L184,158 L134,174 C124,178 128,189 139,186 L192,170 L204,174 C194,178 194,190 206,192 L242,194 C254,195 268,196 286,204 Z\"/>\n  <!-- Curled Ring & Pinky fingers -->\n  <path fill=\"#e7c29c\" stroke=\"#475569\" stroke-width=\"1.5\" d=\"M196,174 C188,174 186,184 196,186 L232,186 C238,186 240,178 232,176 Z\"/>\n  <path fill=\"#e7c29c\" stroke=\"#475569\" stroke-width=\"1.5\" d=\"M202,186 C196,187 196,196 205,197 L236,197 C242,197 242,189 235,188 Z\"/>\n\n  <!-- Bottom Cyclic Pill -->\n  <rect x=\"26\" y=\"220\" width=\"328\" height=\"28\" rx=\"7\" fill=\"rgba(37,99,235,.09)\" stroke=\"rgba(37,99,235,.32)\" stroke-width=\"1.1\"/>\n  <text x=\"190\" y=\"238\" text-anchor=\"middle\" class=\"trhr\" style=\"font-size:11px;\">n × o = a  ·  o × a = n  ·  a × n = o   (Reverse = −)</text>\n\n  <!-- RIGHT CARD: Thumb-Curl Sign Rule for D-H Angles (+theta, +alpha) -->\n  <rect x=\"378\" y=\"34\" width=\"348\" height=\"224\" class=\"crhr\"/>\n  <text x=\"392\" y=\"55\" class=\"trhr\" style=\"fill:#0d9488;\">2) Thumb-Curl Sign Rule (إشارة θ و α في D-H)</text>\n\n  <!-- Rotation Axis (Thumb) -->\n  <line x1=\"454\" y1=\"202\" x2=\"454\" y2=\"74\" stroke=\"#7c3aed\" stroke-width=\"3.2\" marker-end=\"url(#arhrZ)\"/>\n  <text x=\"454\" y=\"68\" text-anchor=\"middle\" class=\"zrhr\" style=\"font-size:11.5px;\">Axis (الإبهام 👍)</text>\n  <text x=\"454\" y=\"218\" text-anchor=\"middle\" class=\"srhr\">Z_old (for θ) / X_new (for α)</text>\n\n  <!-- Positive CCW Curl Arc -->\n  <path d=\"M412,126 C400,152 440,164 476,154 C502,146 504,126 488,118\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"2.8\" marker-end=\"url(#arhrP)\"/>\n  <text x=\"498\" y=\"132\" class=\"prhr\">+ Positive</text>\n  <text x=\"498\" y=\"146\" class=\"srhr\">(CCW · مع صوابعك)</text>\n\n  <!-- Negative CW Dashed Arc -->\n  <path d=\"M488,176 C476,190 432,190 416,174\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4 3\" marker-end=\"url(#arhrY)\"/>\n  <text x=\"498\" y=\"182\" class=\"yrhr\" style=\"font-size:11.5px;\">− Negative</text>\n  <text x=\"498\" y=\"195\" class=\"srhr\">(CW · عكس صوابعك)</text>\n\n  <!-- Right-side Quick D-H Lookup Box inside Right Card -->\n  <rect x=\"596\" y=\"68\" width=\"120\" height=\"146\" rx=\"8\" fill=\"rgba(13,148,136,.08)\" stroke=\"rgba(13,148,136,.35)\" stroke-width=\"1.2\"/>\n  <text x=\"656\" y=\"88\" text-anchor=\"middle\" class=\"trhr\" style=\"font-size:11px;\">📐 D-H Quick Check</text>\n  <text x=\"606\" y=\"110\" class=\"xrhr\" style=\"font-size:11.5px;\">For θ:</text>\n  <text x=\"606\" y=\"125\" class=\"srhr\">👍 on Z_old</text>\n  <text x=\"606\" y=\"139\" class=\"srhr\">↪ X_old → X_new</text>\n  <line x1=\"606\" y1=\"150\" x2=\"706\" y2=\"150\" stroke=\"rgba(100,116,139,.3)\" stroke-width=\"1\"/>\n  <text x=\"606\" y=\"168\" class=\"yrhr\" style=\"font-size:11.5px;\">For α:</text>\n  <text x=\"606\" y=\"183\" class=\"srhr\">👍 on X_new</text>\n  <text x=\"606\" y=\"197\" class=\"srhr\">↪ Z_old → Z_new</text>\n\n  <!-- Bottom Arabic Reminder Pill -->\n  <rect x=\"390\" y=\"220\" width=\"324\" height=\"28\" rx=\"7\" fill=\"rgba(13,148,136,.10)\" stroke=\"rgba(13,148,136,.34)\" stroke-width=\"1.1\"/>\n  <text x=\"552\" y=\"238\" text-anchor=\"middle\" class=\"trhr\" style=\"font-size:10.8px;\">الإبهام مع محور الدوران ← لِف صوابعك من المحور القديم للجديد!</text>\n</svg><div class=\"diagram-caption\">🤚 قاعدة اليد اليمنى السريعة: 3 أصابع للمحاور (n×o=a) + الإبهام مع محور الدوران لتحديد إشارة θ و α!</div></div>"
    },
    {
      "id": "final-blueprint",
      "short": "Final Blueprint",
      "title": "6. 🎯 ACE 322 Final Exam Blueprint (5 Expected Essays + Ch. 9 Exact Scope)",
      "titleAr": "6. 🎯 خريطة ليلة الفاينال (الـ 5 أسئلة المقالية المتوقعة + حدود شابتر 9 بدون Skip)",
      "en": "• <strong>1. Matrix Transforms:</strong> Write 4×4 <code>Trans/Rot</code> matrices + final equation for <code>P<sub>new</sub></code> &amp; <code>F<sub>new</sub></code> (Fixed <code>(x,y,z)</code> = Pre-multiply; Moving <code>(n,o,a)</code> = Post-multiply; ONLY <code>Rot(y)/Rot(o)</code> flips <code>±sin</code>!).<br>• <strong>2. D-H Representation:</strong> <strong>Frame Drawing + D-H Table («الرسمة والجدول»)</strong> — Table without drawing = ZERO! Practice <code>Pr. 2.18</code>, <code>Pr. 2.19 SCARA (2d₂)</code>, <code>Pr. 2.20</code>, <code>L05 Slide 15 (90°+θ₂)</code> &amp; Past Exams.<br>• <strong>3. Inverse Matrix T⁻¹ &amp; Camera Loop:</strong> <code>T⁻¹ = [R<sup>T</sup> | −R<sup>T</sup>p]</code> (4th col = <code>[−p·n, −p·o, −p·a, 1]<sup>T</sup></code>) + equate two loop paths to isolate <code>^E T<sub>obj</sub></code>.<br>• <strong>4. Ch. 1 Theory &amp; Workspace (+ IK):</strong> JIRA/RIA/AFR, 7 Components, 4 Programming Modes, Workspace Shape (Joint Types) vs. Dimensions (Link Lengths), Cylindrical/Spherical IK.<br>• <strong>5. Ch. 9 Sensors (ONLY 10 Points — Middle Formulas Skipped!):</strong> Sensor, Proximity vs. Switches, Switch types, Potentiometer, LVDT 3 core states, Absolute (<code>360°/2^N</code> + Gray Code) vs. Incremental (<code>360°/M</code>, <code>4X</code>), Strain Gage (<code>R=ρL/A</code>), &amp; <strong>Drawings: Adjacent Dummy Gauge + 3-Wire!</strong><br>• <strong>Note:</strong> Chapter 5 Trajectory Planning is <strong>NOT</strong> in your ACE 322 syllabus (Dr. Tarek ended curriculum at Lec 7 (Solving Session) `43:50`!).<br>• <strong>6. 🔥 Practical Lab Guaranteed Formula (Eng. Heba):</strong> <strong>Convert Signal to Voltage</strong> = <code><strong>((V<sub>ref max</sub> − V<sub>ref min</sub>) / (2<sup>12</sup> − 1)) × Value + V<sub>ref min</sub></strong></code> (12-bit MCP3208: <code>2<sup>12</sup> − 1 = 4095</code>)!",
      "ar": "• <strong>الأسئلة الـ 5 المتوقعة في المقالي:</strong> (1) مصفوفات التحويل والموضع الجديد للنقطة والـ Frame، (2) مسألة <strong>D-H (الرسمة والجدول)</strong>، (3) معكوس المصفوفة <strong>T⁻¹</strong> ومعادلة الكاميرا، (4) نظري شابتر 1 + الـ Workspace / IK، (5) شابتر 9 (الـ 10 نقط المطلوبة + <strong>رسمتي الـ Dummy Gauge و الـ 3-Wire</strong> زي الكويز).<br>• <strong>ملحوظة مريحة:</strong> شابتر 5 (Trajectory Planning) والقوانين الطويلة اللي في نص شابتر 9 (إثبات Gage Factor والـ Rosettes و Pressure Vessel) <strong>غير مقررة عليك</strong> — ركز 100% على الخريطة دي وامتحانات د. طارق السابقة!<br>• <strong>6. 🔥 قانون المعامل المضمون في الفاينال (تأكيد م. هبة):</strong> تحويل الإشارة الرقمية لجهد <code><strong>((V<sub>ref max</sub> − V<sub>ref min</sub>) / (2<sup>12</sup> − 1)) × Value + V<sub>ref min</sub></strong></code>!"
    },
    {
      "id": "ch9-sensors",
      "short": "Ch.9: Sensors Formulas",
      "title": "7. Chapter 9 Sensors — Exact 10 Required Exam Points (No Skipped Derivations!)",
      "titleAr": "7. حساسات شابتر 9 — الـ 10 نقط المطلوبة بالضبط (بدون القوانين والإثباتات الملغية!)",
      "en": "• <strong>Sensor vs. Proximity vs. Switches:</strong> Sensor converts physical quantity → electrical signal. <strong>Proximity:</strong> non-contact (inductive/capacitive/optical/magnetic, no wear). <strong>Switches:</strong> mechanical contact (Limit, Microswitch, Reed, Optical; NO/NC/SPDT).<br>• <strong>Potentiometer:</strong> Analog variable resistor (voltage divider) for linear/rotary joint position.<br>• <strong>LVDT (3 Core States):</strong> 1 AC primary + 2 series-opposing secondaries + movable iron core ⇒ <strong>Center (Null):</strong> <code>V<sub>out</sub> = 0</code> · <strong>Right (+x):</strong> <code>V<sub>out</sub> ∝ +x</code> (0° phase) · <strong>Left (−x):</strong> <strong>180° phase shift</strong> (detected by demodulator).<br>• <strong>Absolute Encoder:</strong> <code>N</code> tracks, remembers position after power-off, Resolution = <code><strong>360° / 2<sup>N</sup></strong></code> (6 tracks = 64 pos = <code>5.625°</code>). Multi-bit transition glitch fixed by <strong>Gray Code</strong> (<code>B<sub>msb</sub>=G<sub>msb</sub>, B<sub>i</sub>=B<sub>i+1</sub>⊕G<sub>i</sub></code>).<br>• <strong>Incremental Encoder:</strong> Channels A &amp; B 90° apart (+ Z index), loses position on power-off; Resolution = <code><strong>360° / M</strong></code> (1X) or <code><strong>360° / (4M)</strong></code> (4X quadrature).<br>• <strong>Strain Gage &amp; Bridge Compensation:</strong> Measures strain/force/torque; resistance factors <code><strong>R = ρL / A</strong></code> (Length <code>L</code>, Area <code>A</code>, Resistivity <code>ρ</code>). Balance: <code>R<sub>1</sub>/R<sub>2</sub> = R<sub>3</sub>/R<sub>4</sub></code>. Fix Temperature → unloaded <strong>Dummy Gage in ADJACENT arm</strong>; fix Leadwires → <strong>3-Wire hookup</strong>!",
      "ar": "• <strong>الـ 10 نقط المطلوبة فقط (بدون إثباتات أو Rosettes أو Pressure Vessel):</strong> تعريف الحساس ← الفرق بين Proximity (بدون تلامس) والـ Switches (تلامس) وأنواعها ← الـ Potentiometer للموضع ← الـ LVDT (المنتصف = 0، اليمين والشمال بفرق طور 180°) ← دقة الـ Absolute (<code>360°/2^N</code> وحل مشكلته بـ Gray Code) والـ Incremental (<code>360°/M</code> و <code>4X</code>) ← الـ Strain Gage وعوامل <code>R=ρL/A</code> وعلاج الحرارة (Dummy Gauge مجاور) والأسلاك (3-Wire)!",
      "extraHtml": "<div class=\"diagram-box\"><svg viewBox=\"0 0 700 190\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Wheatstone Bridge and Gray-to-Binary XOR\">\n  <style>\n    .t{font:700 12px Inter,sans-serif;fill:currentColor}\n    .s{font:600 11px Inter,sans-serif;fill:#64748b}\n    .ln{stroke:currentColor;stroke-width:2;fill:none}\n    .acc{stroke:#2563eb;stroke-width:2;fill:rgba(37,99,235,.12)}\n    .teal{stroke:#0d9488;stroke-width:2;fill:rgba(13,148,136,.12)}\n  </style>\n  <!-- Wheatstone Bridge -->\n  <g transform=\"translate(20,10)\">\n    <text x=\"145\" y=\"14\" text-anchor=\"middle\" class=\"t\">Wheatstone Bridge (Quarter / Half Bridge)</text>\n    <polygon points=\"145,32 230,95 145,158 60,95\" class=\"ln\"/>\n    <circle cx=\"145\" cy=\"32\" r=\"4\" fill=\"#2563eb\"/><text x=\"155\" y=\"36\" class=\"s\">+Vex</text>\n    <circle cx=\"145\" cy=\"158\" r=\"4\" fill=\"#2563eb\"/><text x=\"155\" y=\"164\" class=\"s\">GND</text>\n    <circle cx=\"60\" cy=\"95\" r=\"4\" fill=\"#0d9488\"/><text x=\"42\" y=\"99\" class=\"t\">A</text>\n    <circle cx=\"230\" cy=\"95\" r=\"4\" fill=\"#0d9488\"/><text x=\"242\" y=\"99\" class=\"t\">B</text>\n    <line x1=\"64\" y1=\"95\" x2=\"226\" y2=\"95\" stroke=\"#0d9488\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/>\n    <rect x=\"116\" y=\"82\" width=\"58\" height=\"26\" rx=\"6\" class=\"teal\"/>\n    <text x=\"145\" y=\"99\" text-anchor=\"middle\" class=\"t\">V_out</text>\n    <text x=\"86\" y=\"57\" class=\"t\" style=\"fill:#2563eb\">R1 (Active)</text>\n    <text x=\"195\" y=\"57\" class=\"t\">R2</text>\n    <text x=\"72\" y=\"142\" class=\"t\" style=\"fill:#0d9488\">R4 (Dummy/Pot)</text>\n    <text x=\"198\" y=\"142\" class=\"t\">R3</text>\n  </g>\n  <!-- Servo PWM Waveform -->\n  <g transform=\"translate(355,10)\">\n    <text x=\"165\" y=\"14\" text-anchor=\"middle\" class=\"t\">50 Hz Servo PWM Signal (T = 20 ms)</text>\n    <line x1=\"20\" y1=\"65\" x2=\"315\" y2=\"65\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n    <path d=\"M20,65 L40,65 L40,32 L72,32 L72,65 L260,65 L260,32 L292,32 L292,65 L315,65\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\"/>\n    <text x=\"56\" y=\"27\" text-anchor=\"middle\" class=\"s\" style=\"fill:#2563eb\">1.0 ms → 0° (5%)</text>\n    <line x1=\"20\" y1=\"115\" x2=\"315\" y2=\"115\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n    <path d=\"M20,115 L40,115 L40,82 L88,82 L88,115 L260,115 L260,82 L308,82 L308,115 L315,115\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"2.4\"/>\n    <text x=\"70\" y=\"77\" text-anchor=\"middle\" class=\"s\" style=\"fill:#0d9488\">1.5 ms → 90° (7.5%)</text>\n    <line x1=\"20\" y1=\"165\" x2=\"315\" y2=\"165\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n    <path d=\"M20,165 L40,165 L40,132 L104,132 L104,165 L260,165 L260,132 L315,132\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.4\"/>\n    <text x=\"76\" y=\"127\" text-anchor=\"middle\" class=\"s\" style=\"fill:#d97706\">2.0 ms → 180° (10%)</text>\n    <text x=\"168\" y=\"180\" text-anchor=\"middle\" class=\"s\">Period T = 20 ms (Frequency f = 50 Hz)</text>\n  </g>\n</svg></div>"
    },
    {
      "id": "sec-1-3-cheat",
      "short": "🔧 Sec 1–3: RPi & GPIO",
      "title": "8. Sections 1–3: Raspberry Pi 4 Hardware, Terminal, LED, Buttons, Traffic & LDR",
      "titleAr": "8. سكاشن 1–3: هاردوير الراسبيري باي، أوامر اللينكس، الليد والزرار، إشارة المرور وحساس الضوء",
      "en": "• <strong>Sec 1 (RPi 4B):</strong> SoC <code>BCM2711</code> (CPU+GPU), PMIC <code>MXL7704-P4</code>, 40-pin GPIO (<strong>3.3 V logic!</strong>), <code>DSI</code> = Display vs <code>CSI</code> = Camera, RAM = volatile vs microSD = permanent.<br>• <strong>USB 2.0 (Black) vs USB 3.0 (Blue):</strong> <code>480 Mbps</code> / 1-way / 4 lines vs <code><strong>4,800 Mbps (10×)</strong></code> / Bi-directional / 8 lines.<br>• <strong>BCM vs BOARD Trap:</strong> <code>BCM</code> = GPIO chip number (<code>GPIO18 = Physical Pin 12</code>); <code>BOARD</code> = physical header pin (<code>Pin 1=3.3V, Pin 2=5V, Pin 18=GPIO24</code>).<br>• <strong>Sec 2 (Headless Setup &amp; LED):</strong> <code>cmdline.txt → ip=192.168.137.2</code> + empty <code>ssh</code> file · PC IPv4 <code>192.168.137.1</code> / <code>255.255.255.0</code> · PuTTY Port <code>22</code> · RealVNC.<br>• <strong>Terminal Commands:</strong> <code>pinout</code> (40-pin map), <code>pwd</code>, <code>ls</code>, <code>cd</code>, <code>nano file.py</code> (Ctrl+X → Y → Enter), <code>sudo python file.py</code>.<br>• <strong>LED Resistor &amp; Pull-Up:</strong> <code>R = (V<sub>s</sub> − V<sub>LED</sub>)/I = (5−3)/0.02 = <strong>100 Ω</strong></code> · With <code>GPIO.PUD_UP</code>, unpressed = <code>HIGH</code>, pressed to GND = <code><strong>LOW</strong></code> (LED=21, SW=15).<br>• <strong>Sec 3 (Toggle, Traffic &amp; LDR):</strong> Toggle reverses <code>led_state = not led_state</code> (RPi: <code>sleep(0.5)</code> debounce; MicroPython Pico: <code>button_pressed</code> lock). Traffic: <code>Red=9 (3s) → R+Y=9,10 (2s) → Green=11 (5s)</code>. LDR: <strong>Light ↑ ⇒ Resistance ↓</strong> (pins: VCC, GND, DO, AO).",
      "ar": "• <strong>سكشن 1:</strong> معالج <code>BCM2711</code>، منظم طاقة <code>MXL7704-P4</code>، منافذ <code>USB 3.0</code> الزرقاء أسرع 10 مرات (<code>4800 Mbps</code> و8 خطوط)، <code>DSI</code> للشاشة و<code>CSI</code> للكاميرا، والـ GPIO يشتغل بـ <code>3.3V</code>.<br>• <strong>سكشن 2:</strong> مقاومة الليد <code>100 Ω</code>، وفي <code>PUD_UP</code> ضغط الزرار يقرأ <code>LOW (0)</code>، وIP ثابت <code>192.168.137.2</code> وبورت <code>PuTTY 22</code>.<br>• <strong>سكشن 3:</strong> إشارة المرور <code>أحمر 3ث ← أحمر+أصفر 2ث ← أخضر 5ث</code> (أطراف 9, 10, 11)، وفي حساس الضوء <code>LDR</code> العلاقة <strong>عكسية</strong> (النور يزيد ← المقاومة تقل)."
    },
    {
      "id": "sec-4-5-cheat",
      "short": "📡 Sec 4–5: Sensors & SPI",
      "title": "9. Sections 4–5: Ultrasonic HC-SR04, DHT11 Protocol & SPI MCP3208 12-Bit ADC",
      "titleAr": "9. سكاشن 4–5: حساس المسافة Ultrasonic، بروتوكول DHT11، والمحوّل التماثلي MCP3208 عبر SPI",
      "en": "• <strong>Sec 4 — HC-SR04 Ultrasonic:</strong> <code>Trig=11 (OUT)</code> needs <code>≥10 µs (0.00001 s)</code> HIGH pulse → emits <code>40 kHz</code> burst (<code>30°</code> cone, best <code>±15°</code>) → measure <code>Echo=13 (IN)</code> HIGH time <code>T</code>.<br>• <strong>Distance Formula:</strong> At 20°C: <code>Dist(cm) = (T × 343 / 2) × 100</code> · <strong>Sec 5 Temp-Compensated:</strong> <code><strong>Dist(cm) = (T / 2) × (331 + 0.6 × Temp) × 100</strong></code> (don't forget <code>× 100</code>!). Lab thresholds: <code>d &lt; 10 cm</code> → Buzzer (15); <code>10 ≤ d ≤ 40 cm</code> → LED (18).<br>• <strong>DHT11 (GPIO 17, 5–10 kΩ Pull-Up):</strong> <code>0–50°C (±2°)</code>, <code>20–90% RH (±5%)</code>, <strong>40 bits (~4 ms)</strong> = 5 bytes (RH int, RH dec, T int, T dec, Checksum). Start: MCU pulls LOW <code>≥18 ms</code> → wait <code>20–40 µs</code> → DHT responds <code>80 µs LOW + 80 µs HIGH</code> → each bit = <code>50 µs LOW</code> + (<code>26–28 µs HIGH = '0'</code> vs <code>70 µs HIGH = '1'</code>).<br>• <strong>Sec 5 — MCP3208 (8-Ch, 12-Bit 0–4095) over SPI0:</strong> RPi has NO built-in ADC. Command: <code>spi.xfer2([6 + ((ch &amp; 4) &gt;&gt; 2), (ch &amp; 3) &lt;&lt; 6, 0])</code> → Decode: <code><strong>val = ((adc[1] &amp; 15) &lt;&lt; 8) + adc[2]</strong></code> → Voltage: <code>V = 3.3 × val / 4095</code>.",
      "ar": "• <strong>الـ Ultrasonic:</strong> نبضة Trigger مدتها <code>10 µs</code> وتردد <code>40 kHz</code>؛ مع تعويض الحرارة <code>(T/2)×(331 + 0.6×Temp)×100</code> (بالسم!)؛ أقل من 10سم يشتغل Buzzer ومن 10 لـ 40سم ينور LED.<br>• <strong>الـ DHT11 (طرف 17):</strong> يرسل 40 بت (5 بايت آخرهم Checksum)؛ التفريق بين 0 و 1 بمدة الـ HIGH بعد 50µs LOW (<code>26–28µs = 0</code> و <code>70µs = 1</code>).<br>• <strong>الـ MCP3208 (12-bit: 0–4095):</strong> فك الـ 12 بت يكون بـ <code>((adc[1] &amp; 15) &lt;&lt; 8) + adc[2]</code> والجهد <code>3.3 × val / 4095</code>.",
      "extraHtml": "<div class=\"table-wrap\"><table class=\"study-table\">\n      <thead><tr><th>SPI0 Signal</th><th>BCM GPIO</th><th>Physical Pin</th><th>Role · الوظيفة</th></tr></thead>\n      <tbody>\n        <tr><td><code>MOSI (PICO)</code></td><td><strong>GPIO 10</strong></td><td>Pin 19</td><td>Master Out → Slave In (sends channel select bits to MCP3208)</td></tr>\n        <tr><td><code>MISO (POCI)</code></td><td><strong>GPIO 9</strong></td><td>Pin 21</td><td>Master In ← Slave Out (reads 12-bit ADC result back to RPi)</td></tr>\n        <tr><td><code>SCLK</code></td><td><strong>GPIO 11</strong></td><td>Pin 23</td><td>Serial Clock (<code>spi.max_speed_hz = 1000000</code> = 1 MHz)</td></tr>\n        <tr><td><code>CE0 / CE1 (CS)</code></td><td><strong>GPIO 8 / 7</strong></td><td>Pin 24 / 26</td><td>Chip Select (Active-LOW: <code>spi.open(0, 0)</code> uses CE0 = GPIO 8)</td></tr>\n      </tbody>\n    </table></div>"
    },
    {
      "id": "sec-6-7-cheat",
      "short": "⚡ Sec 6–7: PWM & DC Motor",
      "title": "10. Sections 6–7: PWM, Bipolar ADC Scaling, DC Motors, Back EMF & H-Bridge",
      "titleAr": "10. سكاشن 6–7: الـ PWM، قانون الـ Bipolar ADC، موتور DC، والـ Back EMF والـ H-Bridge",
      "en": "• <strong>Sec 6 — PWM Formulas:</strong> <code>Duty Cycle D = t<sub>H</sub> / (t<sub>H</sub> + t<sub>L</sub>) = t<sub>H</sub> / T</code> · <code>V<sub>avg</sub> = D × V<sub>in</sub></code> (on 3.3 V Pi: 50% → <code>1.65 V</code>) · <code>GPIO.PWM(pin, 1000)</code> → <code>pwm.start(0)</code> → <code>pwm.ChangeDutyCycle(0..100)</code>.<br>• <strong>4 Hardware PWM Pins = ONLY 2 Channels:</strong> <code>PWM0</code> = <strong>GPIO 18 (Pin 12)</strong> &amp; <strong>GPIO 12 (Pin 32)</strong> · <code>PWM1</code> = <strong>GPIO 13 (Pin 33)</strong> &amp; <strong>GPIO 19 (Pin 35)</strong>.<br>• <strong style='color:var(--danger);'>🔥 Convert Signal to Voltage (Eng. Heba Guaranteed Final Formula!):</strong> <code><strong>V<sub>out</sub> = ((V<sub>max</sub> − V<sub>min</sub>) / 4095) × value + V<sub>min</sub></strong></code> (on <code>[−5 V, +5 V]</code>: <code>0 → −5V</code>, <code>2047.5 → 0V</code>, <code>4095 → +5V</code>).<br>• <strong>Sec 7 — DC Motor &amp; 2N3904 Switch:</strong> Stationary: <em>Field System (Stator) &amp; Brushes</em>; Rotating: <em>Armature (Rotor) &amp; Commutator</em>. Always use <strong>Collector-Load</strong> (Emitter at GND → full saturation at 0.7 V; Emitter-load caps motor at <code>3.3 − 0.7 = 2.6 V</code>!).<br>• <strong>Back EMF &amp; Flyback Diode D1:</strong> Place <code>D1</code> in parallel with motor, <strong>REVERSE-BIASED</strong> (Cathode/bar to <code>+V</code>) to absorb inductive turn-off voltage spikes.<br>• <strong>4-Transistor H-Bridge &amp; BA6208F:</strong> Turn ON <strong>diagonal pairs only</strong> (<code>Q4+Q1</code> Forward; <code>Q2+Q3</code> Reverse). Turning ON same side (<code>Q4+Q3</code> or <code>Q2+Q1</code>) causes a destructive <strong>Shoot-Through Short Circuit!</strong> Lab 7 code (<code>IN1=17, IN2=18</code>): 5s CW → 1s Stop → 5s CCW → 1s Stop = <strong>12 s cycle</strong>.",
      "ar": "• <strong style='color:var(--danger);'>🔥 قانون مضمون في الفاينال (تأكيد م. هبة — Convert Signal to Voltage):</strong> <code>V = ((V<sub>ref max</sub> − V<sub>ref min</sub>) / (2<sup>12</sup> − 1)) × Value + V<sub>ref min</sub></code> (للمحول 12-bit المقام <code>4095</code>، وعلى مدى <code>[−5V, +5V]</code>: 0 ← −5V، 1024 ← −2.5V، 2048 ← 0V، 3071 ← +2.5V، 4095 ← +5V).<br>• <strong>سكشن 6 (PWM):</strong> متوسط الجهد <code>D × 3.3V</code>، وأطراف الهاردوير 4 لكنهم <strong>قناتين بس</strong> (<code>PWM0: GPIO 18/12</code> و <code>PWM1: GPIO 13/19</code>)، وقانون الـ Bipolar ADC يحول مدى 0–4095 لأي مدى <code>[V_min, V_max]</code>.<br>• <strong>سكشن 7 (DC Motor):</strong> توصيل الموتور على الـ <strong>Collector</strong> أفضل من الـ Emitter (عشان الـ Emitter بيقفل عند 2.6V)، ودايود الحماية <code>D1</code> يركب <strong>عكسي</strong> بالتوازي مع الموتور لحماية الترانزستور من الـ Back EMF، وفي الـ H-Bridge نشغّل الأقطار المتقابلة فقط عشان ما يحصلش <strong>Short Circuit (Shoot-Through)</strong>!"
    },
    {
      "id": "sec-8-9-cheat",
      "short": "🤖 Sec 8–9: L298N, Servo, Stepper",
      "title": "11. Sections 8–9: L298N, Servo (50 Hz), Stepper Motors & Complete Lab Pinout Map",
      "titleAr": "11. سكاشن 8–9: درايفر L298N، السيرفو (50Hz)، الـ Stepper وجدول كل أطراف السكاشن 1–9",
      "en": "• <strong>Sec 8 — L298N Dual H-Bridge:</strong> <strong>⚠️ Pin Trap:</strong> <code>VS</code> = Motor Supply (5–12 V), <code><strong>VSS = Logic Supply (5–7 V — NOT GND!)</strong></code>, Common GND with RPi! <code>ENA/ENB</code> = PWM speed enable. Truth Table: <code>0,0</code> or <code>1,1</code> = OFF · <code>1,0</code> = Forward · <code>0,1</code> = Backward.<br>• <strong>Servo Motor (Closed-Loop: DC + Gearbox + Pot + Control):</strong> Strictly <strong>50 Hz (T = 20 ms)</strong>! <code>0° = 1.0 ms (5%)</code> · <code>90° = 1.5 ms (7.5%)</code> · <code>180° = 2.0 ms (10%)</code> ⇒ <code><strong>Duty(%) = 5 + θ / 36</strong></code>. Wires: Brown = GND, Red = +5V, Orange = Signal (<code>GPIO 18</code>). <code>SG90</code> = 180°, <code>MG996R</code> = 120°.<br>• <strong>Sec 9 — Stepper Motors:</strong> <strong>Unipolar</strong> (5–6 wires, center tap, lower torque) vs <strong>Bipolar</strong> (4 wires A+/A−/B+/B−, higher torque, needs Dual H-Bridge <code>L293D / L298N</code>). <code>Steps/rev = 360° / StepAngle</code> (NEMA 17: <code>1.8° → 200 steps/rev</code>; Slide 4 8-pole/6-tooth: <code>360/6 − 360/8 = 15° → 24 steps/rev</code>).<br>• <strong>Stepper vs. Servo:</strong> Stepper = Open-loop (no encoder), very strong holding torque, loses torque at high speed, runs hot, can lose steps. Servo = Closed-loop, high torque at high speed, cooler, self-corrects error.<br>• <strong>L293D Pins:</strong> Pin 8 = Motor supply (+9V), Pin 16 = Logic supply (3.3V/5V). Full-step sequence (pins <code>12, 13, 18, 19</code>): <code>[[1,1,0,0],[0,1,1,0],[0,0,1,1],[1,0,0,1]]</code>; reverse direction with <code>[::-1]</code>.",
      "ar": "• <strong>L298N:</strong> <code>VS</code> تغذية الموتور (5–12V) و <code>VSS</code> تغذية المنطق (5–7V مش أرضي!) و <code>ENA/ENB</code> للسرعة بالـ PWM.<br>• <strong>السيرفو (50 Hz = 20 ms):</strong> القانون المباشر <code>Duty% = 5 + θ/36</code> (0°=5%، 90°=7.5%، 180°=10%).<br>• <strong>الـ Stepper:</strong> ثنائي القطب 4 أسلاك وعزمه أعلى ويحتاج H-Bridge (`L293D/L298N`)، مفتوح الدائرة بعكس السيرفو المغلق، وتُعكس حركته بـ <code>[::-1]</code>.",
      "extraHtml": "<div class=\"table-wrap\"><table class=\"study-table\">\n      <thead><tr><th>Section / Lab</th><th>Hardware</th><th>BCM GPIO Pins Used</th><th>Key Constant / Note</th></tr></thead>\n      <tbody>\n        <tr><td><strong>Sec 2</strong></td><td>LED / Push Button</td><td>LED = <code>18</code> (or <code>21</code>), SW = <code>15</code> (PUD_UP)</td><td><code>R = 100 Ω</code> · Pressed = <code>LOW</code></td></tr>\n        <tr><td><strong>Sec 3</strong></td><td>Traffic / LDR / Pico</td><td>Traffic R/Y/G = <code>9, 10, 11</code> · LDR/LED = <code>7, 8</code></td><td>3s R → 2s R+Y → 5s G · Pico: Pin(22), Pin(6)</td></tr>\n        <tr><td><strong>Sec 4</strong></td><td>HC-SR04 + DHT11</td><td>Trig=<code>11</code>, Echo=<code>13</code>, LED=<code>18</code>, Buz=<code>15</code>, DHT=<code>17</code></td><td>Trig <code>10 µs</code> · &lt;10cm Buz · 10–40cm LED</td></tr>\n        <tr><td><strong>Sec 5</strong></td><td>MCP3208 (SPI0)</td><td>MOSI=<code>10</code>, MISO=<code>9</code>, SCLK=<code>11</code>, CE0=<code>8</code></td><td>12-bit (0–4095), 1 MHz clock, <code>V_ref = 3.3V</code></td></tr>\n        <tr><td><strong>Sec 6</strong></td><td>Hardware PWM</td><td>PWM0 = <code>18 (Pin12), 12 (Pin32)</code> · PWM1 = <code>13, 19</code></td><td>1000 Hz LED · Bipolar ADC <code>[-5,+5V]</code></td></tr>\n        <tr><td><strong>Sec 7–8</strong></td><td>DC Motor / L298N / Servo</td><td>IN1/IN2/PWM = <code>17, 18, 19</code> · Servo = <code>18</code></td><td>L298N <code>VS</code> vs <code>VSS</code> · Servo <code>50 Hz</code></td></tr>\n        <tr><td><strong>Sec 9</strong></td><td>Bipolar Stepper</td><td>IN1–IN4 = <code>12, 13, 18, 19</code></td><td>Reorder <code>[IN1,IN3,IN2,IN4]</code> · <code>sleep</code> outside loop!</td></tr>\n      </tbody>\n    </table></div>"
    },
    {
      "id": "labs-bugs-cheat",
      "short": "🐛 15 Lab Slide Bugs",
      "title": "12. Master Lab Exam 'Spot the Printed Slide Bug' (15 Real Bugs) & Python Details",
      "titleAr": "12. جدول الـ 15 خطأ المطبوعة في سلايدات السكاشن (أسئلة «صحح الكود» المضمونة!) + تفاصيل بايثون",
      "en": "Every real syntax, logic, unit, and hardware bug printed across Sections 2–9 slides — guaranteed high-yield material for Lab/Written 'Find the Error' questions:",
      "ar": "كل الأخطاء الحقيقية المطبوعة في أكواد سلايدات المعامل من سكشن 2 لحد سكشن 9 وتصحيحها وتأثير كل خطأ في الامتحان:",
      "extraHtml": "<div class=\"table-wrap\"><table class=\"study-table\">\n        <thead><tr><th>Lab</th><th>Printed Slide Bug</th><th>Correct Fix</th><th>Exam Effect / Consequence</th></tr></thead>\n        <tbody>\n          <tr><td><strong>2, 3</strong></td><td><code>except keyboardInterrupt</code></td><td><code>except KeyboardInterrupt</code></td><td><code>NameError</code> on Ctrl+C</td></tr>\n          <tr><td><strong>3</strong></td><td><code>led_state==ture</code>, <code>Pin_led</code></td><td><code>True</code>, <code>pin_led</code></td><td><code>NameError</code> on first press</td></tr>\n          <tr><td><strong>3</strong></td><td>Light sensor print HIGH/LOW</td><td>Swap HIGH / LOW messages</td><td>Printed message contradicts LED</td></tr>\n          <tr><td><strong>4</strong></td><td><code>stewarnings</code>, <code>Ture</code>, unindented <code>else:</code></td><td><code>setwarnings</code>, <code>True</code>, indent body</td><td><code>AttributeError</code> / <code>IndentationError</code></td></tr>\n          <tr><td><strong>5</strong></td><td><code>((T/2)*((temp*.6)+331)</code></td><td><code>(T/2)*((temp*.6)+331)*100</code></td><td>Missing <code>)</code> AND outputs <strong>meters</strong>, not cm!</td></tr>\n          <tr><td><strong>5</strong></td><td><code>While True:</code> &amp; <code>ReadChannel3208(4)</code></td><td><code>while True:</code> &amp; <code>ReadChannel3208(0)</code></td><td><code>SyntaxError</code>; reads wrong ADC channel</td></tr>\n          <tr><td><strong>5, 6</strong></td><td><code>time.sleep(100)</code></td><td><code>time.sleep(0.1)</code></td><td>Waits 100 seconds per reading!</td></tr>\n          <tr><td><strong>6</strong></td><td><code>// enable SPI</code></td><td><code># enable SPI</code></td><td><code>SyntaxError</code> (C comment in Python)</td></tr>\n          <tr><td><strong>6</strong></td><td><code>GPIO.PWM(ledpin,1000)</code> (no setup)</td><td><code>GPIO.setup(PWM_PIN, OUT)</code> then <code>PWM_PIN</code></td><td><code>NameError</code> / RuntimeError</td></tr>\n          <tr><td><strong>6</strong></td><td><code>duty = voltage/3.3</code> (or <code>val/4095</code>)</td><td>Multiply by <strong><code>* 100</code></strong></td><td>Outputs 0–1% duty — LED stays almost dark!</td></tr>\n          <tr><td><strong>8</strong></td><td><code>pulse=(0.001+(angle/180)*(.002-.001)</code></td><td>Add missing closing <code>)</code></td><td><code>SyntaxError</code></td></tr>\n          <tr><td><strong>8</strong></td><td><code>range(0, 180, 20)</code></td><td><code>range(0, 181, 20)</code></td><td>Stops at <strong>160°</strong> (never reaches 180°!)</td></tr>\n          <tr><td><strong>9</strong></td><td><code>pins=[IN1,IN2,IN3,IN4]</code> w/ <code>1100,0110...</code></td><td><code>[IN1, IN3, IN2, IN4]</code> (A+,B+,A−,B−)</td><td>Stepper <strong>twitches</strong> instead of spinning!</td></tr>\n          <tr><td><strong>9</strong></td><td><code>time.sleep(delay)</code> inside 4-pin loop</td><td>Move <code>sleep</code> outside inner loop</td><td>Runs <strong>4× too slow</strong> (32s instead of 8s)!</td></tr>\n        </tbody>\n      </table></div>\n      <div class=\"callout callout-tip\" style=\"margin-top:12px;\">\n        <div class=\"callout-title\">🐍 Python Details Tested in Lab Exams · تفاصيل بايثون بتيجي في الامتحان</div>\n        <div class=\"bilingual-pair\">\n          <div class=\"en-block\"><code>range(0,101,1)</code> = 0..100 (stop excluded!) · <code>x[::-1]</code> = reversed copy (CCW stepper) · <code>zip(a,b)</code> = pairs elements · <code>10&lt;=d&lt;=40</code> = both ends included · <code>&gt;&gt; &lt;&lt; &amp; |</code> = bit shifts/masks · <code>//</code> = floor division · <code>%-3.1f %%</code> = 1-decimal left-aligned + literal %.</div>\n          <div class=\"ar-block\"><code>range</code> يستبعد الرقم الأخير · <code>[::-1]</code> يعكس القائمة لعكس اتجاه الـ Stepper · <code>zip</code> يربط الأطراف بالقيم · <code>&gt;&gt; &lt;&lt; &amp;</code> للتعامل مع بايتات SPI.</div>\n        </div>\n      </div>"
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
      "level": "trap"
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
        "Fixed Manipulators with Prismatic (P) and Rotary (R) joints only",
        "Fixed Manipulators with Spherical (S) joints only",
        "Mobile robots with Spherical (S) and Rotary (R) joints",
        "Humanoid robots with all 6 joint types"
      ],
      "correct": 0,
      "expEn": "Dr. Tarek explicitly scoped the course to Fixed Manipulators and ONLY Prismatic (P) & Rotary (R) joints; Spherical joints are avoided due to control complexity.",
      "expAr": "حدد الدكتور نطاق المادة حصرياً في Fixed Manipulators ومفاصل Prismatic (P) و Rotary (R) فقط.",
      "level": "trap"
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
      "level": "trap"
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
      "level": "trap"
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
      "level": "trap"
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
      "level": "trap"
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
      "level": "medium"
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
        "It must be specified in Newtons only",
        "It omits the weight of the robot base",
        "It applies only to mobile robots",
        "It omits 'while still remaining able to perform its intended tasks'"
      ],
      "correct": 3,
      "expEn": "Repeated twice in Lec 2 (01:00–02:20): Payload MUST include the condition that the robot remains able to perform its intended tasks!",
      "expAr": "كررها الدكتور مرتين: لازم تضيف «مع بقاء الروبوت قادراً على تنفيذ المهام بتاعته»!",
      "level": "trap"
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
        "Both depend only on the end-effector",
        "Shape = Joint types; Dimensions = Link lengths",
        "Shape = Payload; Dimensions = Repeatability",
        "Shape = Link lengths; Dimensions = Joint types"
      ],
      "correct": 1,
      "expEn": "Repeated 5+ times in Lec 2: Joint TYPES determine Workspace SHAPE, while Link LENGTHS determine Workspace DIMENSIONS / Reach!",
      "expAr": "أكد عليها الدكتور 5+ مرات: نوع المفاصل يحدد الشكل، وأطوال اللينكات تحدد الأبعاد والـ Reach!",
      "level": "trap"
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
        "Never — accuracy errors are strictly hardware failures",
        "Always, regardless of Repeatability",
        "Whenever Accuracy is High and Repeatability is Low",
        "ONLY when Repeatability is High (consistent systematic offset)"
      ],
      "correct": 3,
      "expEn": "If Repeatability is HIGH (e.g., always −1 cm off), you add +1 cm offset in software. Low repeatability (random scatter) cannot be fixed.",
      "expAr": "فقط لما تكون الـ Repeatability عالية (الخطأ ثابت وبيتكرر فنضيف Offset)؛ أما الخطأ العشوائي فلا يُعالج.",
      "level": "trap"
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
        "−0.707 only",
        "±0.5",
        "±0.707 (both positive and negative)",
        "+0.707 only"
      ],
      "correct": 2,
      "expEn": "0.5² + 0.5² + qz² = 1 ⇒ qz² = 0.5 ⇒ qz = ±0.707! Dr. Tarek explicitly warned the slide was wrong to drop the minus root (Lec 2, 53:40).",
      "expAr": "الجذر التربيعي لـ 0.5 يعطي حلين ±0.707، والدكتور نبّه صراحة أن الاكتفاء بالموجب فقط خطأ!",
      "level": "medium"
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
        "[3, 4, 12, 1]ᵀ",
        "[27, 36, 108, 1]ᵀ",
        "[3, 4, 12, 0]ᵀ",
        "[9, 12, 36, 1]ᵀ"
      ],
      "correct": 0,
      "expEn": "Divide the top 3 components by scale factor w = 3 → [3, 4, 12] and set w = 1 for the true original vector.",
      "expAr": "نقسم المركبات الثلاث على معامل التكبير w = 3 فنحصل على [3, 4, 12] ونضع w = 1.",
      "level": "medium"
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
        "12 unknowns",
        "9 unknowns",
        "6 unknowns"
      ],
      "correct": 3,
      "expEn": "The 3×3 orientation submatrix obeys 6 nonlinear constraints (3 unit-length + 3 mutual orthogonality) ⇒ at most 6 unknowns (>6 unsolvable).",
      "expAr": "تحكمها 6 معادلات غير خطية (3 طول وحدة + 3 تعامد) ← أقصى عدد مجاهيل هو 6 مجاهيل فقط.",
      "level": "medium"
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
      "level": "trap"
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
        "2D annulus (CD-disc) with outer radius √(L₁² + L₂²)",
        "Hollow cylinder of radius L₁ + L₂",
        "2D annulus (CD-disc) with outer radius L₁ + L₂",
        "Hollow sphere of radius √(L₁² + L₂²)"
      ],
      "correct": 0,
      "expEn": "Solved in Lec 3 (93:12–95:16): No vertical joint ⇒ 2D CD-disc shape, and perpendicular prismatics form a right triangle so max radius = √(L₁² + L₂²)!",
      "expAr": "لا يوجد مفصل رأسي ← شكل 2D (سي دي)، والمفصلان المتعامدان يصنعان مثلثاً قائماً فنصف القطر الخارجي √(L₁² + L₂²)!",
      "level": "trap"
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
        "All three have identical sign patterns",
        "Rot(z, θ) / Rot(a, θ)"
      ],
      "correct": 1,
      "expEn": "ONLY Rot(y, θ) and its moving-frame counterpart Rot(o, θ) flip the sine signs (Lec 3, 23:51).",
      "expAr": "فقط الدوران حول محور Y (أو o المتحرك) هو الذي يعكس إشارتي ±sin θ.",
      "level": "medium"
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
        "p_new = T₅ · T₃ · T₁ · T₂ · T₄ · p_old",
        "p_new = T₁ · T₂ · T₃ · T₄ · T₅ · p_old",
        "p_new = T₄ · T₂ · T₁ · T₃ · T₅ · p_old",
        "p_new = T₄ · T₂ · p_old · T₁ · T₃ · T₅"
      ],
      "correct": 2,
      "expEn": "Pre (fixed): T₂, T₄ (go left in reverse: T₄ T₂). Post (moving): T₁, T₃, T₅ (go right in order). For a POINT, put T₁ in the middle and multiply p_old on the right!",
      "expAr": "التحويلات الثابتة (T₂, T₄) تذهب يساراً بالترتيب العكسي، والمتحركة (T₁, T₃, T₅) يميناً؛ وللنقطة نضع T_total كلها يسار p_old!",
      "level": "hard"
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
      "level": "trap"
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
        "All three coordinates change",
        "p_z = 4",
        "p_y = 3",
        "p_x = 2"
      ],
      "correct": 3,
      "expEn": "Rotating around X leaves p_x = 2 unchanged! Exact result: [2, −4, 3, 1]ᵀ (Lec 3, 29:03).",
      "expAr": "الدوران حول محور X يترك إحداثي X = 2 ثابتاً تماماً؛ والنتيجة [2, −4, 3, 1]ᵀ.",
      "level": "medium"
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
        "[−(n·p), −(o·p), −(a·p), 1]ᵀ",
        "[0, 0, 0, 1]ᵀ",
        "[−p_x, −p_y, −p_z, 1]ᵀ",
        "[n·p, o·p, a·p, 1]ᵀ"
      ],
      "correct": 0,
      "expEn": "Dr. Tarek warned strongly (70:26): «أوعى تنسى إشارة السالب!» — Top-left is Rᵀ, 4th column is [−(n·p), −(o·p), −(a·p), 1]ᵀ.",
      "expAr": "الجزء العلوي الأيسر هو مدور Rᵀ والعمود الرابع [−(n·p), −(o·p), −(a·p), 1]ᵀ — لا تنسَ إشارة السالب!",
      "level": "trap"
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
        "³T_cam · ᶜᵃᵐT_obj · (ᴴT_E)⁻¹ · (³T_H)⁻¹",
        "(ᴴT_E)⁻¹ · (³T_H)⁻¹ · ³T_cam · ᶜᵃᵐT_obj",
        "(ᴴT_E)⁻¹ · ³T_cam · ᶜᵃᵐT_obj · (³T_H)⁻¹",
        "(³T_H)⁻¹ · (ᴴT_E)⁻¹ · ³T_cam · ᶜᵃᵐT_obj"
      ],
      "correct": 1,
      "expEn": "Peel from the outer left edge first: left-multiply by (³T_H)⁻¹, then left-multiply by (ᴴT_E)⁻¹. Chain check: E→H, H→3, 3→cam, cam→obj = E→obj!",
      "expAr": "نفك من الطرف الأيسر أولاً بـ (³T_H)⁻¹ ثم (ᴴT_E)⁻¹، وبفحص السلسلة: E→H→3→cam→obj = E→obj!",
      "level": "hard"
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
      "level": "medium"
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
      "level": "medium"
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
        "None — every matrix must be memorized",
        "Only Rot(x), Rot(y), Rot(z)",
        "Spherical (T_sph), RPY, and Euler matrices",
        "Only the Cartesian identity matrix"
      ],
      "correct": 2,
      "expEn": "Confirmed at 22:38, 36:05 & 38:54 (and proven on Final 2026 Q4!): T_sph, RPY, and Euler matrices are GIVEN — focus on understanding and solving IK with them!",
      "expAr": "أكد الدكتور في م4 (وثبت في فاينال 2026 Q4) أن مصفوفات Spherical و RPY و Euler معطاة Given!",
      "level": "medium"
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
      "level": "trap"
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
        "Quadrant 2",
        "Quadrant 3",
        "Quadrant 4",
        "Quadrant 1"
      ],
      "correct": 2,
      "expEn": "r cos α = 3 > 0 (Q1, Q4) and r sin α = −4 < 0 (Q3, Q4) ⇒ intersection is Quadrant 4 (α = −53.13° or 306.87°).",
      "expAr": "cos α موجبة (الربع 1 أو 4) و sin α سالبة (الربع 3 أو 4) ← الربع الرابع!",
      "level": "trap"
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
      "level": "trap"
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
        "RPY: o → a → n  |  Euler: n → o → n",
        "RPY: n → o → a  |  Euler: a → o → n",
        "RPY: x → y → z  |  Euler: z → y → z",
        "RPY: a → o → n  |  Euler: a → o → a"
      ],
      "correct": 3,
      "expEn": "RPY uses reverse moving-frame order a → o → n (post-multiplied); Euler uses a → o → a (Lec 4, 34:32 & 38:05).",
      "expAr": "RPY بالترتيب المعكوس a → o → n، و Euler بالترتيب a → o → a (كلاهما ضرب Post).",
      "level": "hard"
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
        "Because all 3 rotations occur around the hand's local moving axes (rotating in place with zero translation)",
        "Because position is unknown",
        "Because RPY is a 3×3 matrix",
        "Because RPY only translates along Z"
      ],
      "correct": 0,
      "expEn": "Praised student question in Lec 4 (36:26): rotating about local axes (n, o, a) turns the hand in place without shifting its origin.",
      "expAr": "لأن الدورانات الثلاثة حول المحاور المحلية (n, o, a) تدير اليد في مكانها دون أي إزاحة لنقطة الأصل.",
      "level": "medium"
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
        "(7, 9, 11)",
        "(−3, −3, −3)",
        "(3, 3, 3)",
        "(5, 6, 7)"
      ],
      "correct": 2,
      "expEn": "When starting away from origin, Cartesian IK displacements equal target − current = (5−2, 6−3, 7−4) = (3, 3, 3) (Lec 4, 06:04).",
      "expAr": "عندما لا يبدأ من الأصل: الإزاحة المطلوبة = الهدف − الموقع الحالي = (3, 3, 3).",
      "level": "trap"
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
        "Through-Beam fails on transparent objects; Retro-Reflective fails on reflective objects",
        "Both fail only on metallic objects",
        "Neither sensor is affected by surface properties",
        "Through-Beam fails on black objects; Retro-Reflective fails on transparent objects"
      ],
      "correct": 0,
      "expEn": "Asked directly in Lec 5 (07:10 & 08:33): transparent objects let the through-beam pass straight through; reflective objects bounce the retro-reflective beam back like a reflector!",
      "expAr": "Through-Beam يفشل مع الشفاف (يمرر الضوء)، وRetro-Reflective يفشل مع العاكس (يعكس الضوء مثل العاكس).",
      "level": "trap"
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
      "level": "trap"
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
        "A potentiometer and XOR gate",
        "An inverter and stepper driver",
        "An H-bridge only",
        "A bridge rectifier and low-pass filter"
      ],
      "correct": 3,
      "expEn": "Covered in Lec 5 (23:33–24:25): Bridge rectifier + filter circuit converts raw AC sine wave into steady proportional DC.",
      "expAr": "قنطرة توحيد (Bridge Rectifier) + فلتر (Filter) لتحويل الجهد المتردد إلى DC مستقر.",
      "level": "medium"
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
      "level": "medium"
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
        "0.36°",
        "0.72°",
        "0.18°",
        "1.44°"
      ],
      "correct": 2,
      "expEn": "4X counts all rising & falling edges of A and B: 4 × 500 = 2000 counts/rev ⇒ 360° / 2000 = 0.18°.",
      "expAr": "في وضع 4X يكون عدد النبضات 4 × 500 = 2000 ← الدقة = 360° / 2000 = 0.18°.",
      "level": "hard"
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
        "Only rosette principal stress equations are required",
        "All Eqs. 9.3–9.36 must be derived from memory",
        "No equations at all are in the slides",
        "Only R = ρL/A and Wheatstone balance R₁/R₂ = R₃/R₄ are emphasized; complex derivations (Eqs. 9.3–9.36) are read-only"
      ],
      "correct": 3,
      "expEn": "Verbatim Lec 6 (31:31): «اقروها لكن مش للاستنتاج، للعلم مش أكتر» — focus on R = ρL/A, Wheatstone balance, and practical sensor concepts!",
      "expAr": "صرّح الدكتور في م6 أن الاستنتاجات المعقدة للعلم فقط، والأساسي هو R = ρL/A واتزان قنطرة ويتستون وفهم الفكرة.",
      "level": "trap"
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
        "To measure rotation only; occupies 3 arms",
        "To amplify tiny micrometer elongation N×; occupies 1 single arm",
        "To cancel temperature automatically; occupies 2 arms",
        "To reduce resistance; occupies all 4 arms"
      ],
      "correct": 1,
      "expEn": "Folding into N lines multiplies ΔL by N× (amplifies ΔR), and the entire zigzag pattern acts as ONE single resistor (1 bridge arm; Lec 6, 04:22 & 10:50).",
      "expAr": "لتكبير الاستطالة الميكرومترية N ضعف، ويمثل الـ Zigzag بأكمله مقاومة واحدة (ذراعاً واحداً) في القنطرة.",
      "level": "medium"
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
        "To zero/balance the bridge (V_AB = 0) before applying mechanical load",
        "To measure temperature directly",
        "To increase excitation voltage",
        "To convert AC to DC"
      ],
      "correct": 0,
      "expEn": "R₄ adjusts the bridge to exact zero balance (V_AB = 0) at zero load, absorbing baseline wire/gage tolerances (Lec 6, 13:26).",
      "expAr": "لضبط وضع الصفر والاتزان (V_AB = 0) قبل التحميل الميكانيكي.",
      "level": "easy"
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
      "level": "trap"
    },
    {
      "id": "xm-40",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "tf",
      "tag": "🎙️ Lec 6 Scope",
      "q": "True or False: In this Robotics course, the Sensors module continues after Strain Gages to cover piezoelectric accelerometers and vision cameras.",
      "qAr": "صح أم خطأ: يستمر جزء الحساسات في المنهج بعد الـ Strain Gages ليشمل حساسات التسارع والـ Piezoelectric والكاميرات.",
      "options": [
        "True · صح",
        "False · خطأ"
      ],
      "correct": 1,
      "expEn": "FALSE! At Lec 6 (35:47), Dr. Tarek explicitly declared «بكده أنهينا جزء الـ Sensors» right after Strain Gages!",
      "expAr": "خطأ! أعلن الدكتور في الدقيقة 35:47 من المحاضرة 6 انتهاء جزء الـ Sensors بالكامل عند الـ Strain Gages.",
      "level": "trap"
    },
    {
      "id": "xm-41",
      "unit": "Lec 7: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 7 Grading Rule",
      "q": "According to Dr. Tarek's strict D-H exam grading rule, what mark does a student receive if they write a correct D-H table WITHOUT drawing the joint numbers, Z-axes, and X-axes on the robot?",
      "qAr": "حسب قاعدة تصحيح د. طارق الصارمة في D-H، ما الدرجة التي يحصل عليها طالب كتب الجدول صحيحاً لكنه لم يرسم أرقام المفاصل ومحاور Z وX؟",
      "options": [
        "ZERO (صفر)",
        "Half marks",
        "Full marks",
        "Only 1 mark deducted"
      ],
      "correct": 0,
      "expEn": "Verbatim Lec 7 (59:56): «لو ما عملش الرسمة وكتب الجدول ياخد كام؟ صفر! الجدول جاي من الرسم!» (And if you draw axes with 1 mistake, follow-through grading still awards table marks if table matches YOUR drawing!)",
      "expAr": "ياخد صفر فوراً! لأن الجدول ناتج من الرسم (مع ميزة التصحيح التتابعي لو جدولك مطابق لرسمتك).",
      "level": "trap"
    },
    {
      "id": "xm-42",
      "unit": "Lec 7: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 8 Final Q&A",
      "q": "When asked directly at the end of Lecture 8 what a Final Exam D-H question asks for (A-matrices vs. drawing & table), what did Dr. Tarek answer?",
      "qAr": "عندما سُئل د. طارق في نهاية المحاضرة 8 عمّا يُطلب في سؤال D-H في الفاينال، بماذا أجاب؟",
      "options": [
        "Inverse kinematics only",
        "Trajectory polynomials",
        "Multiply all 6 A-matrices numerically",
        "The coordinate frame drawing and the D-H parameters table («الرسمة والجدول»)"
      ],
      "correct": 3,
      "expEn": "At Lec 8 (43:58–44:08), Dr. Tarek answered directly: «الرسمة والجدول» (Frame Drawing & D-H Table)!",
      "expAr": "أجاب د. طارق مباشرة في الدقيقة 44:06: «الرسمة والجدول»!",
      "level": "medium"
    },
    {
      "id": "xm-43",
      "unit": "Lec 7: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 7 Rule",
      "q": "In Standard D-H (Rot_z(θ)·Trans_z(d)·Trans_x(a)·Rot_x(α)), which parameters act on Z vs. X, and how are A₁, A₂, ... combined?",
      "qAr": "في طريقة D-H القياسية، أي المعاملات على محور Z وأيها على X، وكيف تُضرب المصفوفات A₁, A₂, ...؟",
      "options": [
        "θ, d on Z; a, α on X — Pre-multiplied (Fixed frames)",
        "d, a on Y; θ, α on Z — Post-multiplied",
        "θ, d on Z; a, α on X — Post-multiplied (Moving frames)",
        "θ, a on Z; d, α on X — Pre-multiplied"
      ],
      "correct": 2,
      "expEn": "First two (θ, d) are about/along Z; last two (a, α) are along/about X; and because joint frames move with their links, all matrices are POST-multiplied! (Lec 7, 35:51–38:45).",
      "expAr": "أول معاملين (θ, d) على Z وآخر معاملين (a, α) على X، وبما أن محاور المفاصل متحركة فالضرب دائماً Post-multiply!",
      "level": "medium"
    },
    {
      "id": "xm-44",
      "unit": "Lec 7: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 7 Self-Check",
      "q": "After completing a D-H table for a robot with 3 joints and internal link lengths a₁, d₃, you notice that 'a₁' never appeared anywhere in your table. What does this guarantee?",
      "qAr": "بعد إنهاء جدول D-H لروبوت به طول داخلي a₁، لاحظت أن الرمز a₁ لم يظهر في أي خانة بالجدول — ماذا يعني ذلك؟",
      "options": [
        "Your D-H solution is GUARANTEED WRONG — recheck your frames and table",
        "It means the robot has 0 DOF",
        "a₁ simply cancelled out and the table is fine",
        "a₁ must be placed in column α"
      ],
      "correct": 0,
      "expEn": "Doctor's Completeness Self-Check (Lec 7, 33:52 & Lec 8, 17:15): EVERY internal link constant and DOF variable MUST appear in the table!",
      "expAr": "حسب اختبار التأكد الفوري للدكتور: غياب أي طول داخلي أو متغير مفصل من الجدول يعني أن حلك خطأ بنسبة 100%!",
      "level": "medium"
    },
    {
      "id": "xm-45",
      "unit": "Lec 7: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 7 Geometric Case",
      "q": "When consecutive Z-axes (Z_{i−1} and Z_i) are SKEW (neither parallel nor intersecting), how many common normals X_i exist?",
      "qAr": "عندما يكون محوران متتاليان (Z_{i−1} و Z_i) متخالفين (Skew)، كم عدد الأعمدة المشتركة X_i بينهما؟",
      "options": [
        "Infinitely many",
        "Zero",
        "Exactly ONE unique shortest common normal",
        "Two perpendicular normals"
      ],
      "correct": 2,
      "expEn": "Skew lines have exactly ONE unique common normal (the shortest segment between them; Lec 7, 16:37).",
      "expAr": "المستقيمان المتخالفان لهما قاطع عمودي مشترك واحد وحيد (أقصر مسافة بينهما).",
      "level": "medium"
    },
    {
      "id": "xm-46",
      "unit": "Lec 7: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 8 Video 1",
      "q": "In Dr. Tarek's Lecture 8 Video 1 & 2 solution for Pr. 2.19 (4-DOF RRPR SCARA), why is d = 2d₂ in Row 1→2?",
      "qAr": "في حل د. طارق لمسألة Pr. 2.19 (SCARA 4-DOF) بفيديو المحاضرة 8، لماذا كانت قيمة d في الصف 1→2 تساوي 2d₂؟",
      "options": [
        "Because d₂ is the radius of the base",
        "Because Link 2 sits inside a clevis/forked slot of Link 1",
        "Because the quill rotates 180°",
        "Because Link 2 is stacked on top of Link 1, separating their midlines vertically by d₂ + d₂ = 2d₂"
      ],
      "correct": 3,
      "expEn": "Video 1 (00:04–01:26): Stacked/overlapping links have vertically offset midlines (d₂ + d₂ = 2d₂), unlike a clevis/forked joint (d = 0)!",
      "expAr": "لأن اللينك 2 متراكب فوق اللينك 1 فتكون المسافة الرأسية بين خطي منتصفيهما d₂ + d₂ = 2d₂!",
      "level": "hard"
    },
    {
      "id": "xm-47",
      "unit": "Lec 7: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 8 Trap",
      "q": "In Pr. 2.19 (4-DOF RRPR SCARA), why is θ = 0° (NOT θ₃) in Row 2→3 (between prismatic Joint 2 and rotary Joint 3)?",
      "qAr": "في مسألة Pr. 2.19 (SCARA 4-DOF)، لماذا قيمة θ في الصف 2→3 تساوي 0° وليست θ₃؟",
      "options": [
        "Because Joint 3 is welded",
        "Because a joint only moves what is AFTER it — Joint 3 rotates x_H (Row 3→H), while prismatic Joint 2 keeps x₂ ∥ x₃ FOREVER",
        "Because α = 180° cancels θ₃",
        "Because x₂ and x₃ are perpendicular"
      ],
      "correct": 1,
      "expEn": "Crucial Lec 8 rule (31:31–32:00): A joint moves ONLY everything AFTER it! Joint 2 is prismatic ⇒ x₂ ∥ x₃ forever (θ = 0°); Joint 3's θ₃ appears in Row 3→H!",
      "expAr": "قاعدة د. طارق: المفصل يحرك ما بعده فقط! المفصل 2 خطي لذا x₂ ∥ x₃ دائماً (θ=0)، وتظهر θ₃ في الصف 3→H!",
      "level": "trap"
    },
    {
      "id": "xm-48",
      "unit": "Lec 7: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 8 Trap",
      "q": "In Pr. 2.19 Row 0→1, a student answered θ = −90° because x₀ and x₁ looked perpendicular in the 2D drawing. What is the correct entry and why?",
      "qAr": "في الصف 0→1 بمسألة Pr. 2.19 أجاب طالب θ = −90° لأن x₀ وx₁ بديا متعامدين في الرسم — ما الإجابة الصحيحة ولماذا؟",
      "options": [
        "−90° is correct because the picture shows 90°",
        "+90° constant",
        "θ₀ (variable), because the 2D picture is just a frozen snapshot of a moving 3D rotary joint",
        "0° constant"
      ],
      "correct": 2,
      "expEn": "Dr. Tarek warned (Lec 8, 34:43): «اوعى الرسمة تخدعك — دي لقطة لحظية 3D!» For any rotary joint, write its variable θ₀!",
      "expAr": "الإجابة θ₀ (متغير) لأن الرسمة مجرد لقطة لحظية لمفصل دوراني متحرك في الفراغ ثلاثي الأبعاد!",
      "level": "trap"
    },
    {
      "id": "xm-49",
      "unit": "Lec 7: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🎙️ Lec 8 Concept",
      "q": "Why do base dimensions l₁, l₂, l₃ (in Pr. 2.18) and d₁ (in Pr. 2.19) NOT appear inside the 0→H D-H table?",
      "qAr": "لماذا لم تظهر أبعاد القاعدة l₁, l₂, l₃ (في Pr. 2.18) و d₁ (في Pr. 2.19) داخل جدول D-H من 0 إلى H؟",
      "options": [
        "D-H cannot represent vertical heights",
        "They are neglected as manufacturing tolerances",
        "They are omitted by mistake",
        "They are external Universe-to-Base offsets represented in ^U T_0, outside ^0 T_H"
      ],
      "correct": 3,
      "expEn": "Explained at Lec 8 (18:08–19:20): external offsets between Universe and Joint 0 live in ^U T_0, and ^U T_H = ^U T_0 · ^0 T_H.",
      "expAr": "لأنها إزاحات خارجية بين إطار الـ Universe والقاعدة 0 فتُوضع في مصفوفة ^U T_0 خارج الجدول.",
      "level": "hard"
    },
    {
      "id": "xm-50",
      "unit": "Lec 7: D-H & Final",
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
      "level": "trap"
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
      "level": "medium"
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
        "Random floating value",
        "3.3 (float)"
      ],
      "correct": 1,
      "expEn": "With PUD_UP, unpressed = HIGH (pulled to 3.3V) and pressed shorts the pin to GND = LOW (0)!",
      "expAr": "مع PUD_UP يكون الطرف HIGH قبل الضغط، وعند الضغط يتصل بالأرضي فيقرأ LOW (0)!",
      "level": "medium"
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
        "10 µs, 40 kHz, missing ×100 (meters to cm)",
        "1 ms, 20 kHz, missing ÷100",
        "100 µs, 50 Hz, missing ×2",
        "10 µs, 40 kHz, missing ÷2"
      ],
      "correct": 0,
      "expEn": "HC-SR04 takes a ≥10 µs Trig pulse, emits 40 kHz bursts, and distance(cm) = 0.5 · T · (331 + 0.6·Temp) · 100!",
      "expAr": "نبضة 10 ميكروثانية وتردد 40 كيلوهرتز، والسلايدز نسيت الضرب في ×100 لتحويل المتر إلى سنتيمتر.",
      "level": "medium"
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
        "By SPI clock polarity",
        "By voltage amplitude (1.5V vs 3.3V)",
        "After 50 µs LOW: 26–28 µs HIGH = 0, whereas 70 µs HIGH = 1",
        "By PWM frequency (50 Hz vs 100 Hz)"
      ],
      "correct": 2,
      "expEn": "Every DHT11 bit begins with 50 µs LOW; a short 26–28 µs HIGH pulse means '0', and a long ~70 µs HIGH pulse means '1'.",
      "expAr": "بعد 50 ميكروثانية LOW، مدة 26–28 ميكروثانية HIGH تعني 0، ومدة 70 ميكروثانية HIGH تعني 1.",
      "level": "medium"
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
        "MOSI=2, MISO=3, SCLK=4, CE0=5  |  Range 0–4095",
        "MOSI=10, MISO=9, SCLK=11, CE0=8  |  Range 0–4095",
        "MOSI=10, MISO=9, SCLK=11, CE0=8  |  Range 0–255",
        "MOSI=12, MISO=13, SCLK=18, CE0=19  |  Range 0–1023"
      ],
      "correct": 1,
      "expEn": "SPI0: MOSI=GPIO10, MISO=GPIO9, SCLK=GPIO11, CE0=GPIO8. 12-bit MCP3208 outputs 0 to 2¹²−1 = 4095 (mask lower 4 bits: (adc[1]&15)<<8 + adc[2]).",
      "expAr": "أطراف SPI0 هي 10 و9 و11 و8، والمحول 12 بت يعطي مدى من 0 إلى 4095.",
      "level": "medium"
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
        "GPIO 20, 21, 22, 23",
        "GPIO 2, 3, 4, 17",
        "GPIO 8, 9, 10, 11",
        "GPIO 12, 18 (PWM0) and GPIO 13, 19 (PWM1)"
      ],
      "correct": 3,
      "expEn": "Hardware PWM channels on RPi 4 are PWM0 (GPIO 12, 18) and PWM1 (GPIO 13, 19).",
      "expAr": "أطراف الـ Hardware PWM هي GPIO 12 و18 (PWM0) و GPIO 13 و19 (PWM1).",
      "level": "easy"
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
        "ENA controls speed via PWM; Flyback (freewheeling) diode protects Back EMF",
        "IN1 controls speed; Zener diode protects Back EMF",
        "GND controls speed; potentiometer protects Back EMF",
        "VCC controls speed; pull-up resistor protects Back EMF"
      ],
      "correct": 0,
      "expEn": "IN1/IN2 set direction (1,0=Fwd; 0,1=Rev; 0,0 or 1,1=Stop), ENA receives PWM for speed, and Flyback diodes dissipate inductive Back EMF safely.",
      "expAr": "السرعة عبر PWM على طرف ENA، والحماية من الـ Back EMF عبر الـ Flyback Diode.",
      "level": "medium"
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
        "90° → 2.5%,  180° → 5%",
        "90° → 7.5% (1.5 ms),  180° → 10% (2.0 ms)",
        "90° → 50%,  180° → 100%",
        "90° → 5%,  180° → 10%"
      ],
      "correct": 1,
      "expEn": "At 50 Hz (T = 20 ms): 0° = 1.0 ms (5%), 90° = 1.5 ms (7.5%), 180° = 2.0 ms (10%).",
      "expAr": "عند 50 Hz: الزاوية 0°=5%، و90°=7.5% (1.5ms)، و180°=10% (2.0ms).",
      "level": "medium"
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
        "50 steps; reverse the excitation sequence list (seq[::-1])",
        "100 steps; swap Brown and Orange wires",
        "90 steps; set ENA = LOW",
        "200 steps; multiply duty cycle by −1"
      ],
      "correct": 0,
      "expEn": "90° / 1.8° = 50 full steps (200 steps/rev). Reversing direction simply runs the 4-step sequence backward: seq[::-1]!",
      "expAr": "90° / 1.8° = 50 خطوة كاملة، وعكس الاتجاه بعكس ترتيب مصفوفة الخطوات seq[::-1].",
      "level": "medium"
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
      "level": "medium"
    },
    {
      "id": "xm-61",
      "level": "hard",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "🔴 Hard · Frame Constraints",
      "q": "A 4×4 rigid-body frame matrix has 12 variable elements in rows 1–3. Which EXACT set of 6 scalar equations reduces the 9 rotation entries down to 3 independent orientation DOF?",
      "qAr": "تحتوي مصفوفة الجسم الصلب 4×4 على 12 عنصراً متغيراً. ما مجموعة المعادلات القياسية الـ 6 التي تختزل الـ 9 عناصر دورانية إلى 3 درجات حرية توجيه؟",
      "options": [
        "det(T) = 0 and trace(T) = 1",
        "6 D-H parameter equations",
        "p_x = p_y = p_z = 0 and n_x = o_y = a_z = 1",
        "|n|=|o|=|a|=1 (3 unit-length equations) AND n·o = o·a = a·n = 0 (3 orthogonality equations)"
      ],
      "correct": 3,
      "expEn": "9 rotation entries − 6 constraints (3 unit magnitudes + 3 pairwise orthogonal dot products) = 3 orientation DOF, plus 3 position entries (p_x, p_y, p_z) = 6 total DOF!",
      "expAr": "3 شروط طول وحدة (|n|=|o|=|a|=1) + 3 شروط تعامد (n·o = o·a = a·n = 0) تختزل الـ 9 عناصر إلى 3 درجات توجيه + 3 موقع = 6 DOF."
    },
    {
      "id": "xm-62",
      "level": "trap",
      "unit": "Lec 3: Transformations & Inverse",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "🔥 Exam Trap · Rot(y, θ)",
      "q": "A student writes Rot(y, 90°) with −1 in Row 1 Col 3 and +1 in Row 3 Col 1. What rotation did they ACTUALLY write?",
      "qAr": "كتب طالب مصفوفة Rot(y, 90°) واضعاً −1 في (الصف 1 العمود 3) و +1 في (الصف 3 العمود 1). أي دوران كتبه فعلياً بالخطأ؟",
      "options": [
        "Rot(z, +90°)",
        "Rot(x, +90°)",
        "Rot(y, −90°) — opposite direction!",
        "Rot(y, +90°)"
      ],
      "correct": 2,
      "expEn": "In Rot(y, +θ), +sin(θ) is in Row 1 Col 3 and −sin(θ) is in Row 3 Col 1! Flipping their signs produces Rot(y, −90°) — the #1 matrix sign mistake on exams!",
      "expAr": "في Rot(y, +90°) يكون +1 في (1,3) و −1 في (3,1)؛ عكس الإشارات يعطي Rot(y, −90°) بالخطأ!"
    },
    {
      "id": "xm-63",
      "level": "trap",
      "unit": "Lec 3: Transformations & Inverse",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "🔥 Exam Trap · Final 2026 Q2 Symbolic Order",
      "q": "In Final 2026 Q2, a frame F and point P undergo: T₁=Rot(n,90°) [moving], T₂=Trans_xyz(1,2,3) [fixed], T₃=Trans_noa(6,5,4) [moving], T₄=Rot(Z,90°) [fixed], T₅=Rot(o,90°) [moving]. What is the EXACT symbolic equation for F_new (no manual multiplication)?",
      "qAr": "في مسألة الـ 5 تحويلات المختلطة (فاينل 2026 Q2): T₁(متحرك)، T₂(ثابت)، T₃(متحرك)، T₄(ثابت)، T₅(متحرك). ما المعادلة الرمزية الصحيحة لـ F_new (بدون ضرب مصفوفات)؟",
      "options": [
        "F_new = T₄ · T₂ · F_old · T₁ · T₃ · T₅ (Fixed reversed on LEFT; Moving in order on RIGHT!)",
        "F_new = T₂ · T₄ · F_old · T₅ · T₃ · T₁",
        "F_new = T₅ · T₄ · T₃ · T₂ · T₁ · F_old",
        "F_new = F_old · T₁ · T₂ · T₃ · T₄ · T₅"
      ],
      "correct": 0,
      "expEn": "Fixed transforms (T₂, then T₄) PRE-multiply in reverse order on the left (T₄ · T₂); moving transforms (T₁, T₃, T₅) POST-multiply in chronological order on the right (T₁ · T₃ · T₅)!",
      "expAr": "التحويلات الثابتة (T₂ ثم T₄) تُضرب من اليسار بالترتيب العكسي (T₄ · T₂)، والمتحركة (T₁ ثم T₃ ثم T₅) تُضرب من اليمين بالترتيب العادي (T₁ · T₃ · T₅)!"
    },
    {
      "id": "xm-64",
      "level": "trap",
      "unit": "Lec 3: Transformations & Inverse",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "🔥 Exam Trap · Camera Inverse Order",
      "q": "From ⁴T_H · ᴴT_E · ᴱT_obj = ⁴T_cam · ᶜᵃᵐT_obj, why is ᴱT_obj = (⁴T_H)⁻¹ · (ᴴT_E)⁻¹ · ⁴T_cam · ᶜᵃᵐT_obj WRONG?",
      "qAr": "من المعادلة ⁴T_H · ᴴT_E · ᴱT_obj = ⁴T_cam · ᶜᵃᵐT_obj، لماذا كتابة ᴱT_obj = (⁴T_H)⁻¹ · (ᴴT_E)⁻¹ · ⁴T_cam · ᶜᵃᵐT_obj خاطئة؟",
      "options": [
        "Because matrices cannot be inverted",
        "It is actually correct",
        "Because (A·B)⁻¹ = B⁻¹·A⁻¹! You MUST reverse the inverse order: (ᴴT_E)⁻¹ FIRST, then (⁴T_H)⁻¹ so superscripts/subscripts cancel: ᴱT_H · ᴴT_4 · ⁴T_cam · ᶜᵃᵐT_obj",
        "Because ⁴T_cam must be inverted instead"
      ],
      "correct": 2,
      "expEn": "Domino cancellation check catches this instantly: ⁴T_H⁻¹ = ᴴT_4 cannot multiply ᴱT_H on the right, whereas ᴱT_H · ᴴT_4 · ⁴T_cam · ᶜᵃᵐT_obj cancels cleanly to ᴱT_obj!",
      "expAr": "لأن معكوس حاصل الضرب يعكس الترتيب: (A·B)⁻¹ = B⁻¹·A⁻¹! لازم تبدأ بـ (ᴴT_E)⁻¹ الأول وبعدين (⁴T_H)⁻¹ عشان الأدلة تختصر."
    },
    {
      "id": "xm-65",
      "level": "hard",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "🔴 Hard · Orientation Restore",
      "q": "After moving a Cylindrical arm via T_cyl(r, α, l), what EXACT multiplication restores the hand's original orientation WITHOUT changing its (x, y, z) position?",
      "qAr": "بعد تحريك ذراع أسطواني بـ T_cyl(r, α, l)، ما الضرب الدقيق الذي يعيد توجيه اليد الأصلي بدون تغيير موقعها (x, y, z)؟",
      "options": [
        "PRE-multiply by Rot(z, −α): Rot(z, −α) · T_cyl",
        "POST-multiply by Trans(0, 0, −l)",
        "PRE-multiply by Rot(x, −α)",
        "POST-multiply by Rot(a, −α): T_cyl(r, α, l) · Rot(a, −α)"
      ],
      "correct": 3,
      "expEn": "To rotate in place WITHOUT orbiting the origin (p_x, p_y, p_z), you MUST rotate about the hand's LOCAL axis (POST-multiply on the RIGHT) by −α!",
      "expAr": "لتدوير اليد في مكانها بدون تحريك نقطة الأصل، يجب الضرب من اليمين (POST-multiply) حول المحور المحلي a بزاوية −α!"
    },
    {
      "id": "xm-66",
      "level": "trap",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "recording",
      "kind": "mcq",
      "tag": "🔥 Exam Trap · Cylindrical Quadrant",
      "q": "In Final 2025 Q5 (Cylindrical IK for (1, −1, 2)), a student wrote α = +45° instead of −45° (315°). Which coordinate check IMMEDIATELY exposes this mistake?",
      "qAr": "في فاينل 2025 (الأسطواني للنقطة 1, −1, 2)، كتب طالب α = +45° بدل −45°. أي تعويض يكشف هذا الخطأ فوراً؟",
      "options": [
        "r = √2",
        "p_y = r·sin(45°) = +1 ≠ −1! (Point (1, −1) is in Quadrant IV, so α = −45° or 315°)",
        "p_x = r·cos(45°) = +1",
        "p_z = l = 2"
      ],
      "correct": 1,
      "expEn": "Always plug your (r, α) back into BOTH p_x = r cos α and p_y = r sin α! Here +45° gives p_y = +1 instead of −1 (Quadrant IV requires α = −45° / 315°).",
      "expAr": "بالتعويض في p_y = r sin(α): الزاوية +45° تعطي +1 وليس −1؛ لأن النقطة (1, −1) في الربع الرابع ⇐ α = −45° أو 315°."
    },
    {
      "id": "xm-67",
      "level": "hard",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "🔴 Hard · Encoder Precision",
      "q": "A robot joint requires angular resolution of AT LEAST 0.1° using an Absolute Optical Encoder. What is the MINIMUM number of bits (tracks) N needed on the code disk?",
      "qAr": "مفصل روبوت يتطلب دقة زاوية لا تقل عن 0.1° باستخدام Absolute Optical Encoder. ما أقل عدد بتات (مسارات) N مطلوب على القرص؟",
      "options": [
        "10 bits (0.35°)",
        "8 bits (1.41°)",
        "11 bits (0.176°)",
        "12 bits (0.088°)"
      ],
      "correct": 3,
      "expEn": "Resolution = 360° / 2^N ≤ 0.1° ⇒ 2^N ≥ 3600. Since 2¹¹ = 2048 < 3600 and 2¹² = 4096 ≥ 3600 (360°/4096 = 0.0879°), minimum N = 12 bits!",
      "expAr": "نحتاج 360 / 2^N ≤ 0.1 ⇐ 2^N ≥ 3600. بما أن 2¹¹ = 2048 غير كافٍ و 2¹² = 4096 يعطي 0.088° ⇐ أقل عدد هو 12 بت."
    },
    {
      "id": "xm-68",
      "level": "hard",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "🔴 Hard · Gray-to-Binary",
      "q": "An absolute encoder reads 4-bit Gray code G = 1010. What is the corresponding Natural Binary angle index B (and decimal sector 0–15)?",
      "qAr": "قرأ إنكودر مطلق كود جراي 4-بت G = 1010. ما المقابل بالثنائي الطبيعي B ورقم القطاع العشري (0–15)؟",
      "options": [
        "B = 1111 (sector 15)",
        "B = 1100 (sector 12)",
        "B = 1001 (sector 9)",
        "B = 1010 (sector 10)"
      ],
      "correct": 1,
      "expEn": "B₃ = G₃ = 1; B₂ = B₃⊕G₂ = 1⊕0 = 1; B₁ = B₂⊕G₁ = 1⊕1 = 0; B₀ = B₁⊕G₀ = 0⊕0 = 0 ⇒ B = 1100₂ = 12!",
      "expAr": "B₃=1، B₂=1⊕0=1، B₁=1⊕1=0، B₀=0⊕0=0 ⇐ B = 1100₂ = 12."
    },
    {
      "id": "xm-70",
      "level": "hard",
      "unit": "Lec 7: D-H & Final",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "🔴 Hard · D-H Matrix Entry",
      "q": "In Standard D-H matrix A_{i} = Rot_z(θ)·Trans_z(d)·Trans_x(a)·Rot_x(α), what is the EXACT 3rd row of A_i?",
      "qAr": "في مصفوفة D-H القياسية A_i، ما الصف الثالث الدقيق للمصفوفة؟",
      "options": [
        "[ 0,   −sin α,   cos α,   0 ]",
        "[ −sin α,   0,   cos α,   a ]",
        "[ 0,   sin α,   cos α,   d ]",
        "[ sin θ,   cos θ,   0,   d ]"
      ],
      "correct": 2,
      "expEn": "Row 3 of Standard D-H A_i is ALWAYS [ 0, sin α, cos α, d ] (notice Row 3 is completely independent of θ and a!).",
      "expAr": "الصف الثالث في مصفوفة D-H القياسية دائماً [ 0, sin α, cos α, d ] (لا يعتمد على θ ولا على a!)."
    },
    {
      "id": "xm-71",
      "level": "trap",
      "unit": "Lec 7: D-H & Final",
      "category": "recording",
      "kind": "mcq",
      "tag": "🔥 Exam Trap · D-H Parallel Z",
      "q": "Two consecutive joint axes Z₀ and Z₁ are PARALLEL and separated by link length L₁ (e.g., planar 2R arm). Which D-H parameters are ALWAYS 0 in Row 0→1?",
      "qAr": "محورا مفصلين متتاليين Z₀ و Z₁ متوازيان وتفصلهما مسافة L₁ (مثل ذراع 2R). أي معاملات D-H تساوي صفراً دائماً في صف 0→1؟",
      "options": [
        "α₁ = 0° (parallel Z axes have zero twist!) and d₁ = 0 (if origins lie in the same plane)",
        "a₁ = L₁ and α₁ = 90°",
        "All 4 parameters are zero",
        "a₁ = 0 and θ₁ = 0"
      ],
      "correct": 0,
      "expEn": "Parallel Z-axes pointing the same way have twist α = 0° (or 180° if antiparallel) and common normal distance a = L₁!",
      "expAr": "محورا Z المتوازيان في نفس الاتجاه زاوية التوائهما α = 0° دائماً، والمسافة بينهما هي a = L₁."
    },
    {
      "id": "xm-73",
      "level": "trap",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔥 Lab Bug Trap · Ultrasonic",
      "q": "In Lab 5's temperature-compensated Ultrasonic slide code `distance = (T / 2) * (331 + 0.6 * temp)`, why did the slide output `0.25` instead of `25 cm`?",
      "qAr": "في كود معمل 5 لحساب مسافة الألتراسونيك مع الحرارة `distance = (T/2)*(331 + 0.6*temp)`، لماذا طبع الكود `0.25` بدل `25 cm`؟",
      "options": [
        "Because T was not divided by 2",
        "Because HC-SR04 cannot measure 25 cm",
        "Because speed of sound is in m/s — the slide forgot to multiply by `* 100` to convert meters to centimeters!",
        "Because temp must be in Kelvin"
      ],
      "correct": 2,
      "expEn": "v = 331 + 0.6T is in meters/second, so (T/2)·v gives METERS; you MUST multiply by 100 for centimeters!",
      "expAr": "السرعة بالمتر/ثانية فالناتج بالمتر؛ الكود نسي الضرب في `* 100` للتحويل إلى سنتيمتر!"
    },
    {
      "id": "xm-74",
      "level": "hard",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔴 Hard · MCP3208 Command Byte",
      "q": "To read single-ended channel `CH5` (binary `101`) from an MCP3208 using `spi.xfer2([b0, b1, 0])`, what are the exact values of `b0 = 6 + ((ch & 4) >> 2)` and `b1 = (ch & 3) << 6`?",
      "qAr": "لقراءة القناة CH5 (ثنائي 101) من MCP3208 بالكود `b0 = 6 + ((ch & 4) >> 2)` و `b1 = (ch & 3) << 6`، ما قيم b0 و b1؟",
      "options": [
        "b0 = 6, b1 = 0",
        "b0 = 5, b1 = 128",
        "b0 = 7, b1 = 192",
        "b0 = 7 (0b00000111), b1 = 64 (0b01000000)"
      ],
      "correct": 3,
      "expEn": "For ch = 5 (0b101): (5 & 4) >> 2 = 1 ⇒ b0 = 6 + 1 = 7 (Start=1, SGL=1, D2=1); (5 & 3) << 6 = 1 << 6 = 64 (D1=0, D0=1)!",
      "expAr": "للقناة 5 (101): البت D2=1 إذن b0 = 6+1 = 7، والبتان D1D0 = 01 إذن b1 = 1 << 6 = 64."
    },
    {
      "id": "xm-75",
      "level": "medium",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🟡 Medium · PWM & Op-Amp",
      "q": "A Lab 8 Non-Inverting Op-Amp has `R_in = 10 kΩ` and `R_f = 40 kΩ`. If the input signal is `0.5 V`, what is the output voltage `V_out`?",
      "qAr": "مكبر عمليات غير عاكس (Lab 8) بمقاومتين `R_in = 10 kΩ` و `R_f = 40 kΩ`. إذا كان الدخل `0.5 V` فما جهد الخرج `V_out`؟",
      "options": [
        "5.0 V",
        "−2.0 V",
        "2.5 V",
        "2.0 V"
      ],
      "correct": 2,
      "expEn": "Non-inverting gain A_v = 1 + (R_f / R_in) = 1 + 40/10 = 5 ⇒ V_out = 5 × 0.5 = 2.5 V!",
      "expAr": "الكسب = 1 + (40/10) = 5 ← إذن الجهد الخارج = 5 × 0.5 = 2.5 فولت."
    },
    {
      "id": "xm-76",
      "level": "trap",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "part2",
      "kind": "mcq",
      "tag": "🔥 Exam Trap · Cylindrical IK Quadrant",
      "q": "For a Cylindrical robot moving to `p = (−1, 2, 3)^T` (Midterm 20/11/2024 Q2-a), what are the exact joint variables `(r, α, ℓ)`?",
      "qAr": "لتحريك يد روبوت أسطواني إلى النقطة `p = (−1, 2, 3)^T` (ميدتيرم 20/11/2024)، ما قيم المتغيرات `(r, α, ℓ)`؟",
      "options": [
        "r = 2.236, α = 116.57° (Quadrant II), ℓ = 3",
        "r = 2.236, α = −63.43° (Quadrant IV), ℓ = 3",
        "r = −2.236, α = 63.43°, ℓ = 3",
        "r = 5, α = 116.57°, ℓ = 3"
      ],
      "correct": 0,
      "expEn": "r = √(1+4) = √5 ≈ 2.236 > 0. Since rCα = −1 < 0 and rSα = +2 > 0, α MUST be in Quadrant II: 180° − 63.43° = 116.57°, and ℓ = 3!",
      "expAr": "بما إن r = √5 ≈ 2.236 موجبة دائماً، وcos α سالبة وsin α موجبة ← الربع الثاني: α = 180° − 63.43° = 116.57° و ℓ = 3."
    },
    {
      "id": "xm-77",
      "level": "trap",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "part2",
      "kind": "mcq",
      "tag": "🔥 Exam Trap · Spherical IK Negative z",
      "q": "In Spherical Robot IK (`rCβ = p_z`), if the desired hand position is `(1, 2, −3)` (Final 2/6/2025 & Final 2026), which quadrants MUST angle `β` lie in?",
      "qAr": "في الكينماتيكا العكسية للروبوت الكروي لنقطة `(1, 2, −3)`، في أي أرباع يجب أن تقع الزاوية `β`؟",
      "options": [
        "Quadrant I or IV (±36.7°)",
        "Quadrant II or III (±143.3°), because r > 0 and p_z = −3 < 0 forces cos β < 0!",
        "Only Quadrant I (+36.7°)",
        "β is always 90° when p_z is negative"
      ],
      "correct": 1,
      "expEn": "Since r = √14 > 0 and r·cos(β) = −3 < 0, cos(β) MUST be negative — placing β in Q2 (+143.30°) or Q3 (−143.30° / 216.70°)!",
      "expAr": "لأن r موجبة و p_z = −3 سالبة، لازم cos β تكون سالبة ← يعني β في الربع التاني (+143.3°) أو التالت (−143.3°)."
    },
    {
      "id": "xm-78",
      "level": "medium",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "part2",
      "kind": "mcq",
      "tag": "🟡 Medium · Orientation Restoration (ch.2 p. 7–8)",
      "q": "To restore a Spherical robot's hand frame so its axes become parallel to the Universe `(x, y, z)` frame without changing its position, what transformation must be applied?",
      "qAr": "لإعادة محاور يد الروبوت الكروي موازية للمحاور الأساسية `(x, y, z)` بدون تغيير موضع اليد، ما التحويل المطلوب؟",
      "options": [
        "Pre-multiply by Rot(y, −β)·Rot(z, −γ)",
        "Post-multiply by Rot(n, −γ)·Rot(o, −β)",
        "Post-multiply by Rot(o, −β)·Rot(a, −γ)",
        "Invert the entire matrix T_sph⁻¹"
      ],
      "correct": 2,
      "expEn": "From ch.2 p. 8 & Al-Zatona p. 25: Post-multiply T_sph(r,β,γ) by Rot(o, −β)·Rot(a, −γ) to undo the local rotations while keeping the hand origin fixed!",
      "expAr": "حسب ch.2 ص 8 والزيتونة ص 25: نضرب من اليمين (Post-multiply) في Rot(o, −β)·Rot(a, −γ) لإلغاء الدوران المحلي مع تثبيت موضع اليد."
    },
    {
      "id": "xm-79",
      "level": "easy",
      "unit": "Lec 7: D-H Representation",
      "category": "part2",
      "kind": "mcq",
      "tag": "🟢 Easy · D-H 4 Cases of Two Z-Axes",
      "q": "In D-H Step 3 (L05 Slide 6), when two consecutive joint axes `Z_{n-1}` and `Z_n` are **SKEW** (neither parallel nor intersecting), how many common normals exist?",
      "qAr": "في الخطوة 3 من D-H، إذا كان محورا `Z_{n-1}` و `Z_n` متخالفين في الفراغ (Skew)، كم عمودي مشترك يوجد بينهما؟",
      "options": [
        "Zero — you must skip the joint",
        "Infinite — pick any perpendicular line",
        "Two perpendicular lines 90° apart",
        "Exactly ONE unique common normal (the shortest distance segment connecting both lines)"
      ],
      "correct": 3,
      "expEn": "Two skew lines in 3D space have exactly ONE unique common normal (shortest distance a_n ≠ 0); parallel or coincident lines have infinitely many!",
      "expAr": "الخطان المتخالفان في الفراغ لهما عمودي مشترك وحيد فقط وهو أقصر مسافة بينهما (أما المتوازيان والمنطبقان فلهما عدد لا نهائي)."
    },
    {
      "id": "xm-80",
      "level": "trap",
      "unit": "Lec 7: D-H Representation",
      "category": "part2",
      "kind": "mcq",
      "tag": "🔥 Exam Trap · Dr. Tarek L05 Slide 15 (90°+θ₂)",
      "q": "In Dr. Tarek's L05 Slide 15 & Final 11/1/2025 Q2 (2-link planar arm `θ₁, θ₂` with a rolling hand `θ₃` along link 2), what are the exact D-H parameters for row `1–2`?",
      "qAr": "في مثال سلايد 15 من L05 وفاينل 11/1/2025 (مفصلان مستويان θ₁, θ₂ ثم مفصل Roll بزاوية θ₃ على محور اللينك)، ما قيم الصف `1–2` في جدول D-H؟",
      "options": [
        "θ = 90° + θ₂, d = 0, a = 0, α = 90°",
        "θ = θ₂, d = 0, a = L₂, α = 0°",
        "θ = 90° + θ₂, d = L₂, a = L₂, α = −90°",
        "θ = θ₂, d = d₃, a = 0, α = 90°"
      ],
      "correct": 0,
      "expEn": "Because Z₁ (out of page) and Z₂ (along link 2) INTERSECT at Joint 1, a = 0, X₂ points perpendicular to link 2 so θ = 90° + θ₂, and rotating Z₁ to Z₂ about X₂ is α = +90° (with d₃ placed in row 2–H)!",
      "expAr": "لأن Z₁ و Z₂ متقاطعان عند المفصل 1 ← a = 0، ومحور X₂ عمودي على اللينك التاني فتكون الزاوية 90° + θ₂ والالتواء α = 90°."
    },
    {
      "id": "xm-88",
      "level": "easy",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "past-exam",
      "kind": "mcq",
      "tag": "🟢 Easy · Dr. Tarek Sensors Exam (6-Track Encoder)",
      "q": "An **Absolute Encoder** uses **6 tracks** (Dr. Tarek Classroom Exam Q1-C). What is its exact resolution?",
      "qAr": "مُشفّر مطلق (Absolute Encoder) يستخدم **6 مسارات (6 tracks)** (امتحان د. طارق Q1-C). ما دقّته الدقيقة؟",
      "options": [
        "64 positions/rev (360° / 64 = 5.625° per step)",
        "36 positions/rev (360° / 36 = 10° per step)",
        "12 positions/rev (360° / 12 = 30° per step)",
        "32 positions/rev (360° / 32 = 11.25° per step)"
      ],
      "correct": 0,
      "expEn": "For an n-track absolute encoder, N = 2^n = 2^6 = 64 unique codes/positions per revolution, giving an angular resolution of 360° / 64 = 5.625°!",
      "expAr": "عدد المواضع = 2^6 = 64 موضع في اللفة ← الدقة الزاوية = 360° / 64 = 5.625° لكل خطوة."
    },
    {
      "id": "xm-89",
      "level": "trap",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔥 Spot the Bug · BCM vs Physical Pin 18",
      "q": "A student runs `GPIO.setmode(GPIO.BCM)`, `GPIO.setup(18, GPIO.OUT)`, `GPIO.output(18, GPIO.HIGH)` and plugs the LED into **physical pin 18**, but it never lights. Why?",
      "qAr": "طالب ضبط وضع `GPIO.BCM` على رقم 18 لكنه وصّل الليد على **البن الفيزيائي رقم 18** فلم يضئ. ما السبب؟",
      "options": [
        "In BCM mode, 18 means GPIO18 (located at physical pin 12); physical pin 18 is GPIO24!",
        "Physical pin 18 is a GND pin and cannot drive an LED",
        "BCM mode disables GPIO18 until BOARD mode is also enabled",
        "GPIO18 is an input-only pin on Raspberry Pi 4"
      ],
      "correct": 0,
      "expEn": "GPIO18 is at physical pin 12 (PWM0), while physical pin 18 is GPIO24! Classic BCM vs BOARD exam trap.",
      "expAr": "في وضع BCM رقم 18 معناه GPIO18 ومكانه الفيزيائي Pin 12، أما البن الفيزيائي 18 فهو GPIO24!"
    },
    {
      "id": "xm-90",
      "level": "trap",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔥 Spot the Bug · Lab 9 Stepper 4× Slowdown",
      "q": "In the Lab 9 stepper slide code, `time.sleep(0.04)` is indented **inside** the inner 4-pin `for pin, val in zip(pins, step):` loop. How long will **200 steps** actually take?",
      "qAr": "في كود سلايد Lab 9 للـ Stepper تم وضع `time.sleep(0.04)` **داخل** لوب الـ 4 أطراف. كم ثانية ستستغرق **200 خطوة** فعلياً؟",
      "options": [
        "8 seconds (200 × 0.04 s)",
        "32 seconds (4× slower, because it sleeps 0.04 s for EACH of the 4 pins per step!)",
        "2 seconds (4× faster)",
        "0.04 seconds total"
      ],
      "correct": 1,
      "expEn": "Sleeping inside the 4-pin loop waits 4 × 0.04 = 0.16 s per step ⇒ 200 × 0.16 = 32 s instead of 8 s! Move time.sleep(delay) outside the inner loop.",
      "expAr": "وجود sleep داخل لوب الـ 4 أطراف يوقف البرنامج 4 مرات في كل خطوة (4 × 0.04 × 200 = 32 ثانية بدل 8 ثواني)!"
    },
    {
      "id": "xm-91",
      "level": "trap",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔥 Spot the Bug · Lab 8 L298N VS vs VSS & Servo Range",
      "q": "Which statement is TRUE regarding **Lab 8 (L298N & Servo)**?",
      "qAr": "أي عبارة مما يلي **صحيحة** بخصوص **Lab 8 (L298N والسيرفو)**؟",
      "options": [
        "On L298N, VSS is Ground and VS is 3.3V logic",
        "for angle in range(0, 180, 20) reaches 180° cleanly",
        "On L298N, VS = Motor Supply (5–12V) & VSS = Logic Supply (5–7V); and range(0, 180, 20) stops at 160° (must use 181 to hit 180°)",
        "Standard hobby servos use 1000 Hz PWM just like LEDs"
      ],
      "correct": 2,
      "expEn": "L298N VSS is +5V logic supply (NOT GND!), servos require strictly 50 Hz (T=20 ms), and Python's range(0, 180, 20) stops at 160°!",
      "expAr": "في L298N: VS تغذية الموتور و VSS تغذية المنطق (مش أرضي!)، و range(0, 180, 20) يقف عند 160° فقط (نحتاج 181 للوصول لـ 180°)."
    },
    {
      "id": "xm-92",
      "level": "hard",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔴 Hard · Lab 6 Bipolar MCP3208 ADC Formula",
      "q": "Using the Lab 6 general bipolar ADC formula `V_out = ((V_max − V_min)/4095) × value + V_min` on `[−5 V, +5 V]`, what output voltage corresponds to 12-bit reading `value = 4095` and `value = 0`?",
      "qAr": "باستخدام قانون Lab 6 للـ Bipolar ADC على المدى `[−5V, +5V]`، ما الجهد عند `value = 4095` وعند `value = 0`؟",
      "options": [
        "value = 4095 → +3.3 V; value = 0 → 0 V",
        "value = 4095 → +10 V; value = 0 → 0 V",
        "value = 4095 → 0 V; value = 0 → −5 V",
        "value = 4095 → +5 V; value = 0 → −5 V (and ~2048 → 0 V)"
      ],
      "correct": 3,
      "expEn": "At value = 0: V_out = 0 + (−5) = −5 V. At value = 4095: V_out = (10/4095)×4095 − 5 = +5 V. Midscale (~2048) ≈ 0 V!",
      "expAr": "عند value = 0 يساوي V_min = −5V، وعند 4095 يساوي V_max = +5V، وعند المنتصف 2048 يساوي 0V تقريباً."
    },
    {
      "id": "xm-93",
      "level": "trap",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔥 Spot the Bug · Lab 5 Ultrasonic Units & Lab 6 Duty %",
      "q": "What are the physical effects of (1) omitting `* 100` in Lab 5's `((T/2)*((temp*0.6)+331))` and (2) omitting `* 100` in Lab 6's `duty = val / 4095`?",
      "qAr": "ما النتيجة الفعلية لـ (1) نسيان `* 100` في معادلة الـ Ultrasonic بسكشن 5، و(2) نسيان `* 100` في `duty = val / 4095` بسكشن 6؟",
      "options": [
        "(1) Distance is calculated in METERS instead of cm; (2) PWM duty cycle stays between 0% and 1%, leaving the LED almost completely dark!",
        "(1) Distance is in mm; (2) PWM frequency drops to 1 Hz",
        "(1) Sensor burns out; (2) LED flashes at 100% brightness",
        "Neither omission causes any error because Python auto-scales units"
      ],
      "correct": 0,
      "expEn": "Speed of sound 331 + 0.6T is in m/s so multiplying by T/2 yields METERS (need ×100 for cm); ChangeDutyCycle expects 0–100%, so val/4095 gives 0–1%!",
      "expAr": "سرعة الصوت بالمتر/ث فالمسافة تطلع بالمتر (تحتاج ×100 للسم)، و ChangeDutyCycle تستقبل من 0 إلى 100% فـ val/4095 تدي 1% كحد أقصى فيفضل الليد مطفي!"
    },
    {
      "id": "xm-94",
      "level": "medium",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "🟡 Medium · Ch. 9 Resolver Output Signals",
      "q": "How does a **Resolver** (§9.2.3) indicate rotary shaft angle `θ`?",
      "qAr": "كيف يقيس حساس الـ **Resolver** (§9.2.3) زاوية دوران العمود `θ`؟",
      "options": [
        "Using 6 optical tracks encoded in Gray Code",
        "Like a rotary LVDT with two stator secondary windings offset by 90°, outputting AC voltages proportional to sin θ and cos θ",
        "By measuring thermal resistance drift in a Wheatstone bridge",
        "By sending 40 kHz ultrasonic pulses"
      ],
      "correct": 1,
      "expEn": "A Resolver has an AC primary winding on the rotor and two stator secondaries offset by 90°, inducing voltages proportional to sin θ and cos θ directly!",
      "expAr": "الـ Resolver يعمل كـ LVDT دوّار بملفين ثانويين بينهم 90° فيُخرج جهدين متناسبين مع sin θ و cos θ مباشرة."
    },
    {
      "id": "xm-95",
      "level": "medium",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "category": "sensors",
      "kind": "mcq",
      "tag": "🟡 Medium · Gray Code → Binary XOR Conversion",
      "q": "Convert the 4-bit **Gray Code `1011`** to **Natural Binary** using the XOR chain rule (`B_msb = G_msb`, `B_i = B_{i+1} ⊕ G_i`).",
      "qAr": "حوّل كود جراي رباعي البت **`1011`** إلى النظام الثنائي الطبيعي (**Natural Binary**) باستخدام قاعدة الـ XOR.",
      "options": [
        "1011₂ (11₁₀)",
        "1110₂ (14₁₀)",
        "1101₂ (13₁₀ — sector 292.5°–315°)",
        "0100₂ (4₁₀)"
      ],
      "correct": 2,
      "expEn": "B₃ = 1; B₂ = 1⊕0 = 1; B₁ = 1⊕1 = 0; B₀ = 0⊕1 = 1 ⇒ 1101₂ = 13₁₀!",
      "expAr": "B₃=1 ← B₂=1⊕0=1 ← B₁=1⊕1=0 ← B₀=0⊕1=1 ← الناتج 1101 (تساوي 13 عشري)."
    },
    {
      "id": "xm-97",
      "level": "medium",
      "unit": "Lec 7: D-H Representation",
      "category": "part2",
      "kind": "mcq",
      "tag": "🟡 Medium · D-H Prismatic Joint & Old→New Rule",
      "q": "In a standard D-H table, how is a **Prismatic (P)** joint represented, and which axes define parameter `d`?",
      "qAr": "في جدول D-H القياسي، كيف يُمثل المفصل الخطي **Prismatic (P)**، وبين أي محورين تُقاس المسافة `d`؟",
      "options": [
        "θ is the joint variable, and d is measured along X_new",
        "Both θ and d are always 0 for Prismatic joints",
        "a is the joint variable, and d is measured from Z_old to Z_new",
        "θ is a fixed constant angle (e.g., 0° or 90°), the variable linear length (d or l) goes in the `d` column, and `d` is measured from X_old → X_new along Z_old!"
      ],
      "correct": 3,
      "expEn": "From the D-H Cheat Sheet: for a Prismatic (P) joint, θ is constant (NOT a variable) and the linear displacement goes in column `d` — measured from X_old → X_new along Z_old!",
      "expAr": "في المفصل الخطي (P) لا تظهر θ كمتغير بل زاوية ثابتة، والمتغير الخطي (l أو d) يُكتب في خانة d وهي المسافة من X_old إلى X_new على محور Z_old!"
    },
    {
      "id": "xm-98",
      "level": "trap",
      "unit": "Lec 2: Characteristics & Frames",
      "category": "recording",
      "kind": "mcq",
      "tag": "🔥 Exam Trap · Quiz Q-2.6 Right-Hand Rule",
      "q": "In `Kinematics.pdf` p. 4 (`Quiz Q-2.6`), a frame has `o = [0, 0, −1]ᵀ` and `a = [−1, 0, 0]ᵀ`. Solving dot products + unit length gives `n = [0, +1, 0]ᵀ` OR `[0, −1, 0]ᵀ`. Which one is VALID for a robot frame?",
      "qAr": "في `Quiz Q-2.6` (ملخص م. جنة ص 4): `o = [0, 0, −1]ᵀ` و `a = [−1, 0, 0]ᵀ`. أيهما متجه `n` الصحيح الوحيد لنظام محاور يميني؟",
      "options": [
        "Both [0, +1, 0]ᵀ and [0, −1, 0]ᵀ are valid right-handed frames",
        "ONLY n = o × a = [0, +1, 0]ᵀ is valid (since n × o = a); [0, −1, 0]ᵀ is left-handed and INVALID!",
        "ONLY n = [0, −1, 0]ᵀ is valid",
        "Neither is valid because o_z is negative"
      ],
      "correct": 1,
      "expEn": "By Right-Hand Rule, n = o × a = [0, 0, −1] × [−1, 0, 0] = [0, +1, 0]ᵀ! Dot products alone cannot distinguish right-handed from left-handed frames.",
      "expAr": "بقاعدة اليد اليمنى n = o × a = [0, +1, 0]ᵀ فقط! الضرب القياسي لوحده لا يفرق بين النظام اليميني واليساري."
    },
    {
      "id": "xm-99",
      "level": "easy",
      "unit": "Lec 4: Position & Orientation IK",
      "category": "part2",
      "kind": "mcq",
      "tag": "🟢 Easy · 6-DOF Combinations & Euler Typo Check",
      "q": "Combining the 3 standard Position structures (Cartesian, Cylindrical, Spherical) with the 2 Orientation wrists (RPY, Euler) gives how many 6-DOF robot combinations, and what is the TRUE Euler rotation sequence?",
      "qAr": "بدمج الـ 3 تكوينات للموضع مع الـ 2 للتوجيه (RPY و Euler)، كم احتمال لروبوت 6-DOF نحصل عليه، وما الترتيب الصحيح لدورانات Euler؟",
      "options": [
        "5 combinations; Euler = Rot(a,φ)·Rot(o,θ)·Rot(n,ψ)",
        "9 combinations; Euler = Rot(x,φ)·Rot(y,θ)·Rot(z,ψ)",
        "6 combinations; Euler = Rot(a,φ)·Rot(o,θ)·Rot(n,ψ)",
        "6 combinations (3 × 2); and Euler is strictly a → o → a: Rot(a,φ)·Rot(o,θ)·Rot(a,ψ)!"
      ],
      "correct": 3,
      "expEn": "3 Position × 2 Orientation = 6 standard 6-DOF combinations — and watch out for the printed slide typo on Kinematics.pdf p. 11: Euler ends with Rot(a, ψ), NEVER Rot(n, ψ)!",
      "expAr": "3 للموضع × 2 للتوجيه = 6 احتمالات، وانتبه للخطأ المطبعي في سلايد ص 11: ترتيب Euler الصحيح هو a ← o ← a وليس n!"
    },
    {
      "id": "xm-100",
      "level": "medium",
      "unit": "Sections 1–9: Labs",
      "category": "labs",
      "kind": "mcq",
      "tag": "🔥 Eng. Heba Final Law · Convert Signal to Voltage",
      "q": "Using Eng. Heba's Convert-Signal-to-Voltage law `V = ((V_ref_max − V_ref_min) / (2¹² − 1)) × Value + V_ref_min` on a 12-bit MCP3208 with `V_ref_min = −5 V` and `V_ref_max = +5 V`, what voltage does `Value = 1024` represent?",
      "qAr": "باستخدام قانون م. هبة المضمون في الفاينال `V = ((V_ref_max − V_ref_min)/(2¹² − 1)) × Value + V_ref_min` على مدى `[−5V, +5V]` لمحول 12-bit، ما الجهد المقابل لقيمة `Value = 1024`؟",
      "options": [
        "+2.50 V",
        "0.00 V",
        "+1.25 V",
        "−2.50 V (since (10 / 4095) × 1024 + (−5) ≈ 2.50 − 5 = −2.50 V)"
      ],
      "correct": 3,
      "expEn": "Span = 5 − (−5) = 10 V. (10 / 4095) × 1024 − 5 = 2.5006 − 5 ≈ −2.50 V (1024 is ¼ of 4095, so ¼ of the way from −5V to +5V = −2.5V!).",
      "expAr": "المدى 10V و1024 هي ربع 4095 ← ربع المسافة من −5V إلى +5V تساوي +2.5V − 5V = −2.50V!"
    },
    {
      "id": "xm-dh-prismatic-l3",
      "category": "past-exam",
      "source": "Final 9/6/2026 · Q2 (ACE 351)",
      "level": "trap",
      "q": "In the L05 Slide 15 planar 2R robot (links L₁, L₂), Dr. Tarek modifies the last joint along Link 2 from rotary (θ₃) to PRISMATIC (variable L₃) — as in Final 9/6/2026 Q(2). How does Row 2→H of the D-H table change?",
      "qAr": "في روبوت سلايد 15 (مفصلين دورانيين θ1, θ2)، غيّر د. طارق آخر مفصل على اللينك التاني من دوراني (θ3) إلى خطي Prismatic (L3 متغير) كما في فاينل 9/6/2026 Q2 — كيف يتغير الصف الأخير (2→H) في جدول D-H؟",
      "options": [
        "θ = θ₃ (var), d = L₂ + L₃ (var), a = 0, α = 0°",
        "θ = +90° (const), d = 0, a = L₂ + L₃ (var), α = 0°",
        "θ = 0° (const), d = L₃ (var), a = L₂, α = +90°",
        "θ = 0° (const, since X_H ∥ X₂ forever), d = L₂ + L₃ (var), a = 0, α = 0°"
      ],
      "correct": 3,
      "expEn": "Rows 0→1 (θ₁, 0, L₁, 0°) and 1→2 (90°+θ₂, 0, 0, +90°) stay identical because Z₁ and Z₂ still intersect at Joint 1! Changing Joint 2 from rotary to prismatic means X_H stays parallel to X₂ forever ⇒ Row 2→H changes from (θ₃ var, L₂+L₃ const, 0, 0°) to (0° const, L₂+L₃ var, 0, 0°).",
      "expAr": "الصف الأول والتاني زي ما هما تماماً (تقاطع Z₁ و Z₂ عند المفصل 1 لم يتغير). تحويل المفصل الأخير لـ Prismatic معناه X_H ∥ X₂ دائماً ← إذن في صف 2→H تصبح θ = 0° ثابتة و d = L₂ + L₃ متغيرة!"
    },
    {
      "id": "xm-prep-01",
      "category": "lesson",
      "unit": "Lec 1: Intro, Components & Configs",
      "tag": "📘 Book Ch.1",
      "level": "medium",
      "q": "What is the ONLY fundamental difference between a conventional industrial robot and a hydraulic crane attached to a truck?",
      "qAr": "ما هو الفرق الجوهري الوحيد بين الروبوت الصناعي التقليدي والونش (Crane) المثبّت على شاحنة؟",
      "options": [
        "The robot is controlled by a computer running a program (you change its task by changing the program)",
        "Only robots have links, joints, and actuators",
        "A crane cannot move in 3D space",
        "A robot cannot use hydraulic actuators"
      ],
      "correct": 0,
      "expEn": "Both have links, joints, actuators, and an end-effector moving in space. The sole difference is computer-program control vs. a human operator running the crane continuously.",
      "expAr": "كلاهما له وصلات ومفاصل ومحركات؛ الفرق الوحيد أن الروبوت يُدار ببرنامج كمبيوتر (تُغيّر مهمته بتغيير البرنامج) بعكس الونش الذي يحتاج مشغلاً باستمرار."
    },
    {
      "id": "xm-prep-02",
      "category": "lesson",
      "unit": "Lec 1: Intro, Components & Configs",
      "tag": "📘 Book Ch.1",
      "level": "hard",
      "q": "According to the textbook, which of the following is NOT one of the three categories of robot software?",
      "qAr": "طبقاً للكتاب، أيٌّ مما يلي ليس من الفئات الثلاث لبرمجيات الروبوت (Robot Software)؟",
      "options": [
        "Operating system",
        "Computer-Aided Design (CAD) software",
        "Robotic software that calculates joint motions",
        "Application-oriented routines (e.g., vision, assembly, machine loading)"
      ],
      "correct": 1,
      "expEn": "The textbook lists exactly 3 robot software layers: (1) Operating System, (2) Robotic Software (kinematics/joint motion calculation), and (3) Application-Oriented Routines.",
      "expAr": "فئات برمجيات الروبوت الثلاث في الكتاب هي: نظام التشغيل (OS)، برمجيات حساب حركات المفاصل، وبرامج التطبيقات (مثل الرؤية والتجميع) — وليس برامج الـ CAD."
    },
    {
      "id": "xm-prep-03",
      "category": "lesson",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "tag": "📘 Book Ch.1",
      "level": "trap",
      "q": "A robot consistently stops 2 mm to the right of every programmed target point in a tight cluster. How is this diagnosed?",
      "qAr": "روبوت يتوقف دائماً على بُعد 2 مم بالظبط يمين الهدف المبرمج في مجموعة متقاربة جداً — ما التفسير الصحيح؟",
      "options": [
        "Poor repeatability that cannot be corrected",
        "Exceeding maximum payload only",
        "Poor precision/accuracy (systematic error) with HIGH repeatability — easily corrected by subtracting 2 mm in software!",
        "A 7-DOF redundancy error"
      ],
      "correct": 2,
      "expEn": "Tight cluster = HIGH repeatability. A consistent/systematic offset from the target = poor accuracy/precision, which is easily eliminated by adjusting the programmed coordinates!",
      "expAr": "تجمّع النقاط في بقعة ضيقة يعني تكرارية عالية (High Repeatability)، والانحراف الثابت (2 مم) يعني خطأ دقة منتظم يسهل تصحيحه في البرنامج!"
    },
    {
      "id": "xm-prep-04",
      "category": "lesson",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "tag": "📘 Book Ch.1",
      "level": "easy",
      "q": "What defines the SHAPE of a robot's workspace, and what defines its DIMENSION (size)?",
      "qAr": "ما الذي يحدد «شكل» مساحة عمل الروبوت (Workspace Shape)، وما الذي يحدد «أبعادها / حجمها» (Dimension)؟",
      "options": [
        "Link lengths define shape; joint types define size",
        "Payload defines shape; actuators define size",
        "Controller speed defines both shape and size",
        "Joint types define the SHAPE; link lengths define the DIMENSION (size)"
      ],
      "correct": 3,
      "expEn": "Two robots with the same joint types (e.g., R2P) share the same workspace shape (hollow cylinder), while their link lengths scale its physical dimensions!",
      "expAr": "نوع المفاصل (R/P) يحدد شكل فضاء العمل، بينما أطوال الوصلات (Link Lengths) تحدد حجمه وأبعاده."
    },
    {
      "id": "xm-prep-05",
      "category": "lesson",
      "unit": "Lec 2: Specs, Workspace & Frames",
      "tag": "📘 Book Ch.2",
      "level": "hard",
      "q": "When completing a missing column of a 4×4 frame matrix, why is the Cross Product (n × o = a) recommended over Dot Products alone?",
      "qAr": "عند إيجاد عمود ناقص في مصفوفة Frame، لماذا يُفضَّل الضرب الاتجاهي (n × o = a) على معادلات الضرب القياسي (Dot Product) وحدها؟",
      "options": [
        "Dot product equations are scalar and identical for both right- and left-handed frames, whereas the cross product guarantees the unique right-handed direction",
        "Dot products only work in 2D space",
        "Cross products skip the unit-length constraint",
        "Dot products cannot be computed for orthogonal vectors"
      ],
      "correct": 0,
      "expEn": "Scalar dot products (n·o = 0) allow ±sign ambiguity (both right- and left-handed frames satisfy them). The right-hand cross product n × o = a uniquely fixes the sign!",
      "expAr": "معادلات الضرب القياسي تساوي الصفر لكلا الإطارين الأيمن والأيسر (فتعطي إشارتين ±)، بينما الضرب الاتجاهي n × o = a يحدد الاتجاه الأيمن الصحيح بدقة."
    },
    {
      "id": "xm-prep-06",
      "category": "past-exam",
      "unit": "Lec 3: Transformations & Inverse",
      "tag": "📘 Book Ch.2",
      "level": "hard",
      "q": "In the closed-loop robot drilling equation ^U T_R · ^R T_H · ^H T_E = ^U T_P · ^P T_E, what is the exact expression for the unknown ^R T_H?",
      "qAr": "في معادلة المسار المغلق لعملية الحفر ^U T_R · ^R T_H · ^H T_E = ^U T_P · ^P T_E، ما هي الصيغة الصحيحة للمجهول ^R T_H؟",
      "options": [
        "(^H T_E)⁻¹ · ^U T_P · ^P T_E · (^U T_R)⁻¹",
        "(^U T_R)⁻¹ · ^U T_P · ^P T_E · (^H T_E)⁻¹",
        "^U T_P · ^P T_E · (^U T_R)⁻¹ · (^H T_E)⁻¹",
        "(^U T_R)⁻¹ · (^H T_E)⁻¹ · ^U T_P · ^P T_E"
      ],
      "correct": 1,
      "expEn": "Sides matter in matrix algebra! Pre-multiply both sides by (^U T_R)⁻¹ (cancels left) and post-multiply both sides by (^H T_E)⁻¹ (cancels right).",
      "expAr": "الترتيب حاسم في المصفوفات: نضرب الطرفين من الشمال في (^U T_R)⁻¹ ومن اليمين في (^H T_E)⁻¹ فنحصل على (^U T_R)⁻¹ · ^U T_P · ^P T_E · (^H T_E)⁻¹."
    },
    {
      "id": "xm-prep-07",
      "category": "lesson",
      "unit": "Lec 7: D-H Representation",
      "tag": "📘 Book Ch.2 · D-H",
      "level": "trap",
      "q": "What happens if you choose the OPPOSITE direction for an x- or z-axis while assigning D-H frames (and fill the table consistently with your drawing)?",
      "qAr": "ماذا يحدث لو اخترت الاتجاه المعاكس لمحور x أو z أثناء تعيين محاور D-H (مع ملء الجدول بشكل متطابق مع رسمتك)؟",
      "options": [
        "The total robot forward kinematics ^0 T_H becomes completely wrong",
        "You must switch from post-multiplication to pre-multiplication",
        "Individual A_i matrices change, but the total transformation ^0 T_H of the robot stays the SAME",
        "You must add a y-axis transformation"
      ],
      "correct": 2,
      "expEn": "D-H axis direction choices are not unique — flipping an intermediate axis changes individual A_i entries (e.g., ±90° signs), but multiplying them yields the exact same total ^0 T_H!",
      "expAr": "اختيار اتجاه المحور ليس وحيداً: عكس اتجاه محور يغيّر إشارات المصفوفات الفردية A_i لكن حاصل الضرب الكلي ^0 T_H يظل نفسه تماماً!"
    },
    {
      "id": "xm-prep-08",
      "category": "sensors",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "tag": "📘 Ch.9 Switches",
      "level": "medium",
      "q": "In a photoemitter-detector proximity sensor, which configuration detects an object when the object ITSELF reflects the light beam back to the detector?",
      "qAr": "في حساسات القرب الضوئية (Photoemitter-Detector)، أي تكوين يكتشف الجسم عندما يعكس «الجسم نفسه» الشعاع الضوئي نحو المستقبل؟",
      "options": [
        "Opposed (through-beam) configuration",
        "Retroreflective configuration",
        "SPDT three-way configuration",
        "Proximity (diffuse) configuration"
      ],
      "correct": 3,
      "expEn": "In Opposed and Retroreflective modes, the object INTERRUPTS the beam. In Proximity (diffuse) mode, both emitter & detector sit on the same side and the object reflects the beam back!",
      "expAr": "في Opposed و Retroreflective يقوم الجسم بقطع الشعاع؛ أما في Proximity (Diffuse) فيكون الباعث والمستقبل في نفس الجهة والجسم نفسه يعكس الشعاع."
    },
    {
      "id": "xm-prep-09",
      "category": "sensors",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "tag": "📘 Ch.9 LVDT",
      "level": "medium",
      "q": "Which pair correctly lists a major ADVANTAGE and a major DISADVANTAGE of an LVDT compared to potentiometers and encoders?",
      "qAr": "أي خيار يذكر بشكل صحيح ميزة رئيسية وعيب رئيسي لحساس LVDT مقارنةً بالـ Potentiometer والـ Encoder؟",
      "options": [
        "Advantage: less sensitive to wide temperature ranges & high linear accuracy; Disadvantage: limited range of motion & limited frequency response",
        "Advantage: unlimited travel range; Disadvantage: direct digital output",
        "Advantage: works on pure DC excitation; Disadvantage: suffers from wiper contact wear",
        "Advantage: infinite frequency response; Disadvantage: cannot detect direction"
      ],
      "correct": 0,
      "expEn": "LVDTs are frictionless, accurate in their linear range, and temperature-tolerant, but have limited travel range and limited frequency response (core inertia + AC excitation + filter); a demodulator determines direction!",
      "expAr": "ميزة LVDT أنه دقيق في المدى الخطي وأقل تأثراً بالحرارة وبدون احتكاك؛ وعيبه محدودية مدى الحركة ومحدودية الاستجابة الترددية (بسبب كتلة القلب والتردد)."
    },
    {
      "id": "xm-prep-10",
      "category": "sensors",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "tag": "📘 Ch.9 Encoders",
      "level": "trap",
      "q": "In a 4-bit NATURAL BINARY absolute optical encoder, at which count transition do ALL FOUR bits change simultaneously (creating the worst possible misalignment error)?",
      "qAr": "في مشفّر ضوئي مطلق (Absolute Encoder) من 4 بت بالشفرة الثنائية العادية (Natural Binary)، عند أي انتقال تتغير كل الـ 4 بت معاً (أكبر خطأ قراءة ممكن)؟",
      "options": [
        "5 → 6 (0101 → 0110)",
        "7 → 8 (0111 → 1000)",
        "3 → 4 (0011 → 0100)",
        "1 → 2 (0001 → 0010)"
      ],
      "correct": 1,
      "expEn": "0111 (7) → 1000 (8) flips all 4 bits at once! If sensors misalign slightly, the output could falsely read 1111 (15) or 0000 (0). Gray code fixes this so only 1 bit changes per step!",
      "expAr": "الانتقال من 7 (0111) إلى 8 (1000) يغيّر الـ 4 بت دفعة واحدة، مما قد يسبب قراءة خاطئة تماماً عند أقل إزاحة؛ لذلك نستخدم Gray Code حيث يتغير بت واحد فقط!"
    },
    {
      "id": "xm-prep-11",
      "category": "sensors",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "tag": "📘 Ch.9 Encoders",
      "level": "hard",
      "q": "In a 1X quadrature incremental encoder, signal A has a FALLING edge while signal B = 1. What direction of rotation does this indicate?",
      "qAr": "في مشفّر تزايدي (Incremental Encoder) بنمط 1X، عند حدوث حافة هابطة (Falling Edge) للإشارة A بينما الإشارة B = 1، ما اتجاه الدوران؟",
      "options": [
        "Counterclockwise (CCW)",
        "Stationary / zero index pulse",
        "Clockwise (CW) — while B falling with A = 1 indicates Counterclockwise (CCW)",
        "Direction cannot be determined from A and B"
      ],
      "correct": 2,
      "expEn": "Per Ch. 9 quadrature decoding (1X mode): A falling while B = 1 ⇒ Clockwise (CW); B falling while A = 1 ⇒ Counterclockwise (CCW). Two channels offset by ¼ cycle (90°) detect direction & reject jitter!",
      "expAr": "حسب شابتر 9 (نمط 1X): الحافة الهابطة لـ A مع B = 1 تعني دوران مع عقارب الساعة (CW)، بينما هبوط B مع A = 1 يعني عكس عقارب الساعة (CCW)."
    },
    {
      "id": "xm-prep-12",
      "category": "sensors",
      "unit": "Lec 5–6: Sensors (Ch. 9)",
      "tag": "📘 Ch.9 Strain Gage",
      "level": "medium",
      "q": "What are the two essential jobs of the differential buffer amplifier connected to the output of a Strain Gage Wheatstone bridge?",
      "qAr": "ما هما الوظيفتان الأساسيتان لمكبّر العزل التفاضلي (Differential Buffer Amplifier) المتصل بمخرج قنطرة وتستون لـ Strain Gage؟",
      "options": [
        "Generate AC excitation and convert Gray code to Binary",
        "Replace the dummy gage and cancel leadwire resistance",
        "Debounce mechanical switches and count encoder pulses",
        "Provide HIGH input impedance (so it does not load the bridge) and HIGH gain (to amplify the tiny millivolt output)"
      ],
      "correct": 3,
      "expEn": "Strain-gage resistance changes are tiny (mV output), so the differential buffer amplifier provides (1) very high input impedance so it draws negligible current from the bridge, and (2) high gain.",
      "expAr": "التغير في مقاومة الـ Strain Gage ضئيل جداً (ملي فولت)، لذلك يوفر المكبّر التفاضلي: ممانعة دخل عالية جداً (حتى لا يُحمّل القنطرة) + تكبير عالٍ للإشارة."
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
    ],
    "sectionsPlaylist": {
      "titleEn": "Unimate Community — 3 Robotics Sections Explained (Menoufia Univ.)",
      "titleAr": "🔧 قائمة شرح 3 سكاشن روبوتكس — Unimate Community (جامعة المنوفية)",
      "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe6nsomtNSnmo0S-5os31-4f&si=NU6MqadS4fz-MCDM"
    }
  },
  "finalBlueprint": {
    "titleEn": "🎯 ACE 322 Final Exam Night Blueprint (100% On-Syllabus — Trajectory & Ch. 9 Derivations Excluded!)",
    "titleAr": "🎯 خريطة ليلة الفاينال المضمونة (منهج ACE 322 الفعلي فقط — بدون Trajectory الملغي وبدون إثباتات شابتر 9!)",
    "expectedEssays": [
      {
        "num": "1",
        "titleEn": "Matrix Transformations (Trans / Rot → P_new & F_new)",
        "titleAr": "سؤال المصفوفات (Trans / Rot وحساب الموضع الجديد للنقطة والـ Frame — Pre vs Post!)",
        "lessonId": "lec3"
      },
      {
        "num": "2",
        "titleEn": "D-H Representation (Frame Drawing + Table)",
        "titleAr": "سؤال D-H Representation (الرسمة + الجدول معاً — الجدول بدون رسمة = صفر!)",
        "lessonId": "lec7"
      },
      {
        "num": "3",
        "titleEn": "Inverse Transformation Matrix (T⁻¹) & Camera Loop",
        "titleAr": "سؤال معكوس المصفوفة (T⁻¹ بالرموز أو بالأرقام) + معادلة الكاميرا",
        "lessonId": "lec3"
      },
      {
        "num": "4",
        "titleEn": "Ch. 1 Theory & Workspace (+ Inverse Kinematics)",
        "titleAr": "سؤال نظري شابتر 1 (التصنيفات، الـ 7 مكونات، البرمجة، الـ Workspace) + IK",
        "lessonId": "lec1"
      },
      {
        "num": "5",
        "titleEn": "Ch. 9 Sensors (Exact 10 Points + Strain Gauge Drawings!)",
        "titleAr": "شابتر 9 الحساسات (الـ 10 نقط المطلوبة فقط + رسمتي Dummy Gauge و 3-Wire زي الكويز!)",
        "lessonId": "lec6"
      }
    ],
    "dhVideos": [
      {
        "icon": "⭐",
        "lang": "AR",
        "duration": "44:09",
        "title": "DH Table Explained Simply | شرح Denavit–Hartenberg خطوة بخطوة — Steven Ayman",
        "url": "https://youtu.be/5cHSlHXxW_8"
      },
      {
        "icon": "🔥",
        "lang": "AR",
        "duration": "59:23",
        "title": "Robotics Section #05 — Forward Kinematics & DH-Table (من الصفر!) — Mohamed Khaled Farouk",
        "url": "https://youtu.be/DlAEYrcFFeY"
      },
      {
        "icon": "🇪🇬",
        "lang": "AR",
        "duration": "21:13",
        "title": "Robotics: Lecture 05 (Examples on Forward Kinematics / D-H) — Dr. Mahmoud Abdelrahim",
        "url": "https://youtu.be/5TZVdtnRU8g"
      },
      {
        "icon": "⚡",
        "lang": "EN",
        "duration": "10:40",
        "title": "Robotics DH Parameters (Standard vs Modified — Focus on Standard D-H!) — Kevin Wood",
        "url": "https://youtu.be/zmaUbNrbjzY"
      },
      {
        "icon": "📐",
        "lang": "EN",
        "duration": "25:53",
        "title": "ME 5243 - 24.2 - Representing Spatial Mechanisms: DH Parameters — Van de Ven",
        "url": "https://youtu.be/FTXUjy6x0_g"
      }
    ],
    "playlistsAndDrive": [
      {
        "icon": "🎓",
        "labelEn": "Unimate Community — Lectures Playlist (Menoufia)",
        "labelAr": "شرح محاضرات الروبوتكس (شباتر المنهج) — Unimate Community",
        "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe7H9n0m4ni4uexQSr6jQkkP&si=QtzSjzSmvHy7ZKoQ"
      },
      {
        "icon": "🔧",
        "labelEn": "Unimate Community — 3 Sections Playlist (NEW!)",
        "labelAr": "شرح 3 سكاشن روبوتكس عندكم — Unimate Community",
        "url": "https://youtube.com/playlist?list=PLBhdbUQAEBe6nsomtNSnmo0S-5os31-4f&si=NU6MqadS4fz-MCDM"
      },
      {
        "icon": "📁",
        "labelEn": "Robotics 1 — Drive (Slides, Summaries, Past Exams, Book)",
        "labelAr": "مجمع المادة (سلايدات · ملخصات ch.2 والزيتونة · امتحانات سابقة)",
        "url": "https://drive.google.com/drive/folders/1-cwNE_9LCbV_xsWuF6eq9lDsR06pypoG"
      },
      {
        "icon": "📘",
        "labelEn": "ch.2 (روبوتات صناعية 1).pdf — From Page 6 (IK & D-H)",
        "labelAr": "ملخص ch.2 (من صفحة 6: شرح مبسط للـ IK و D-H)",
        "url": "https://drive.google.com/file/d/1Io67tZrNbfuvdlq3vKTS4GyUNxVHe9tS/view?usp=drivesdk"
      }
    ]
  },
  "flashcards": [
    {
      "id": "fc-1",
      "cat": "ch1",
      "tag": "Ch. 1 · Classifications",
      "qEn": "Which JIRA classes does the American RIA consider true robots, and why?",
      "qAr": "أي فئات من تصنيف JIRA الياباني يعتبرها التصنيف الأمريكي RIA روبوتات حقيقية؟ ولماذا؟",
      "aEn": "Classes 3–6 (Variable Sequence, Playback, NC, Intelligent) — because RIA requires a robot to be easily reprogrammable (excludes Class 1 Manual & Class 2 Fixed Sequence).",
      "aAr": "الفئات 3 إلى 6 فقط؛ لأن تعريف RIA يشترط سهولة إعادة البرمجة (فيستبعد الفئة 1 اليدوي والفئة 2 التسلسل الثابت)."
    },
    {
      "id": "fc-2",
      "cat": "ch1",
      "tag": "Ch. 1 · Classifications",
      "qEn": "AFR Type C vs. Type D (French Classification)",
      "qAr": "ما الفرق بين Type C و Type D في التصنيف الفرنسي (AFR)؟",
      "aEn": "Both are programmable, servo-controlled robots with continuous trajectories. Type D can ALSO gather information from its surroundings (sensors).",
      "aAr": "كلاهما قابل للبرمجة ومحكوم بسيرفو، لكن Type D يتميز بقدرته على استشعار البيئة المحيطة (الحساسات)."
    },
    {
      "id": "fc-3",
      "cat": "ch1",
      "tag": "Ch. 1 · Components",
      "qEn": "Human-Body Analogies of the 7 Robot Components",
      "qAr": "التشبيهات البيولوجية لمكونات الروبوت السبعة (عظم · يد · عضلات · مخيخ · مخ · عيون · كتاب)",
      "aEn": "Manipulator = bones · End-Effector = hand · Actuators = muscles · Controller = cerebellum · Processor = brain · Sensors = eyes/ears · Software = the book.",
      "aAr": "الذراع = العظام · الطرف النهائي = اليد · المحركات = العضلات · المتحكم = المخيخ · المعالج = المخ · الحساسات = الحواس · السوفتوير = الكتاب."
    },
    {
      "id": "fc-4",
      "cat": "ch1",
      "tag": "Ch. 1 · Software",
      "qEn": "What are the 3 types of Robot Software?",
      "qAr": "ما هي الفئات الثلاث لبرمجيات الروبوت (Robot Software)؟",
      "aEn": "1) Operating System (OS) · 2) Robotic Software (calculates joint motions) · 3) Application-Oriented Routines (vision, assembly, machine loading).",
      "aAr": "1) نظام التشغيل · 2) برمجيات حساب حركات المفاصل · 3) برامج التطبيقات المخصصة (الرؤية، التجميع، التحميل)."
    },
    {
      "id": "fc-5",
      "cat": "ch1",
      "tag": "Ch. 1 · DOF",
      "qEn": "Why is a 7-DOF robot harder to control than a 6-DOF robot?",
      "qAr": "ما مشكلة الروبوت ذي الـ 7 درجات حرية (7-DOF) مقارنةً بـ 6-DOF؟",
      "aEn": "No unique solution (infinite solutions for the same pose) — requires an extra decision-making routine (e.g., fastest or shortest path) and higher computation.",
      "aAr": "له عدد لا نهائي من الحلول لنفس الوضع (لا يوجد حل وحيد)، فيحتاج خوارزمية قرار لاختيار أسرع أو أقصر مسار مما يزيد الحسابات."
    },
    {
      "id": "fc-6",
      "cat": "ch1",
      "tag": "Ch. 1 · Configs",
      "qEn": "The 5 Robot Configurations (Joints & Workspace Shape)",
      "qAr": "التكوينات الخمسة للروبوت (ترتيب المفاصل وشكل فضاء العمل)",
      "aEn": "Cartesian (3P → box) · Cylindrical (R2P → hollow cylinder) · Spherical (2RP → hollow sphere) · Articulated (3R → complex dome, most common) · SCARA (parallel R + vertical P → fast horizontal assembly).",
      "aAr": "ديكارتي 3P (صندوق) · أسطواني R2P (أسطوانة مفرغة) · كروي 2RP (كرة مفرغة) · مفصلي 3R (الأكثر شيوعاً) · SCARA (تجميع أفقي سريع)."
    },
    {
      "id": "fc-7",
      "cat": "ch1",
      "tag": "Ch. 1 · Specs",
      "qEn": "Why is Repeatability more critical than Precision/Accuracy?",
      "qAr": "لماذا التكرارية (Repeatability) أهم من الدقة (Precision / Accuracy)؟",
      "aEn": "A precision error is consistent/systematic so you can cancel it in software. A repeatability error is random and unpredictable, so it cannot be eliminated.",
      "aAr": "خطأ الدقة ثابت ومنتظم فيمكن تصحيحه في الكود، أما خطأ التكرارية فعشوائي غير متوقع ولا يمكن التخلص منه."
    },
    {
      "id": "fc-8",
      "cat": "ch1",
      "tag": "Ch. 1 · Specs",
      "qEn": "Payload vs. Maximum Load Capacity",
      "qAr": "الفرق بين الحمولة المقننة (Payload) وأقصى حمل (Max Load Capacity)",
      "aEn": "At Payload, the robot meets ALL specifications (accuracy, speed). Max Load can be much higher, but accuracy, trajectory, and deflection degrade.",
      "aAr": "عند الـ Payload يحافظ الروبوت على كل مواصفاته؛ أما أقصى حمل فقد يكون أكبر بكثير لكن تقل الدقة ويحدث انحناء وحيود عن المسار."
    },
    {
      "id": "fc-9",
      "cat": "ch1",
      "tag": "Ch. 1 · Workspace",
      "qEn": "What controls Workspace SHAPE vs. Workspace DIMENSION?",
      "qAr": "ما الذي يحدد شكل فضاء العمل وما الذي يحدد حجمه (أبعاده)؟",
      "aEn": "Joint types (R / P) define the SHAPE; Link lengths define the DIMENSION (size).",
      "aAr": "نوع المفاصل (دوراني/خطي) يحدد الشكل، وأطوال الوصلات تحدد الحجم والأبعاد."
    },
    {
      "id": "fc-10",
      "cat": "ch2",
      "tag": "Ch. 2 · Frames",
      "qEn": "6 Orthonormality Constraints & Why Cross Product Beats Dot Product",
      "qAr": "القيود الستة للـ Frame ولماذا الضرب الاتجاهي أفضل من القياسي؟",
      "aEn": "3 perpendicularity (n·o = o·a = a·n = 0) + 3 unit length (‖n‖=‖o‖=‖a‖=1) ⇒ 6 independent DOFs out of 12 numbers. Cross product (n × o = a) guarantees the unique right-handed direction!",
      "aAr": "3 شروط تعامد + 3 شروط طول الوحدة (= 6 مستقلين من 12). الضرب القياسي يقبل الأيمن والأيسر، أما n × o = a فيضمن الاتجاه الأيمن الوحيد!"
    },
    {
      "id": "fc-11",
      "cat": "ch2",
      "tag": "Ch. 2 · Matrices",
      "qEn": "Where is (−Sθ) located in Rot(x), Rot(y), and Rot(z)?",
      "qAr": "أين يقع السالب (−Sθ) في مصفوفات الدوران الثلاث Rot(x) و Rot(y) و Rot(z)؟",
      "aEn": "Rot(x): Row 2, Col 3 · Rot(y): Row 3, Col 1 (the flipped one!) · Rot(z): Row 1, Col 2.",
      "aAr": "في Rot(x): صف 2 عمود 3 · في Rot(y): صف 3 عمود 1 (الوحيدة المعكوسة!) · في Rot(z): صف 1 عمود 2."
    },
    {
      "id": "fc-12",
      "cat": "ch2",
      "tag": "Ch. 2 · Pre vs Post",
      "qEn": "Golden Pre-Multiply vs. Post-Multiply Rule (Fixed vs. Moving)",
      "qAr": "القاعدة الذهبية: متى نضرب شمال (Pre) ومتى نضرب يمين (Post)؟",
      "aEn": "Fixed Reference axes (x, y, z) → PRE-multiply on the LEFT (reverse order). Current Moving axes (n, o, a) → POST-multiply on the RIGHT (same order). F_new = Pre · F_old · Post!",
      "aAr": "المحاور الثابتة (x, y, z) تروح شمال بترتيب عكسي (Pre)، والمتحركة (n, o, a) تروح يمين بنفس ترتيبها (Post)!"
    },
    {
      "id": "fc-13",
      "cat": "ch2",
      "tag": "Ch. 2 · Inverse",
      "qEn": "Fast Formula for the Inverse of a 4×4 Homogeneous Matrix T⁻¹",
      "qAr": "القانون السريع لمعكوس مصفوفة التحويل المتجانسة T⁻¹",
      "aEn": "Transpose the 3×3 rotation submatrix (Rᵀ) and set the 4th position column to [−(p·n), −(p·o), −(p·a), 1]ᵀ. (NEVER just transpose the whole 4×4!)",
      "aAr": "ندوّر الجزء 3×3 (Rᵀ)، والعمود الرابع يكون سالب الضرب القياسي: −(p·n) و −(p·o) و −(p·a) ثم 1."
    },
    {
      "id": "fc-14",
      "cat": "ch2",
      "tag": "Ch. 2 · Camera Loop",
      "qEn": "Camera on Link k — Motion Equation ^E T_obj",
      "qAr": "معادلة حركة الطرف النهائي للوصول للجسم عندما تكون الكاميرا على الوصلة k",
      "aEn": "^k T_H · ^H T_E · ^E T_obj = ^k T_cam · ^cam T_obj  ⇒  ^E T_obj = (^H T_E)⁻¹ · (^k T_H)⁻¹ · ^k T_cam · ^cam T_obj.",
      "aAr": "نضرب الطرفين من الشمال في (^k T_H)⁻¹ ثم (^H T_E)⁻¹ فتصبح: ^E T_obj = (^H T_E)⁻¹ · (^k T_H)⁻¹ · ^k T_cam · ^cam T_obj."
    },
    {
      "id": "fc-15",
      "cat": "ch2",
      "tag": "Ch. 2 · Cyl & Sph",
      "qEn": "Exact Motion Sequences: Cylindrical vs. Spherical Coordinates",
      "qAr": "ترتيب الحركات الدقيق في الإحداثيات الأسطوانية مقابل الكروية",
      "aEn": "Cylindrical: Trans(r,0,0) → Rot(z,α) → Trans(0,0,ℓ). Spherical: Trans(0,0,r) → Rot(y,β) → Rot(z,γ). Restore orientation by POST-multiplying local inverse rotations!",
      "aAr": "الأسطواني: r على x ← α حول z ← ℓ على z. الكروي: r على z ← β حول y ← γ حول z. ونستعيد التوجيه بالضرب يميناً (Post) حتى لا يتغير الموقع!"
    },
    {
      "id": "fc-16",
      "cat": "ch2",
      "tag": "Ch. 2 · IK Branches",
      "qEn": "Why do Spherical IK problems produce TWO valid angle branches?",
      "qAr": "لماذا تعطي الكينماتيكا العكسية للروبوت الكروي فرعين (حلّين) للزوايا؟",
      "aEn": "Because r = √(x²+y²+z²) > 0 fixes the sign of cos β (= z/r), NOT sin β! So tan γ = y/x yields γ (Q I/IV) and γ ± 180°, giving two matched pairs (β, γ) and (−β, γ±180°).",
      "aAr": "لأن r > 0 تحدد إشارة cos β فقط ولا تحدد إشارة sin β، فتنتج قيمتان لـ γ بينهما 180° ومع كل واحدة إشارة مقابلة لـ β."
    },
    {
      "id": "fc-17",
      "cat": "ch2",
      "tag": "Ch. 2 · RPY vs Euler",
      "qEn": "RPY vs. Euler Angles — What is the ONLY difference?",
      "qAr": "الفرق الوحيد بين زوايا RPY وزوايا Euler",
      "aEn": "Both rotate about CURRENT (moving) axes (post-multiplied): RPY = Rot(a,φ_a)·Rot(o,φ_o)·Rot(n,φ_n) [a→o→n], whereas Euler = Rot(a,φ)·Rot(o,θ)·Rot(a,ψ) [a→o→a]! Only the 3rd axis differs.",
      "aAr": "كلاهما دوران حول المحاور المتحركة (Post): في RPY الترتيب a → o → n، وفي Euler الترتيب a → o → a (المحور الثالث فقط يختلف!)."
    },
    {
      "id": "fc-18",
      "cat": "ch2",
      "tag": "Ch. 2 · D-H Order",
      "qEn": "The 4 D-H Parameters & Exact Order (Old → New Rule)",
      "qAr": "ترتيب معاملات D-H الأربعة وقاعدة Old → New الذهبية",
      "aEn": "1) θ: Rot(Z_old) so X_old ∥ X_new (R var) · 2) d: Trans(Z_old) so X_old ≡ X_new (P var) · 3) a: Trans(X_new) so O_old ≡ O_new · 4) α: Rot(X_new) so Z_old ≡ Z_new. NEVER move along Y!",
      "aAr": "أول اتنين على Z القديم (θ توازي X ← d انطباق X)، وآخر اتنين على X الجديد (a انطباق الأصل ← α انطباق Z) — وممنوع الحركة على Y نهائياً!"
    },
    {
      "id": "fc-19",
      "cat": "ch2",
      "tag": "Ch. 2 · D-H Cases",
      "qEn": "The 4 Geometric Cases for Choosing X_n Between Z_{n-1} and Z_n",
      "qAr": "الحالات الهندسية الأربع لاختيار محور X_n بين Z_{n-1} و Z_n",
      "aEn": "1) Skew → unique shortest common normal (a≠0) · 2) Intersecting → normal to plane via RHR cross product at intersection (a=0!) · 3) Parallel → pick normal intersecting prev X / along link (d=0, α=0°) · 4) Coincident → parallel to prev X (a=0, α=0°).",
      "aAr": "متخالفان (أقصر عمودي مشترك) · متقاطعان (عمودي على مستواهم من نقطة التقاطع بالضرب الاتجاهي، a=0) · متوازيان (على اللينك لتصفير d، وα=0) · منطبقان (موازي للسابق)."
    },
    {
      "id": "fc-20",
      "cat": "ch2",
      "tag": "Ch. 2 · D-H Exam Rules",
      "qEn": "Dr. Tarek's 2 Strict D-H Exam Rules (Grading & Self-Check)",
      "qAr": "قانونا د. طارق الحاسمان في سؤال D-H (التصحيح + التأكد الفوري)",
      "aEn": "1) Table WITHOUT Frame Drawing = ZERO! Always draw numbered joints + Z + X + side comments. 2) Every internal link length & DOF variable MUST appear in the table (base offsets l₁,l₂,l₃ or d₁ belong in ^U T_0!).",
      "aAr": "1) الجدول بدون رسم المحاور = صفر! 2) كل متغير مفصل وطول داخلي لازم يظهر في الجدول (أما أبعاد القاعدة فتذهب لـ ^U T_0)."
    },
    {
      "id": "fc-21",
      "cat": "ch2",
      "tag": "Ch. 2 · D-H Traps",
      "qEn": "The 90° + θ₂ Trap & Changing Last Joint from Rotary (θ₃) to Prismatic (L₃)",
      "qAr": "فخ 90° + θ₂ (سلايد 15) وتأثير تغيير آخر مفصل من Rotary إلى Prismatic (فاينل 9/6/2026 Q2)",
      "aEn": "Because Z₁ ∩ Z₂ at Joint 1, X₂ ⊥ Link 2 ⇒ Row 1–2 = (90°+θ₂, 0, 0, +90°). Changing Joint 2 from Rotary θ₃ to Prismatic L₃ makes X_H ∥ X₂ FOREVER ⇒ Row 2–H changes from (θ₃ var, L₂+L₃ const) to (0° const, L₂+L₃ var)!",
      "aAr": "في الوضع الصفري المفرود X₂ عمودي على X₁ فتظهر 90°+θ₂. وعند تحويل آخر مفصل لـ Prismatic يصبح X_H ∥ X₂ في كل الأوضاع ← صف 2–H يصبح (0° ثابت، L₂+L₃ متغير)!"
    },
    {
      "id": "fc-22",
      "cat": "ch2",
      "tag": "Ch. 2 · SCARA Trap",
      "qEn": "Pr. 2.19 (4-DOF SCARA) — The 2d₂ Offset & x₂ ∥ x₃ Forever Traps",
      "qAr": "أشهر فخين في مسألة SCARA (Pr. 2.19): إزاحة 2d₂ وتوازي x₂ ∥ x₃",
      "aEn": "1) Stacked links (Link 2 on top of Link 1) ⇒ midline offset d = d₂ + d₂ = 2d₂ (clevis/forked joint ⇒ d = 0). 2) A joint moves ONLY what is AFTER it ⇒ Prismatic Joint 2 keeps x₂ ∥ x₃ FOREVER (Row 2–3: θ = 0°, d = d₆), and Rotary Joint 3 rotates x_H (Row 3–H: θ = θ₃, d = d₅ − d₆)!",
      "aAr": "1) تراكب اللينكين فوق بعض يعطي 2d₂ (الشوكي = 0). 2) الجوينت تحرك ما بعدها فقط ← في صف 2–3 يكون θ=0° و d=d₆، وفي 3–H يكون θ=θ₃ و d=d₅−d₆!"
    },
    {
      "id": "fc-23",
      "cat": "ch9",
      "tag": "Ch. 9 · Basics",
      "qEn": "What is a Sensor / Transducer, and how do you get Speed from Position?",
      "qAr": "ما هو الحساس (Sensor / Transducer) وكيف نحصل على السرعة من حساس الموقع؟",
      "aEn": "A sensor (active element = transducer) converts a physical parameter into a processable electrical signal. Speed = rate of change (Δx / Δt) of consecutive position readings.",
      "aAr": "الحساس (وعنصره الفعال Transducer) يحوّل الكمية الفيزيائية لإشارة قابلة للمعالجة؛ ونحسب السرعة بمعدل تغير قراءات الموقع بالنسبة للزمن."
    },
    {
      "id": "fc-24",
      "cat": "ch9",
      "tag": "Ch. 9 · Proximity & Switches",
      "qEn": "Proximity Sensor vs. Mechanical Switch (plus Switch Poles/Throws & Debouncing)",
      "qAr": "الفرق بين حساس القرب والمفتاح الميكانيكي + أنواع المفاتيح + الـ Debouncing",
      "aEn": "Proximity sensors detect presence WITHOUT contact (magnetic, capacitive, inductive, eddy-current, photoemitter-detector: Opposed / Retroreflective / Diffuse). Switches require physical contact (SPST, SPDT [3-way = 3 terminals], DPST, DPDT) and need hardware/software DEBOUNCING to remove contact chatter.",
      "aAr": "حساس القرب يعمل بدون تلامس (مغناطيسي/سعوي/حثي/ضوئي)، أما المفتاح فيعمل بالتلامس (SPST/SPDT/DPST/DPDT) ويحتاج Debouncing لإزالة ارتداد التلامس."
    },
    {
      "id": "fc-25",
      "cat": "ch9",
      "tag": "Ch. 9 · Potentiometer",
      "qEn": "What is a Potentiometer & How Does It Work?",
      "qAr": "ما هو الـ Potentiometer وفيماذا يُستخدم؟",
      "aEn": "An inexpensive analog rotary/linear position sensor using a sliding wiper on a resistive element arranged as a voltage divider — output voltage is linearly proportional to displacement (trim pot uses a screw for fine adjustments).",
      "aAr": "مقاومة متغيرة تناظرية رخيصة تقيس الموضع الدوراني أو الخطي عبر منزلق (Wiper) في دائرة مجزئ جهد فيتناسب جهد الخرج خطياً مع الإزاحة."
    },
    {
      "id": "fc-26",
      "cat": "ch9",
      "tag": "Ch. 9 · LVDT",
      "qEn": "LVDT Principle & Output for All 3 Core Positions",
      "qAr": "مبدأ عمل LVDT وخرج الإشارة في الحالات الثلاث لموقع القلب الحديدي (Core)",
      "aEn": "AC-excited transformer (1 primary + 2 opposing secondaries): (1) Centered / Null → V₁ = V₂ ⇒ V_out = 0; (2) Core Right → V_out proportional to shift, in-phase (+ after demodulation); (3) Core Left → V_out proportional to shift, 180° out-of-phase (− after demodulation).",
      "aAr": "محول يتغذى بـ AC: في المنتصف (Null) الجهدين متساويين متعاكسين فالخرج = 0؛ يميناً الخرج متناسب وفي نفس الطور (+)؛ يساراً متناسب وبفرق طور 180° (−) وتُعرف الإشارة بدائرة Demodulation."
    },
    {
      "id": "fc-27",
      "cat": "ch9",
      "tag": "Ch. 9 · Absolute Encoder",
      "qEn": "Absolute Optical Encoder: Resolution Formula, Problem & Gray Code Fix (Quiz Q1!)",
      "qAr": "المشفّر الضوئي المطلق: قانون الدقة، المشكلة الأساسية، والحل (سؤال الكويز الفعلي!)",
      "aEn": "Gives a unique N-bit digital word per position. Resolution = 2^N states, or Δθ = 360° / 2^N (e.g., 6 tracks → 64 states, 5.625°/step). Problem: multiple bits flip at once in natural binary (e.g., 7→8: 0111→1000) causing huge error on misalignment. Fix: Gray Code (only 1 bit changes per step; convert back to binary via XOR: B_i = B_{i+1} ⊕ G_i).",
      "aAr": "يعطي كوداً رقمياً فريداً لكل زاوية. الدقة = 2^N (لـ 6 مسارات = 64 حالة، 5.625°). مشكلته تغير عدة بتات معاً عند الانتقال في Binary، والحل هو Gray Code (بت واحد فقط يتغير) والتحويل بـ XOR."
    },
    {
      "id": "fc-28",
      "cat": "ch9",
      "tag": "Ch. 9 · Incremental Encoder",
      "qEn": "Incremental Encoder: A, B, INDEX & Resolution (1X vs. 4X)",
      "qAr": "المشفّر التزايدي (Incremental): قنوات A و B و INDEX والدقة (1X مقابل 4X)",
      "aEn": "Higher resolution at lower cost, measures RELATIVE motion (needs limit switch for absolute zero). Channels A & B are 90° (¼ cycle) out of phase to detect direction (1X: A↓ while B=1 → CW; B↓ while A=1 → CCW) & reject jitter; INDEX = 1 pulse/rev. Resolution: 1X = 360°/PPR · 4X = 360°/(4×PPR).",
      "aAr": "أعلى دقة وأرخص لكنه يقيس إزاحة نسبية (يحتاج Limit Switch لنقطة الصفر). قناتا A و B بفرق طور 90° لتحديد الاتجاه، و INDEX نبضة كل لفة. الدقة: 1X = 360°/PPR و 4X = 360°/(4×PPR)."
    },
    {
      "id": "fc-29",
      "cat": "ch9",
      "tag": "Ch. 9 · Strain Gage",
      "qEn": "What is a Strain Gage, Typical Values & What Changes Its Resistance?",
      "qAr": "ما هو الـ Strain Gage وقيمه النموذجية والعوامل التي تغيّر مقاومته؟",
      "aEn": "Measures tiny surface strain (and indirectly force/torque/pressure). Typical metal foil: Constantan, 120 Ω, GF ≈ 2, Polyimide backing, Epoxy adhesive. R = ρL/A changes due to: (1) Length L ↑, (2) Area A ↓, (3) Piezoresistive resistivity ρ change, AND unwanted (4) Temperature changes!",
      "aAr": "يقيس الانفعال السطحي (وبالتبعية القوة والعزم). قيمه النموذجية: Constantan و 120 Ω و GF≈2. تتغير مقاومته بتغير الطول L والمساحة A والمقاومة النوعية ρ — وبشكل غير مرغوب بسبب الحرارة!"
    },
    {
      "id": "fc-30",
      "cat": "ch9",
      "tag": "Ch. 9 · Temp Error (Quiz!)",
      "qEn": "How Does Temperature Affect a Strain Gage & How Do We Overcome It? (Quiz Q1!)",
      "qAr": "كيف تؤثر الحرارة على الـ Strain Gage وكيف نعالجها بالرسم؟ (سؤال الكويز!)",
      "aEn": "Temperature changes BOTH wire resistivity and causes thermal expansion of gage & specimen → false apparent strain! Fix: place an identical UNLOADED Dummy Gage (on same material at same temperature) in the ADJACENT arm of a Wheatstone Bridge so ΔR_T cancels out!",
      "aAr": "الحرارة تغير مقاومة السلك وتسبب تمدداً حرارياً يعطي قراءة انفعال وهمية! الحل: وضع Dummy Gage مماثل غير محمّل في الذراع المجاور (Adjacent Arm) في قنطرة وتستون فيلغي التأثير الحراري!"
    },
    {
      "id": "fc-31",
      "cat": "ch9",
      "tag": "Ch. 9 · Leadwire Error",
      "qEn": "How Do Long Leadwires Cause Error & How Does 3-Wire Compensation Fix It?",
      "qAr": "كيف تسبب الأسلاك الطويلة خطأ في قراءة Strain Gage وكيف تعالجها وصلة 3-Wire؟",
      "aEn": "Long leadwire resistance R_L varies with temperature and adds a false ΔR in series with the active gage. Fix: 3-Wire Connection places one leadwire (R_L) in the active arm and an identical leadwire (R_L) in the adjacent arm, while the 3rd wire goes to the high-impedance detector (zero current) ⇒ leadwire drifts cancel!",
      "aAr": "تغير مقاومة الأسلاك الطويلة مع الحرارة يعطي قراءة خاطئة؛ الحل وصلة 3-Wire التي تضع سلكاً في الذراع الفعال وسلكاً مماثلاً في الذراع المجاور، والثالث لجهاز القياس (تيار ≈ 0) فيتلاشى الخطأ!"
    },
    {
      "id": "fc-32",
      "cat": "ch9",
      "tag": "Ch. 9 · Buffer Amp",
      "qEn": "Two Jobs of the Differential Buffer Amplifier on a Wheatstone Bridge",
      "qAr": "الوظيفتان الأساسيتان لمكبّر العزل التفاضلي (Differential Buffer Amp) مع قنطرة وتستون",
      "aEn": "1) Very HIGH input impedance so it does not load the Wheatstone bridge. 2) HIGH gain to amplify the tiny millivolt strain-gage voltage change.",
      "aAr": "1) ممانعة دخل عالية جداً لعدم تحميل القنطرة. 2) تكبير عالٍ لإشارة الملي فولت الصغيرة."
    },
    {
      "id": "fc-33",
      "cat": "labs",
      "tag": "🔥 Lab 6 · Guaranteed Law!",
      "qEn": "Eng. Heba's Guaranteed Final Law: Convert 12-bit MCP3208 Digital Signal to Voltage!",
      "qAr": "قانون م. هبة المضمون في الفاينال: تحويل القراءة الرقمية لـ MCP3208 إلى جهد!",
      "aEn": "Voltage = ((V_ref_max − V_ref_min) / (2¹² − 1)) × Value + V_ref_min   [2¹² − 1 = 4095!]. Example for ±5V & Value=1024: (10/4095)×1024 − 5 = −2.50 V.",
      "aAr": "الجهد = ((V_ref_max − V_ref_min) ÷ 4095) × Value + V_ref_min. انتبه لـ −1 في المقام (4095 مش 4096) ولجمع V_ref_min في الآخر!"
    },
    {
      "id": "fc-34",
      "cat": "labs",
      "tag": "Labs 1–3 · GPIO",
      "qEn": "GPIO.BOARD vs. GPIO.BCM & Pull-Up vs. Pull-Down Resistors",
      "qAr": "الفرق بين GPIO.BOARD و GPIO.BCM ومقاومات السحب PUD_UP / PUD_DOWN",
      "aEn": "BOARD = physical header pin numbers (1–40). BCM = Broadcom chip GPIO numbers (e.g., GPIO17 = Pin 11). Always call GPIO.cleanup() at exit! PUD_UP reads HIGH when released, LOW when pressed (connect button to GND).",
      "aAr": "BOARD أرقام الأرجل الفيزيائية (1–40)، و BCM أرقام المعالج (مثل GPIO17 = بن 11). مع PUD_UP يكون الدخل HIGH طبيعياً و LOW عند الضغط."
    },
    {
      "id": "fc-35",
      "cat": "labs",
      "tag": "Lab 4 · Ultrasonic & DHT",
      "qEn": "HC-SR04 Ultrasonic Distance Formula & 5V Echo Divider",
      "qAr": "قانون المسافة لحساس HC-SR04 ولماذا نستخدم مجزئ جهد على ECHO؟",
      "aEn": "Distance (cm) = (Pulse_Duration × 34300) / 2 = Pulse_Duration × 17150 (divide by 2 for round-trip!). TRIG = 10 µs pulse; ECHO outputs 5V which can fry the 3.3V RPi pin → use 1 kΩ + 2 kΩ voltage divider!",
      "aAr": "المسافة = (الزمن × 34300) ÷ 2 = الزمن × 17150 سم (القسمة على 2 للذهاب والإياب). وبن ECHO يخرج 5V فلازم مجزئ جهد لحماية الـ RPi (3.3V)."
    },
    {
      "id": "fc-36",
      "cat": "labs",
      "tag": "Lab 5 · SPI & MCP3208",
      "qEn": "Why Does RPi Need MCP3208? & Its 3-Byte SPI Command Formula",
      "qAr": "لماذا يحتاج الراسبيري باي لشريحة MCP3208؟ وما صيغة الـ 3 بايت في SPI؟",
      "aEn": "Raspberry Pi has NO built-in ADC! MCP3208 = 8-channel, 12-bit SPI ADC (MOSI=GPIO10, MISO=GPIO9, SCLK=GPIO11, CE0=GPIO8). 3-byte transfer: [6 + ((ch & 4) >> 2), (ch & 3) << 6, 0]; 12-bit value = ((r[1] & 15) << 8) + r[2].",
      "aAr": "الراسبيري باي لا يحتوي على ADC داخلي! MCP3208 هو ADC بدقة 12-بت (8 قنوات) يعمل بـ SPI على 3 بايت، ونجمع الـ 12-بت بـ ((r[1]&15)<<8)+r[2]."
    },
    {
      "id": "fc-37",
      "cat": "labs",
      "tag": "Labs 6–7 · PWM & L298N",
      "qEn": "PWM Control & L298N H-Bridge Truth Table (DC Motor)",
      "qAr": "التحكم بـ PWM وجدول الحقيقة لقنطرة L298N لمحرك DC",
      "aEn": "pwm = GPIO.PWM(pin, freq) → pwm.start(duty) → pwm.ChangeDutyCycle(dc). L298N: IN1=1,IN2=0 → Forward; IN1=0,IN2=1 → Reverse; IN1=IN2=0 → Coast/Stop; IN1=IN2=1 → Brake; ENA receives PWM for speed!",
      "aAr": "السرعة تتحكم فيها بتغيير Duty Cycle على ENA، والاتجاه عبر IN1 و IN2 (1,0 أمام · 0,1 خلف · 0,0 إيقاف حر · 1,1 فرملة)."
    },
    {
      "id": "fc-38",
      "cat": "labs",
      "tag": "Lab 8 · Servo Motor",
      "qEn": "Servo Motor 50 Hz PWM Formula (0°, 90°, 180°)",
      "qAr": "معادلة زوايا محرك السيرفو عند تردد 50 Hz (0° و 90° و 180°)",
      "aEn": "Frequency = 50 Hz (Period T = 20 ms). 1.0 ms (5%) → 0° · 1.5 ms (7.5%) → 90° · 2.0 ms (10%) → 180°. Duty Cycle ≈ 2.5 + (angle / 18) (or 5 + angle/36 depending on 0.5–2.5 ms vs 1–2 ms servo).",
      "aAr": "التردد 50 هرتز (الزمن الدوري 20ms): 1ms (5%) = 0° · 1.5ms (7.5%) = 90° · 2ms (10%) = 180°."
    },
    {
      "id": "fc-39",
      "cat": "labs",
      "tag": "Lab 9 · Stepper Motor",
      "qEn": "Stepper Motor Steps-Per-Rev & The Famous 4× Lab Slide Bug!",
      "qAr": "عدد خطوات محرك الخطوة (Stepper) وخطأ السلايد الشهير (4× Bug)!",
      "aEn": "Steps/Rev = 360° / step_angle (e.g., 1.8° → 200 full steps; Half-step doubles to 400). Slide Bug: a loop running 4 coil patterns inside `range(steps)` executes 4× steps (4 rotations instead of 1) unless you use `range(steps // 4)`!",
      "aAr": "عدد الخطوات = 360 ÷ زاوية الخطوة. وخطأ السلايد الشهير: عمل حلقة تكرار بعدد steps وبداخلها 4 خطوات للملفات يلف المحرك 4 لفات بدل لفة (الصحيح steps // 4)!"
    },
    {
      "id": "fc-40",
      "cat": "labs",
      "tag": "Labs 1–9 · Slide Bugs",
      "qEn": "Top 3 Code Bugs to Spot in Lab Exam Questions!",
      "qAr": "أشهر 3 أخطاء برمجية في سلايدات المعامل (انتبه لها في الامتحان!)",
      "aEn": "1) Using `=` instead of `==` in `if` conditions. 2) Missing `GPIO.setmode()` or `GPIO.cleanup()` / wrong BCM vs BOARD pin. 3) Ultrasonic forgetting `÷ 2`, or MCP3208 dividing by `4096` instead of `4095` (`2¹² − 1`)!",
      "aAr": "1) كتابة `=` بدل `==` في شروط `if`. 2) الخلط بين BCM و BOARD أو نسيان `cleanup()`. 3) نسيان القسمة على 2 في الـ Ultrasonic أو القسمة على 4096 بدل 4095 في MCP3208!"
    }
  ]
};
