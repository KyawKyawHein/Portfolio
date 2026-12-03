 // Current language state ('ja' default for Japanese recruiters, 'en' toggleable)
 let currentLang = 'ja';
 let currentFilter = 'all';

 // Translation Dictionary
 const i18n = {
     ja: {
         nav_sub: 'チョチョヘイン | IT Portfolio',
         nav_about: 'プロフィール',
         nav_skills: 'スキル・資格',
         nav_projects: '開発実績',
         nav_strengths: '3つの強み',
         nav_cta: '採用担当者様へ',
         hero_badge: '2028年3月卒業予定 / Web・業務システムエンジニア志望',
         hero_title: '現場の課題を解決し、<br class="hidden sm:inline" />人々の業務を支えるシステムをつくる。',
         hero_sub: '日本工学院専門学校 ITカレッジ 情報処理科の <strong>KYAW KYAW HEIN（チョチョヘイン）</strong> と申します。プログラミング・データベース・ネットワークを体系的に学びながら、お客様の真の課題を汲み取れるエンジニアを目指しています。',
         pill_jlpt: 'JLPT N2 合格 / N1 受験予定',
         pill_fe: '基本情報技術者試験 学習中',
         pill_team: '日本での2年間のチームワーク経験',
         hero_btn_projects: '開発実績を見る',
         hero_btn_contact: '採用担当者様・お問い合わせ',
         about_heading: 'プロフィール・これまでの歩み',
         profile_kana: 'チョチョヘイン（2003年5月生 / 神奈川県横浜市在住）',
         profile_p1: '母国ミャンマーの大学でコンピューターサイエンスを専攻していましたが、現地の情勢により学業の中断を余儀なくされました。「日本でもう一度本格的にIT技術を学び、社会を支えるエンジニアになりたい」という強い決意のもと来日し、日本語学校を経て現在は<strong>日本工学院専門学校 ITカレッジ 情報処理科</strong>に在籍しています。',
         profile_p2: '学校ではPythonやSQLを用いた開発演習に取り組み、エラーの原因を論理的に分析する力を磨いています。また、約2年間の飲食店アルバイトを通じて培った<strong>「忙しい現場でも周囲と声を掛け合い協力するチームワーク」</strong>を活かし、周囲と連携しながら信頼されるシステム開発に貢献いたします。',
         fact_role_label: '希望職種',
         fact_role_val: 'Web / 業務システムエンジニア',
         fact_grad_label: '卒業見込',
         fact_grad_val: '2028年3月 卒業見込',
         timeline_title: '学歴・主なマイルストーン',
         tl_1_date: '2026年4月 〜 現在（2028年3月卒業見込）',
         tl_1_title: '日本工学院専門学校 ITカレッジ 情報処理科',
         tl_1_desc: 'プログラミング（Python / Web開発）、データベース設計・SQL操作、ネットワーク基礎を体系的に学習中。基本情報技術者試験の合格に向けて計画的に取り組んでいます。',
         tl_2_date: '2024年10月 〜 2026年3月',
         tl_2_title: '関西言語学院 日本語学校 卒業',
         tl_2_desc: '日本のビジネス文化と日本語を習得し、2025年7月に日本語能力試験（JLPT）2級に合格。同時期から飲食店のアルバイトを約2年間継続し、チームワークを培いました。',
         tl_3_date: '2019年12月 〜 2020年3月',
         tl_3_title: 'ダゴン大学 コンピューターサイエンス学部',
         tl_3_desc: 'コンピューターサイエンスの基礎を学ぶも、コロナ禍および母国の内戦情勢により中退。日本でIT技術を学び直すことを決意し来日。',
         tl_4_date: '2016年6月 〜 2019年3月',
         tl_4_title: 'BEHS(4) KYIMYINDINE 高等学校 卒業',
         skills_heading: '技術スタック・保有資格',
         skills_sub: '※現在の習得状況・学習フェーズを誠実に記載しています。',
         skill_cat_1: 'プログラミング・Web開発',
         skill_cat_2: 'DB・ネットワーク・開発ツール',
         skill_cat_3: '保有資格・語学スキル',
         lvl_practice: '授業・課題で実装経験',
         lvl_learning: '自主制作・学習中',
         lvl_coursework: '専門科目で履修中',
         skill_db: 'RDBMS / テーブル設計',
         skill_net: 'ネットワーク基礎',
         cert_n2: '日本語能力試験 2級（N2）',
         status_passed: '合格 (2025.07)',
         cert_n1: '日本語能力試験 1級（N1）',
         status_scheduled: '受験予定 (2026.12)',
         cert_fe: '基本情報技術者試験（FE）',
         status_studying: '合格に向け学習中',
         lang_list: '<strong>対応言語：</strong> ビルマ語（母語）・日本語（N2/ビジネス学習中）・英語',
         proj_heading: '開発実績・学習アウトプット',
         proj_notice: '※授業演習および自主開発の構成サンプルです（各カードの「詳細・工夫した点」から設計意図をご覧いただけます）。',
         filter_all: 'すべて',
         filter_system: 'DB・業務システム',
         filter_web: 'Webアプリ',
         str_heading: 'エンジニアとしての3つの強み',
         str_1_title: '粘り強い自走力と問題解決力',
         str_1_desc: 'PythonやSQLの演習でエラーが発生した際、すぐに答えを求めるのではなく「なぜ起きたか」の仮説を立てて自ら調査・検証し、その上で先生に質問して確実に理解を深める習慣を徹底しています。',
         str_2_title: '日本の現場で培った協調性',
         str_2_desc: '日本の飲食店で約2年間アルバイトを継続し、ピーク時の忙しい時間帯でも周囲の状況を冷静に見てスタッフ同士で声を掛け合い、互いにフォローしながら円滑に業務を進めるチームワークを身に付けました。',
         str_3_title: '業務理解と顧客視点への意欲',
         str_3_desc: '単にコードを書くだけでなく、「使う人の業務がどう楽になるか」を常に意識しています。将来はお客様のニーズを正確に汲み取り、長く信頼されるWeb・業務システムを提案できるエンジニアを目指します。',
         contact_badge: 'FOR RECRUITERS / お問い合わせ',
         contact_heading: '最後までご覧いただき、<br class="hidden sm:inline" />誠にありがとうございます。',
         contact_desc: 'カジュアル面談や選考のご案内、履歴書・成績証明書などの応募書類のご請求は、下記メールアドレスまでお気軽にご連絡ください。通常24時間以内にご返信いたします。',
         email_personal: '個人連絡先（推奨）',
         email_school: '日本工学院専門学校 学内メール',
         btn_copy: 'コピー',
         btn_copied: 'コピー完了',
         quick_title: 'メール作成・各種リンク',
         quick_sub: 'メーラーを直接起動するか、GitHub等のリンクをご確認いただけます。',
         btn_mailto: 'メールソフトで連絡する',
         btn_github: 'GitHub プロフィール（準備中）',
         footer_school: '日本工学院専門学校 ITカレッジ 情報処理科（2028年3月卒業見込）',
         modal_lbl_problem: '背景・解決したい課題',
         modal_lbl_solution: '工夫した設計・実装ポイント',
         modal_lbl_learn: 'この開発から得た学び',
         modal_lbl_stack: '使用技術・ツール',
         modal_close: '閉じる',
         btn_details: '詳細・工夫した点を見る'
     },
     en: {
         nav_sub: 'Kyaw Kyaw Hein | IT Portfolio',
         nav_about: 'Profile',
         nav_skills: 'Skills & Certs',
         nav_projects: 'Projects',
         nav_strengths: 'Strengths',
         nav_cta: 'For Recruiters',
         hero_badge: 'Graduating March 2028 / Aspiring Web & Business System Engineer',
         hero_title: 'Building reliable systems that solve on-site problems and support daily operations.',
         hero_sub: 'I am <strong>Kyaw Kyaw Hein</strong>, a student in the Information Processing Department at Nihon Kogakuin College. While systematically studying programming, databases, and networking, I aim to become an engineer who truly understands client needs.',
         pill_jlpt: 'JLPT N2 Passed / N1 Candidate',
         pill_fe: 'Studying for FE Exam',
         pill_team: '2 Years of Teamwork in Japan',
         hero_btn_projects: 'View Projects',
         hero_btn_contact: 'Contact & Recruiters',
         about_heading: 'Profile & Academic Journey',
         profile_kana: 'Born May 2003 / Based in Yokohama, Kanagawa, Japan',
         profile_p1: 'I originally majored in Computer Science at Dagon University in Myanmar before domestic circumstances forced me to pause my studies. Determined to resume my IT education in Japan and contribute to society as an engineer, I completed Japanese language school and enrolled in the <strong>Information Processing Department at Nihon Kogakuin College</strong>.',
         profile_p2: 'Through hands-on coursework in Python and SQL, I have honed my ability to analyze errors logically. Combined with <strong>two years of part-time restaurant teamwork in Japan</strong>—staying calm and communicative during peak hours—I am eager to contribute to collaborative, high-trust software development teams.',
         fact_role_label: 'Target Role',
         fact_role_val: 'Web / Business System Engineer',
         fact_grad_label: 'Expected Graduation',
         fact_grad_val: 'March 2028',
         timeline_title: 'Education & Key Milestones',
         tl_1_date: 'Apr 2026 – Present (Expected Graduation: Mar 2028)',
         tl_1_title: 'Nihon Kogakuin College — IT College, Information Processing Dept.',
         tl_1_desc: 'Systematically studying programming (Python / Web development), relational database design & SQL, and networking fundamentals. Actively preparing for the Fundamental Information Technology Engineer (FE) exam.',
         tl_2_date: 'Oct 2024 – Mar 2026',
         tl_2_title: 'Kansai Language Institute — Graduated',
         tl_2_desc: 'Mastered Japanese business etiquette and language, passing JLPT N2 in July 2025. Worked part-time at a busy restaurant for ~2 years, building strong workplace communication and teamwork.',
         tl_3_date: 'Dec 2019 – Mar 2020',
         tl_3_title: 'Dagon University — Faculty of Computer Science',
         tl_3_desc: 'Studied foundational computer science before withdrawing due to COVID-19 and domestic conflict, motivating my move to Japan to rebuild my engineering career.',
         tl_4_date: 'Jun 2016 – Mar 2019',
         tl_4_title: 'BEHS(4) KYIMYINDINE High School — Graduated',
         skills_heading: 'Technical Stack & Certifications',
         skills_sub: '*Transparently categorized by current coursework and hands-on study phase.',
         skill_cat_1: 'Programming & Web Dev',
         skill_cat_2: 'Database, Network & Tools',
         skill_cat_3: 'Certifications & Languages',
         lvl_practice: 'Coursework & Labs',
         lvl_learning: 'Self-Study / Projects',
         lvl_coursework: 'Current Curriculum',
         skill_db: 'RDBMS / Schema Design',
         skill_net: 'Network Fundamentals',
         cert_n2: 'JLPT Level N2',
         status_passed: 'Passed (Jul 2025)',
         cert_n1: 'JLPT Level N1',
         status_scheduled: 'Scheduled (Dec 2026)',
         cert_fe: 'Fundamental IT Engineer (FE)',
         status_studying: 'Studying',
         lang_list: '<strong>Languages:</strong> Burmese (Native), Japanese (JLPT N2 / Business Study), English',
         proj_heading: 'Projects & Learning Outputs',
         proj_notice: '*Structured portfolio templates aligned with my Python/SQL coursework and personal practice. Click "View Case Study" on any card to inspect the design rationale.',
         filter_all: 'All',
         filter_system: 'DB & Business System',
         filter_web: 'Web App',
         str_heading: '3 Core Strengths as an Engineer',
         str_1_title: 'Self-Driven Problem Solving',
         str_1_desc: 'When encountering errors in Python or SQL labs, I form hypotheses, investigate logs independently, and ask targeted questions to deepen my root-cause understanding rather than looking for quick shortcuts.',
         str_2_title: 'Japanese Workplace Teamwork',
         str_2_desc: 'Through two years of part-time restaurant work in Japan, I learned to read busy floor situations calmly, communicate proactively with teammates, and support colleagues under peak pressure.',
         str_3_title: 'Business & Client-First Mindset',
         str_3_desc: 'I focus not just on writing code, but on how a system makes daily operations smoother for end users. My goal is to become a trusted engineer who bridges client needs with reliable technical solutions.',
         contact_badge: 'FOR RECRUITERS / CONTACT',
         contact_heading: 'Thank you for reviewing my portfolio.',
         contact_desc: 'For casual interviews, recruitment opportunities, or requests for my Rirekisho and academic transcripts, please feel free to reach out via email. I typically reply within 24 hours.',
         email_personal: 'Personal Email (Preferred)',
         email_school: 'Nihon Kogakuin College Email',
         btn_copy: 'Copy',
         btn_copied: 'Copied!',
         quick_title: 'Direct Email & Links',
         quick_sub: 'Launch your mail client directly or check external profiles.',
         btn_mailto: 'Send Email Directly',
         btn_github: 'GitHub Profile (Updating)',
         footer_school: 'Nihon Kogakuin College — Information Processing Dept. (Class of 2028)',
         modal_lbl_problem: 'Background & Problem to Solve',
         modal_lbl_solution: 'Architecture & Implementation Highlights',
         modal_lbl_learn: 'Key Engineering Takeaways',
         modal_lbl_stack: 'Tech Stack & Tools',
         modal_close: 'Close',
         btn_details: 'View Case Study'
     }
 };

 // Featured Projects Data (Customize URLs/descriptions as you push new repos to GitHub)
 const projectsData = [{
     id: 'inventory-db',
     category: 'system',
     badge: {
         ja: 'DB・業務システム（演習サンプル）',
         en: 'DB & Business System (Sample)'
     },
     title: {
         ja: '業務向け 在庫・売上管理システム',
         en: 'Inventory & Sales Management System'
     },
     summary: {
         ja: 'PythonとSQLを用い、商品マスタ・入出庫履歴・日次売上を一元管理する業務システム想定のCRUDアプリケーション。',
         en: 'A CRUD business application built with Python and SQL to centrally manage product masters, stock movements, and daily sales.'
     },
     problem: {
         ja: '手作業や表計算ソフトでの在庫管理では、データ重複や入力ミスによる在庫差異が発生しやすく、発注タイミングの判断に時間がかかる課題がありました。',
         en: 'Manual or spreadsheet-based inventory tracking often leads to data duplication, input errors, and delayed reordering decisions.'
     },
     solution: {
         ja: 'リレーショナルデータベース（RDBMS）の正規化を意識して商品・取引先・入出庫テーブルを設計し、外部キー制約とトランザクション処理によってデータ整合性を担保しました。また、在庫閾値を下回った商品を自動抽出するSQLクエリを実装しました。',
         en: 'Designed normalized relational tables (Products, Suppliers, Transactions) with foreign key constraints to ensure data integrity, and wrote SQL queries to automatically flag low-stock items.'
     },
     learn: {
         ja: '業務システムにおいては「画面の見た目」以上に、データの整合性と正確なSQL設計が現場の信頼に直結することを学びました。',
         en: 'Learned that in business systems, clean schema normalization and data integrity are foundational to operational reliability.'
     },
     tags: ['Python', 'SQL', 'RDBMS設計', 'CRUD処理']
 }, {
     id: 'shift-coord',
     category: 'webapp',
     badge: {
         ja: 'Webアプリ（自主企画サンプル）',
         en: 'Web App (Concept Sample)'
     },
     title: {
         ja: '飲食店オペレーション・申し送り共有アプリ',
         en: 'Restaurant Shift & Task Coordination App'
     },
     summary: {
         ja: '約2年間の飲食店アルバイトの経験から着想を得た、ピーク前後の仕込み状況・スタッフ間の引き継ぎ事項を可視化するWebアプリ。',
         en: 'Inspired by 2 years of restaurant teamwork in Japan—a web app to visualize prep status and shift handovers before and after peak hours.'
     },
     problem: {
         ja: '忙しい時間帯の交代時に口頭のみの引き継ぎを行うと、仕込みの残数や特記事項の伝達漏れが起き、チーム全体の作業効率が低下する場面がありました。',
         en: 'Verbal handovers during busy shift changes risk missed prep tasks and miscommunication across staff members.'
     },
     solution: {
         ja: 'スマートフォンからワンタップで「仕込み完了」「優先対応」のステータスを更新できるシンプルなUIを設計。データベースで履歴を保持し、誰が見ても現在の優先順位が即座に分かる構成にしました。',
         en: 'Designed a mobile-friendly one-tap status board backed by a relational database so every team member can immediately see current task priorities.'
     },
     learn: {
         ja: '現場のリアルな課題（ドメイン知識）をシステム要件に落とし込む楽しさと、忙しい現場でも迷わず使えるUI設計の重要性を実感しました。',
         en: 'Experienced turning real operational pain points into clear functional requirements and intuitive UI design.'
     },
     tags: ['HTML5 / CSS3', 'JavaScript', 'SQL', 'UI設計']
 }, {
     id: 'fe-quiz',
     category: 'webapp',
     badge: {
         ja: 'Webアプリ（学習アウトプット）',
         en: 'Web App (Learning Output)'
     },
     title: {
         ja: '基本情報技術者試験（FE）対策・用語演習Webアプリ',
         en: 'IT & FE Exam Study Quiz Web App'
     },
     summary: {
         ja: '自身の資格取得学習のために制作した、ネットワーク・データベース分野の重要用語をスキマ時間に反復演習できるWebアプリ。',
         en: 'A lightweight web app built to support my own FE exam preparation, enabling quick spaced-repetition drills on networking and database concepts.'
     },
     problem: {
         ja: '専門用語や計算問題を暗記するだけでなく、間違えた問題の原因を整理して効率よく復習できる環境が必要でした。',
         en: 'Needed a fast, mobile-accessible tool to track missed questions and review weak areas in networking and databases during commutes.'
     },
     solution: {
         ja: '出題カテゴリ別のフィルタリング機能と、誤答した問題のみを再出題するロジックをJavaScriptで実装。Vercel上にデプロイし、通学時間にもスマートフォンから即座に学習できるようにしました。',
         en: 'Implemented category filtering and a "retry missed questions" algorithm in JavaScript, deployed on Vercel for instant mobile access.'
     },
     learn: {
         ja: '学んだ知識をインプットで終わらせず、自分自身が使うツールとしてアウトプットすることで理解が定着することを体感しました。',
         en: 'Reinforced my understanding by turning study material into a functional, deployed web application.'
     },
     tags: ['HTML5 / CSS3', 'JavaScript', 'Vercel', '自主制作']
 }];

 // Render Project Cards
 function renderProjects() {
     const grid = document.getElementById('projectsGrid');
     const filtered = currentFilter === 'all' ?
         projectsData :
         projectsData.filter(p => p.category === currentFilter);

     grid.innerHTML = filtered.map(proj => `
        <article class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-brand-200 transition-all flex flex-col justify-between">
          <div>
            <span class="inline-block text-[11px] font-bold text-brand-700 bg-brand-50 px-2.5 py-1 rounded-md mb-3">
              ${proj.badge[currentLang]}
            </span>
            <h3 class="text-lg font-bold text-slate-900 mb-2.5 leading-snug">
              ${proj.title[currentLang]}
            </h3>
            <p class="text-sm text-slate-600 leading-relaxed mb-5">
              ${proj.summary[currentLang]}
            </p>
          </div>

          <div>
            <div class="flex flex-wrap gap-1.5 mb-5">
              ${proj.tags.map(tag => `
                <span class="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">${tag}</span>
              `).join('')}
            </div>

            <button type="button" onclick="openProjectModal('${proj.id}')"
              class="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-brand-700 hover:text-brand-700 text-slate-800 text-xs sm:text-sm font-semibold transition-colors">
              <span>${i18n[currentLang].btn_details}</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>
            </button>
          </div>
        </article>
      `).join('');
    }

    // Filter Projects by Category
    function filterProjects(category) {
      currentFilter = category;
      document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.filter === category) {
          btn.classList.add('bg-white', 'text-slate-900', 'shadow-sm');
          btn.classList.remove('text-slate-600');
        } else {
          btn.classList.remove('bg-white', 'text-slate-900', 'shadow-sm');
          btn.classList.add('text-slate-600');
        }
      });
      renderProjects();
    }

    // Open Case Study Modal
    function openProjectModal(projectId) {
      const proj = projectsData.find(p => p.id === projectId);
      if (!proj) return;

      document.getElementById('modalBadge').textContent = proj.badge[currentLang];
      document.getElementById('modalTitle').textContent = proj.title[currentLang];
      document.getElementById('modalProblem').textContent = proj.problem[currentLang];
      document.getElementById('modalSolution').textContent = proj.solution[currentLang];
      document.getElementById('modalLearn').textContent = proj.learn[currentLang];
      document.getElementById('modalTags').innerHTML = proj.tags.map(tag => `
        <span class="text-xs font-semibold px-3 py-1 rounded-lg bg-brand-50 text-brand-900 border border-brand-100">${tag}</span>
      `).join('');

      const modal = document.getElementById('projectModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    // Close Case Study Modal
    function closeProjectModal() {
      const modal = document.getElementById('projectModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    // Toggle Bilingual JP / EN
    function toggleLanguage() {
      currentLang = currentLang === 'ja' ? 'en' : 'ja';
      document.documentElement.lang = currentLang;
      document.getElementById('langLabel').textContent = currentLang === 'ja' ? 'English' : '日本語';

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[currentLang][key]) {
          el.innerHTML = i18n[currentLang][key];
        }
      });

      renderProjects();
    }

    // Toggle Mobile Navigation
    function toggleMobileMenu() {
      const menu = document.getElementById('mobileMenu');
      menu.classList.toggle('hidden');
    }

    // Copy Email to Clipboard (iFrame & Cross-Browser Safe)
    function copyText(text, btnElement) {
      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand('copy');
        const originalText = i18n[currentLang].btn_copy;
        btnElement.textContent = i18n[currentLang].btn_copied;
        btnElement.classList.add('bg-emerald-600');
        setTimeout(() => {
          btnElement.textContent = originalText;
          btnElement.classList.remove('bg-emerald-600');
        }, 2000);
      } catch (err) {
        console.error('Copy failed', err);
      }
      document.body.removeChild(tempInput);
    }

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeProjectModal();
    });

    // Initialize Projects on Load
    window.addEventListener('DOMContentLoaded', () => {
      renderProjects();
    });