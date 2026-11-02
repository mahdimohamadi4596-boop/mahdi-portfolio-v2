// ==========================================================================
// دیتای مرکزی Ideas — برای ایده جدید فقط یک آبجکت به آرایه ideas اضافه کن.
// image اختیاریه؛ اگه نباشه فقط متن نمایش داده میشه.
// content: آرایه‌ای از بلوک‌ها { heading, text } — heading اختیاریه (برای جمع‌بندی خالی بذار)
// ==========================================================================
const ideas = [
  {
    id: "python-ai-coding-mentor",
    date: "2026",
    type: "project",
    tags: ["agents", "python", "dev-tools", "education"],
    image: "assets\\images\\idea\\ai-coding-mentor-cover.jpg",
    title: {
      en: "Python AI Coding Mentor",
      fa: "منتور هوشمند کدنویسی Python"
    },
    description: {
      en: "Python AI Coding Mentor is an Agent-based smart coding assistant designed to help programmers, especially those on their Python learning path.",
      fa: "Python AI Coding Mentor یک دستیار هوشمند کدنویسی مبتنی بر Agent است که برای کمک به برنامه‌نویسان، مخصوصاً افراد در مسیر یادگیری Python، طراحی می‌شود."
    },
    content: {
      en: [
        { heading: "Overview", text: "Python AI Coding Mentor is an Agent-based smart coding assistant designed to help programmers, especially those on their Python learning path." },
        { text: "This Agent runs in a CLI environment and, by sitting alongside the user's project, can examine the project structure and its files, find problems in the code, suggest solutions, and, with the user's approval, apply the necessary changes." },
        { text: "The goal of this project is to build a lightweight, open-source, customizable smart assistant that, besides helping with software development, also helps the programmer learn better." },

        { heading: "Problem", text: "Beginner and even intermediate programmers usually face the following problems:" },
        { text: "• Finding the cause of programming errors takes a lot of time." },
        { text: "• Constantly using general-purpose AI tools requires manually sending files and re-explaining the project." },
        { text: "• Professional Coding Agent tools usually have a monthly subscription cost." },
        { text: "• Many tools only give answers, but don't explain the cause of the problem in an educational way." },

        { heading: "Solution", text: "Python AI Coding Mentor sits alongside the user's project as an Agent." },
        { text: "How it works:" },
        { text: "1. The user places the Agent inside their Python project." },
        { text: "2. The Agent runs and gets access to the project files." },
        { text: "3. The user makes their request." },
        { text: "Example:" },
        { text: "Review the main.py file and find its error." },
        { text: "The Agent:" },
        { text: "• Examines the project structure." },
        { text: "• Finds the related files." },
        { text: "• Analyzes the problem." },
        { text: "• Explains the cause of the error." },
        { text: "• Suggests a solution." },
        { text: "• With the user's approval, applies the changes." },
        { text: "• Runs tests to make sure the problem is solved." },

        { heading: "Features", text: "", level: "root" },

        { heading: "1. Auto Testing Loop", text: "After making a change, the Agent doesn't just hand over the code.", level: "sub" },
        { text: "Process:" },
        { text: "Analyze → Modify → Test → Fix" },
        { text: "It performs this to make sure the changes haven't caused new problems." },

        { heading: "2. Multi Model Support", text: "The user can use different models depending on their needs:", level: "sub" },
        { text: "• Powerful models for complex analysis" },
        { text: "• Fast models for simple tasks" },
        { text: "• Local models to reduce cost and preserve privacy" },

        { heading: "3. Specialized Focus on Python", text: "Instead of competing directly with general-purpose tools, this Agent focuses on Python:", level: "sub" },
        { text: "• Analyzing Python errors" },
        { text: "• Explaining programming concepts" },
        { text: "• Suggesting better ways to write code" },
        { text: "• Helping with step-by-step learning" },

        { heading: "4. Learning Mode", text: "The Agent's goal isn't only to fix code; it's to help the programmer grow.", level: "sub" },
        { text: "Example:" },
        { text: "Instead of:" },
        { text: "\"Change line 34\"" },
        { text: "The Agent explains:" },
        { text: "\"The problem with this line is caused by using a variable before it was assigned a value. In Python, the assignment must come first.\"" },

        { heading: "Future Vision", text: "The ultimate goal is to turn this project into a smart Python assistant that acts like a Mentor alongside the programmer." },
        { text: "An open-source Agent that:" },
        { text: "• Understands the project." },
        { text: "• Pays attention to the user's coding style." },
        { text: "• Finds problems." },
        { text: "• Provides solutions." },
        { text: "• Alongside the user, helps them learn programming better." },
        { text: "Over time, this project can grow from a simple CLI tool into a complete platform for learning and developing Python." }
      ],
      fa: [
        { heading: "تعریف ایده (Overview)", text: "Python AI Coding Mentor یک دستیار هوشمند کدنویسی مبتنی بر Agent است که برای کمک به برنامه‌نویسان، مخصوصاً افراد در مسیر یادگیری Python، طراحی می‌شود." },
        { text: "این Agent در محیط CLI اجرا می‌شود و با قرار گرفتن در کنار پروژه کاربر، می‌تواند ساختار پروژه و فایل‌های آن را بررسی کند، مشکلات کد را پیدا کند، راه‌حل پیشنهاد دهد و در صورت تأیید کاربر تغییرات لازم را اعمال کند." },
        { text: "هدف این پروژه ساخت یک دستیار هوشمند سبک، متن‌باز و قابل شخصی‌سازی است که علاوه بر کمک در توسعه نرم‌افزار، باعث یادگیری بهتر برنامه‌نویس نیز شود." },

        { heading: "مشکل (Problem)", text: "برنامه‌نویسان تازه‌کار و حتی متوسط معمولاً با مشکلات زیر روبه‌رو هستند:" },
        { text: "• پیدا کردن دلیل خطاهای برنامه‌نویسی زمان زیادی می‌گیرد." },
        { text: "• استفاده مداوم از ابزارهای هوش مصنوعی عمومی نیازمند ارسال دستی فایل‌ها و توضیح دوباره پروژه است." },
        { text: "• ابزارهای حرفه‌ای Coding Agent معمولاً هزینه اشتراک ماهانه دارند." },
        { text: "• بسیاری از ابزارها فقط جواب می‌دهند، اما دلیل مشکل را به شکل آموزشی توضیح نمی‌دهند." },

        { heading: "راه‌حل (Solution)", text: "Python AI Coding Mentor به عنوان یک Agent همراه پروژه کاربر قرار می‌گیرد." },
        { text: "روند کار:" },
        { text: "1. کاربر Agent را داخل پروژه Python خود قرار می‌دهد." },
        { text: "2. Agent اجرا می‌شود و به فایل‌های پروژه دسترسی پیدا می‌کند." },
        { text: "3. کاربر درخواست خود را مطرح می‌کند." },
        { text: "مثال:" },
        { text: "فایل main.py را بررسی کن، خطای آن را پیدا کن." },
        { text: "Agent:" },
        { text: "• ساختار پروژه را بررسی می‌کند." },
        { text: "• فایل‌های مرتبط را پیدا می‌کند." },
        { text: "• مشکل را تحلیل می‌کند." },
        { text: "• دلیل خطا را توضیح می‌دهد." },
        { text: "• راه‌حل پیشنهاد می‌دهد." },
        { text: "• در صورت تأیید کاربر، تغییرات را اعمال می‌کند." },
        { text: "• تست اجرا می‌کند تا مطمئن شود مشکل حل شده است." },

        { heading: "قابلیت‌های اصلی (Features)", text: "", level: "root" },

        { heading: "1. تست و اصلاح خودکار (Auto Testing Loop)", text: "Agent بعد از ایجاد تغییر فقط کد را تحویل نمی‌دهد.", level: "sub" },
        { text: "فرآیند:" },
        { text: "Analyze → Modify → Test → Fix" },
        { text: "را انجام می‌دهد تا مطمئن شود تغییرات باعث ایجاد مشکل جدید نشده‌اند." },

        { heading: "2. پشتیبانی از مدل‌های مختلف هوش مصنوعی (Multi Model Support)", text: "کاربر می‌تواند با توجه به نیاز خود از مدل‌های مختلف استفاده کند:", level: "sub" },
        { text: "• مدل‌های قدرتمند برای تحلیل‌های پیچیده" },
        { text: "• مدل‌های سریع برای کارهای ساده" },
        { text: "• مدل‌های محلی برای کاهش هزینه و حفظ حریم خصوصی" },

        { heading: "3. تمرکز تخصصی روی Python", text: "به جای رقابت مستقیم با ابزارهای عمومی، این Agent روی Python تمرکز می‌کند:", level: "sub" },
        { text: "• تحلیل خطاهای Python" },
        { text: "• توضیح مفاهیم برنامه‌نویسی" },
        { text: "• پیشنهاد روش بهتر نوشتن کد" },
        { text: "• کمک در یادگیری مرحله‌به‌مرحله" },

        { heading: "4. حالت آموزشی (Learning Mode)", text: "هدف Agent فقط اصلاح کد نیست؛ بلکه کمک به رشد برنامه‌نویس است.", level: "sub" },
        { text: "مثال:" },
        { text: "به جای:" },
        { text: "\"خط 34 را تغییر بده\"" },
        { text: "Agent توضیح می‌دهد:" },
        { text: "\"مشکل این خط به دلیل استفاده از متغیری است که قبل از مقداردهی استفاده شده. در Python باید ابتدا مقداردهی انجام شود.\"" },

        { heading: "هدف آینده (Future Vision)", text: "هدف نهایی تبدیل این پروژه به یک دستیار هوشمند Python است که مانند یک Mentor همراه برنامه‌نویس عمل کند." },
        { text: "یک Agent متن‌باز که:" },
        { text: "• پروژه را درک می‌کند." },
        { text: "• به سبک کدنویسی کاربر توجه می‌کند." },
        { text: "• مشکلات را پیدا می‌کند." },
        { text: "• راه‌حل ارائه می‌دهد." },
        { text: "• در کنار کاربر باعث یادگیری بهتر برنامه‌نویسی می‌شود." },
        { text: "این پروژه می‌تواند به مرور از یک ابزار CLI ساده به یک پلتفرم کامل برای یادگیری و توسعه Python تبدیل شود." }
      ]
    }
  },



  {
    id: "file-management-agent",
    date: "2026",
    type: "project",
    tags: ["agents", "automation", "python"],
    image: "assets\\images\\idea\\file-agent-cover.jpg",
    title: {
      en: "AI File Management Agent",
      fa: "ایجنت هوشمند مدیریت فایل"
    },
    description: {
      en: "An AI-powered file management agent that runs in the terminal, understands natural language requests, searches file contents, analyzes documents, and performs file operations with user-controlled permissions.",
      fa: "یک ایجنت هوش مصنوعی برای مدیریت فایل‌های شخصی که در محیط ترمینال اجرا می‌شود، درخواست‌های زبان طبیعی را درک می‌کند، محتوای فایل‌ها را جست‌وجو و تحلیل می‌کند و عملیات مدیریتی را با کنترل دسترسی توسط کاربر انجام می‌دهد."
    },
    content: {
      en: [
        { heading: "Overview", text: "AI File Management Agent is an intelligent file management system designed to simplify working with personal files on a computer." },
        { text: "The Agent runs in a terminal environment and can access the files and folders that the user has authorized. It can read, summarize, and analyze supported files, find specific documents, examine their contents, and answer questions based on the information they contain." },
        { text: "It can also perform file management operations such as creating, copying, and moving files. Instead of manually searching through folders and opening numerous documents, users can describe what they need in natural language and let the Agent identify relevant files, extract information, or perform the requested operation." },
        { text: "The main focus of this project is intelligent file management, content-based search, natural language interaction, increased productivity, and the protection of user data." },

        { heading: "Problem", text: "People who work extensively with computers, such as programmers and researchers, often create large numbers of files and folders. As their collections grow, finding a specific file becomes increasingly difficult and time-consuming." },
        { text: "For example, a user may have hundreds of PDF files whose names do not clearly indicate their contents. Finding a document about a particular subject may require manually opening and reviewing numerous files." },
        { text: "Similarly, identifying all files with a specific extension in a folder and moving them to another location can take considerable time when performed manually." },
        { text: "Searching for files by their contents, reviewing documents, analyzing information, locating related files, and performing repetitive operations such as copying and moving files can become tedious, inefficient, and frustrating." },
        { text: "The main problem is the lack of a simple and intelligent way to search, inspect, and manage files according to the user's actual needs without repeatedly performing manual searches and routine operations." },

        { heading: "Solution", text: "The NEXRA team plans to develop a dedicated AI Agent for intelligent file management. The Agent will be able to read, analyze, and summarize authorized files and perform management operations such as creating, copying, and moving files." },
        { text: "With this Agent, users will no longer need to inspect numerous documents manually to find a file containing specific information or spend excessive time organizing folders and drives." },
        { text: "Users simply install and run the Agent, grant the required permissions, and describe their requests in natural language. The Agent then interprets the request, examines the authorized files, and attempts to achieve the desired result as quickly and accurately as possible." },
        { text: "The goal is to transform file management from a manual and time-consuming process into a simple, fast, and intelligent experience while keeping the user in control of access permissions and operations." },

        { heading: "Features", text: "", level: "root" },

        { heading: "1. Intelligent Task Execution", text: "Unlike conventional automation systems that rely on predefined commands, the Agent is designed to understand natural language requests and determine the steps required to complete a task.", level: "sub" },
        { text: "The user describes the desired outcome, and the Agent analyzes the request, selects appropriate tools, and executes the necessary steps within its authorized permissions." },
        { text: "Example:" },
        { text: "\"Find the document containing my AI project notes and show me its full path.\"" },
        { text: "The Agent identifies relevant files, examines their contents, and returns the most relevant results." },

        { heading: "2. Intelligent File Copying and Moving", text: "The Agent can identify files based on the user's instructions and help perform repetitive file operations without requiring the user to select every file manually.", level: "sub" },
        { text: "For example, the user can request that all TXT files in a specific folder be moved to another folder." },
        { text: "Before performing operations that require confirmation, the Agent asks for the user's approval and reports the result after execution." },

        { heading: "3. Reading, Summarization, and File Creation", text: "The Agent can examine supported file formats, summarize their contents, analyze relevant information, count files, and save results in a new file.", level: "sub" },
        { text: "This allows users to review information from multiple documents without opening each file individually." },
        { text: "For example, the Agent can summarize several research documents and save the collected summaries into a single file." },

        { heading: "4. Intelligent and Content-Based Search", text: "The Agent can search for files using their names, paths, file types, and contents. This makes it possible to find documents even when their filenames do not clearly describe their information.", level: "sub" },
        { text: "Example:" },
        { text: "\"Find book.txt, examine its contents, and show me its full path if it is actually about a lesson.\"" },
        { text: "The Agent locates the file, examines its contents, checks whether it matches the requested subject, and reports the result." },
        { text: "Users can also ask questions about their documents and receive answers based on the information found in authorized files." },

        { heading: "5. Security and Access Control", text: "The Agent operates only within the scope of the permissions granted by the user. Access to files and folders is controlled, and sensitive operations can require explicit confirmation before execution.", level: "sub" },
        { text: "The system is designed to verify operation results and report failures rather than assuming that every task has succeeded." },
        { text: "For remote access, only authorized Telegram accounts should be allowed to issue commands. Sensitive operations, such as deleting files, should require separate confirmation." },
        { text: "Security and user control are fundamental design requirements, not optional additions." },

        { heading: "6. Simple Terminal-Based Execution", text: "The Agent is designed to run in a command-line interface (CLI), providing a lightweight way to interact with the system without requiring a heavy graphical interface.", level: "sub" },
        { text: "After the project has been installed and configured, the user can launch the Agent with a command and interact with it through a conversational terminal environment." },

        { heading: "7. Remote Access Through Telegram", text: "A future extension of the project may connect the File Agent to a Telegram bot, allowing users to send text commands remotely and receive results from their personal computer.", level: "sub" },
        { text: "For example, users could ask the Agent to find PDF documents about artificial intelligence, summarize a specific document, or report the number of files in a folder." },
        { text: "The Agent would process the request on the user's computer and send back relevant information, file paths, or an operation report through Telegram." },
        { text: "The computer must be powered on, and the Agent must be running for remote requests to work. Access should be restricted to authorized Telegram accounts, and sensitive operations should require separate confirmation." },

        { heading: "Future Vision", text: "The ultimate goal is to develop an intelligent, reliable, and extensible file management system that reduces the time spent on routine computer tasks." },
        { text: "Users should be able to perform everyday operations by expressing their intentions in natural language, including searching, reviewing, analyzing, organizing, copying, and moving files." },
        { text: "The long-term vision is to make file management a simple, intelligent, and controllable process, allowing users to focus their time and attention on more important work instead of repetitive tasks." },
        { text: "Over time, the project could evolve from a lightweight terminal-based Agent into a more comprehensive file management system with advanced content search, document analysis, and secure remote access." }
      ],

      fa: [
        { heading: "تعریف ایده (Overview)", text: "ایجنت هوشمند مدیریت فایل، سیستمی مبتنی بر هوش مصنوعی است که با هدف ساده‌سازی مدیریت فایل‌های شخصی در کامپیوتر توسعه داده می‌شود." },
        { text: "این ایجنت در محیط ترمینال اجرا می‌شود و به فایل‌ها و پوشه‌هایی که کاربر مجوز دسترسی به آن‌ها را داده است، دسترسی دارد. ایجنت می‌تواند فایل‌های پشتیبانی‌شده را بخواند، خلاصه‌سازی و تحلیل کند، اسناد مشخصی را پیدا کند، محتوای آن‌ها را بررسی کند و بر اساس اطلاعات موجود در آن‌ها به سؤالات کاربر پاسخ دهد." },
        { text: "همچنین می‌تواند عملیات مدیریتی مانند ایجاد، کپی‌کردن و جابه‌جایی فایل‌ها را انجام دهد. به‌جای جست‌وجوی دستی میان پوشه‌ها و بازکردن تعداد زیادی سند، کاربر می‌تواند نیاز خود را به زبان طبیعی بیان کند تا ایجنت فایل‌های مرتبط را شناسایی کند، اطلاعات موردنیاز را استخراج کند یا عملیات درخواستی را انجام دهد." },
        { text: "تمرکز اصلی این پروژه بر مدیریت هوشمند فایل‌ها، جست‌وجوی مبتنی بر محتوا، تعامل به زبان طبیعی، افزایش بهره‌وری و محافظت از اطلاعات کاربر است." },

        { heading: "مشکل (Problem)", text: "افرادی که به‌طور گسترده با کامپیوتر کار می‌کنند، مانند برنامه‌نویسان و پژوهشگران، معمولاً تعداد زیادی فایل و پوشه ایجاد می‌کنند. با افزایش حجم اطلاعات، پیدا کردن فایل موردنظر به‌تدریج دشوارتر و زمان‌برتر می‌شود." },
        { text: "برای مثال، ممکن است کاربر صدها فایل PDF داشته باشد که نام آن‌ها به‌تنهایی اطلاعات کافی درباره محتوایشان ارائه نمی‌دهد. پیدا کردن سندی درباره یک موضوع مشخص می‌تواند مستلزم بازکردن و بررسی دستی تعداد زیادی فایل باشد." },
        { text: "همچنین، شناسایی تمام فایل‌های دارای یک پسوند مشخص در یک پوشه و انتقال آن‌ها به مکانی دیگر، در صورت انجام دستی، می‌تواند زمان زیادی نیاز داشته باشد." },
        { text: "جست‌وجوی فایل‌ها بر اساس محتوا، بررسی اسناد، تحلیل اطلاعات، پیدا کردن فایل‌های مرتبط و انجام عملیات تکراری مانند کپی‌کردن و جابه‌جایی فایل‌ها می‌تواند فرایندی خسته‌کننده، ناکارآمد و زمان‌بر باشد." },
        { text: "مشکل اصلی، نبود روشی ساده و هوشمند برای جست‌وجو، بررسی و مدیریت فایل‌ها بر اساس نیاز واقعی کاربر، بدون نیاز به جست‌وجوهای دستی مکرر و انجام عملیات تکراری است." },

        { heading: "راه‌حل (Solution)", text: "تیم NEXRA قصد دارد یک ایجنت هوش مصنوعی اختصاصی برای مدیریت هوشمند فایل‌ها توسعه دهد. این ایجنت می‌تواند فایل‌های مجاز کاربر را بخواند، تحلیل و خلاصه‌سازی کند و عملیات مدیریتی مانند ایجاد، کپی‌کردن و جابه‌جایی فایل‌ها را انجام دهد." },
        { text: "با استفاده از این ایجنت، کاربران دیگر نیازی ندارند برای پیدا کردن فایلی با محتوای مشخص، اسناد متعدد را به‌صورت دستی بررسی کنند یا برای مرتب‌سازی پوشه‌ها و درایوها زمان زیادی صرف کنند." },
        { text: "کافی است کاربر ایجنت را نصب و اجرا کند، دسترسی‌های موردنیاز را به آن بدهد و درخواست خود را به زبان طبیعی بیان کند. ایجنت درخواست را تحلیل می‌کند، فایل‌های مجاز را بررسی می‌کند و تلاش می‌کند در کوتاه‌ترین زمان ممکن و با دقت مناسب به نتیجه موردنظر برسد." },
        { text: "هدف این راه‌حل، تبدیل مدیریت فایل‌ها از فرایندی دستی و زمان‌بر به تجربه‌ای ساده، سریع و هوشمند است؛ درحالی‌که کنترل دسترسی‌ها و عملیات انجام‌شده در اختیار کاربر باقی می‌ماند." },

        { heading: "قابلیت‌های اصلی (Features)", text: "", level: "root" },

        { heading: "1. هوشمندی در انجام وظایف", text: "تفاوت این ایجنت با سیستم‌های اتوماسیون معمولی، توانایی درک درخواست‌های زبان طبیعی و تشخیص مراحل لازم برای انجام یک وظیفه است.", level: "sub" },
        { text: "کاربر نتیجه موردنظر خود را توضیح می‌دهد و ایجنت با تحلیل درخواست، انتخاب ابزار مناسب و اجرای مراحل موردنیاز، برای رسیدن به هدف اقدام می‌کند؛ البته فقط در محدوده دسترسی‌های مجاز." },
        { text: "مثال:" },
        { text: "«سندی را که حاوی یادداشت‌های پروژه هوش مصنوعی من است پیدا کن و مسیر کامل آن را نشان بده.»" },
        { text: "ایجنت فایل‌های مرتبط را شناسایی می‌کند، محتوای آن‌ها را بررسی می‌کند و نتایج مرتبط را در اختیار کاربر قرار می‌دهد." },

        { heading: "2. کپی و جابه‌جایی هوشمند فایل‌ها", text: "ایجنت می‌تواند فایل‌ها را بر اساس درخواست کاربر شناسایی کند و عملیات تکراری را بدون نیاز به انتخاب دستی تک‌تک فایل‌ها انجام دهد.", level: "sub" },
        { text: "برای مثال، کاربر می‌تواند درخواست کند تمام فایل‌های TXT موجود در یک پوشه به پوشه دیگری منتقل شوند." },
        { text: "پیش از انجام عملیات‌هایی که نیازمند تأیید هستند، ایجنت از کاربر اجازه می‌گیرد و پس از اجرا، نتیجه عملیات را گزارش می‌دهد." },

        { heading: "3. خواندن، خلاصه‌سازی و ساخت فایل", text: "ایجنت می‌تواند فایل‌های پشتیبانی‌شده را بررسی کند، محتوای آن‌ها را خلاصه‌سازی کند، اطلاعات مرتبط را تحلیل کند، تعداد فایل‌ها را مشخص کند و نتایج را در قالب یک فایل جدید ذخیره کند.", level: "sub" },
        { text: "این قابلیت به کاربر امکان می‌دهد بدون بازکردن جداگانه هر فایل، اطلاعات موجود در چندین سند را بررسی کند." },
        { text: "برای مثال، ایجنت می‌تواند چند سند پژوهشی را خلاصه کند و خلاصه‌های استخراج‌شده را در یک فایل واحد ذخیره کند." },

        { heading: "4. جست‌وجوی هوشمند و مبتنی بر محتوا", text: "ایجنت می‌تواند فایل‌ها را بر اساس نام، مسیر، نوع فایل و محتوای آن‌ها جست‌وجو کند. به این ترتیب، حتی زمانی که نام فایل اطلاعات کافی درباره محتوای آن ارائه نمی‌دهد، امکان پیدا کردن سند موردنظر وجود دارد.", level: "sub" },
        { text: "مثال:" },
        { text: "«فایل book.txt را پیدا کن، محتوایش را بررسی کن و اگر واقعاً درباره یک درس است، مسیر کامل آن را به من نشان بده.»" },
        { text: "ایجنت فایل را پیدا می‌کند، محتوای آن را بررسی می‌کند، ارتباط آن با موضوع موردنظر را می‌سنجد و نتیجه را گزارش می‌دهد." },
        { text: "کاربر همچنین می‌تواند درباره محتوای اسناد خود سؤال بپرسد و پاسخ را بر اساس اطلاعات موجود در فایل‌های مجاز دریافت کند." },

        { heading: "5. امنیت و کنترل دسترسی", text: "ایجنت فقط در محدوده مجوزهایی که کاربر تعیین کرده است فعالیت می‌کند. دسترسی به فایل‌ها و پوشه‌ها کنترل می‌شود و عملیات حساس می‌توانند پیش از اجرا به تأیید صریح کاربر نیاز داشته باشند.", level: "sub" },
        { text: "سیستم به‌گونه‌ای طراحی می‌شود که نتیجه عملیات را بررسی کند و در صورت بروز خطا، آن را گزارش دهد؛ نه اینکه بدون بررسی فرض کند تمام وظایف با موفقیت انجام شده‌اند." },
        { text: "در قابلیت دسترسی از راه دور، فقط حساب‌های تلگرام تأییدشده باید اجازه ارسال دستور داشته باشند. عملیات حساس، مانند حذف فایل، باید به تأیید جداگانه نیاز داشته باشند." },
        { text: "امنیت و حفظ کنترل کاربر، از اصول اصلی طراحی این پروژه هستند و نباید به قابلیت‌هایی اختیاری تبدیل شوند." },

        { heading: "6. اجرای ساده از طریق ترمینال", text: "این ایجنت برای اجرا در محیط خط فرمان (CLI) طراحی می‌شود تا بدون نیاز به یک رابط گرافیکی سنگین، روشی سبک برای تعامل با سیستم فراهم کند.", level: "sub" },
        { text: "پس از نصب و پیکربندی پروژه، کاربر می‌تواند ایجنت را با اجرای یک دستور راه‌اندازی کند و از طریق محیط تعاملی ترمینال با آن ارتباط برقرار کند." },

        { heading: "7. دسترسی از راه دور از طریق تلگرام", text: "در توسعه‌های آینده، امکان اتصال File Agent به یک ربات تلگرام وجود دارد تا کاربران بتوانند از راه دور به کامپیوتر شخصی خود دستور بدهند و نتیجه را دریافت کنند.", level: "sub" },
        { text: "برای مثال، کاربر می‌تواند از ایجنت بخواهد اسناد PDF مرتبط با هوش مصنوعی را پیدا کند، یک سند مشخص را خلاصه کند یا تعداد فایل‌های یک پوشه را گزارش دهد." },
        { text: "ایجنت درخواست را روی کامپیوتر کاربر پردازش می‌کند و اطلاعات مرتبط، مسیر فایل‌ها یا گزارش عملیات را از طریق تلگرام ارسال می‌کند." },
        { text: "برای اجرای درخواست‌های از راه دور، کامپیوتر باید روشن باشد و ایجنت در حال اجرا باشد. دسترسی باید به حساب‌های تلگرام مجاز محدود شود و عملیات حساس به تأیید جداگانه نیاز داشته باشند." },

        { heading: "هدف آینده (Future Vision)", text: "هدف نهایی، توسعه سیستمی هوشمند، قابل‌اعتماد و توسعه‌پذیر برای مدیریت فایل‌هاست که زمان موردنیاز برای انجام کارهای تکراری کامپیوتری را کاهش دهد." },
        { text: "کاربران باید بتوانند با بیان درخواست خود به زبان طبیعی، عملیات روزمره‌ای مانند جست‌وجو، بررسی، تحلیل، مرتب‌سازی، کپی‌کردن و جابه‌جایی فایل‌ها را انجام دهند." },
        { text: "چشم‌انداز بلندمدت این پروژه، تبدیل مدیریت فایل‌ها به فرایندی ساده، هوشمند و قابل‌کنترل است تا کاربران بتوانند به‌جای انجام کارهای تکراری، زمان و تمرکز خود را صرف فعالیت‌های مهم‌تر کنند." },
        { text: "این پروژه می‌تواند به‌مرور از یک ایجنت سبک مبتنی بر ترمینال به سیستمی جامع‌تر برای مدیریت فایل‌ها، جست‌وجوی پیشرفته در محتوا، تحلیل اسناد و دسترسی امن از راه دور تبدیل شود." }
      ]
    }
  },





{
    id: "rag-in-ai-products",
    date: "2026",
    type: "article",
    tags: ["rag", "llm"],
    image: "assets\\images\\idea\\RAG-cover.jpg",
    title: {
      en: "The Impact of RAG in AI Products",
      fa: "تأثیر سیستم‌های RAG در محصولات AI"
    },
    description: {
      en: "How can RAG connect language models to private and up-to-date information, making AI products more useful and reliable?",
      fa: "چطور RAG می‌تواند مدل‌های زبانی را به اطلاعات اختصاصی و به‌روز متصل کند و محصولات هوش مصنوعی را کاربردی‌تر و قابل‌اعتمادتر سازد؟"
    },
    content: {
      en: [
        {
          heading: "Introduction",
          text: "Large Language Models (LLMs) can understand and generate human-like text, but their knowledge has limitations. They may not have access to a business's private documents, internal data, or the latest information. Retrieval-Augmented Generation (RAG) addresses this limitation by retrieving relevant information from external sources and providing it to the model when generating a response."
        },
        {
          heading: "What problem does RAG solve?",
          text: "Instead of trying to store all information inside the model, RAG keeps documents and data in external knowledge sources. When a user asks a question, the system searches for relevant information, retrieves the most useful parts, and sends them to the LLM as additional context. This allows the model to generate answers based on information that may not have been included in its original training data."
        },
        {
          heading: "How does RAG work?",
          text: "A typical RAG pipeline has three main stages: Retrieval, Augmentation, and Generation. First, the system searches its knowledge base for information related to the user's question. Then, the retrieved content is added to the prompt as context. Finally, the language model uses both the question and the retrieved information to generate an answer. Techniques such as embeddings and vector databases can help find information based on meaning rather than just exact keywords."
        },
        {
          heading: "Use in AI products",
          text: "RAG can be used in many AI products, including enterprise assistants, customer support systems, document analysis tools, and intelligent knowledge bases. For example, an AI assistant inside a company can answer employee questions using internal documents and policies instead of relying only on its general knowledge. This makes it possible to build AI products around specific users, businesses, and information sources."
        },
        {
          heading: "Benefits and limitations",
          text: "RAG provides several benefits: access to private and up-to-date information, reduced need for model retraining, and more context-aware responses. However, it also has limitations. If the retrieval system finds irrelevant or incomplete information, the model may still produce incorrect answers. Therefore, the quality of the data, retrieval process, and system architecture all play important roles in the final result."
        },
        {
          heading: "My take",
          text: "In my view, the value of RAG isn't just giving a model more information. Its real value is creating a controlled connection between language models and external knowledge. This makes RAG more than a technical feature; it becomes an important part of designing practical AI products."
        }
      ],
      fa: [
        {
          heading: "مقدمه",
          text: "مدل‌های زبانی بزرگ (LLMs) توانایی درک و تولید متن شبیه به انسان را دارند، اما دانش آن‌ها محدودیت‌هایی دارد. این مدل‌ها ممکن است به اسناد خصوصی، داده‌های داخلی یک کسب‌وکار یا جدیدترین اطلاعات دسترسی نداشته باشند. تولید تقویت‌شده با بازیابی (RAG) برای رفع این محدودیت از طریق بازیابی اطلاعات مرتبط از منابع خارجی و ارائه آن‌ها به مدل هنگام تولید پاسخ استفاده می‌شود."
        },
        {
          heading: "RAG چه مشکلی را حل می‌کند؟",
          text: "به جای اینکه تمام اطلاعات را داخل خود مدل ذخیره کنیم، RAG اسناد و داده‌ها را در منابع دانش خارجی نگهداری می‌کند. هنگامی که کاربر سؤالی مطرح می‌کند، سیستم اطلاعات مرتبط را جست‌وجو کرده، بخش‌های مفیدتر را بازیابی می‌کند و به‌عنوان زمینه (Context) در اختیار مدل زبانی قرار می‌دهد. به این ترتیب، مدل می‌تواند براساس اطلاعاتی پاسخ دهد که ممکن است در داده‌های آموزشی اولیه آن وجود نداشته باشند."
        },
        {
          heading: "RAG چگونه کار می‌کند؟",
          text: "یک فرایند معمول RAG از سه مرحله اصلی تشکیل می‌شود: بازیابی (Retrieval)، تقویت (Augmentation) و تولید (Generation). ابتدا سیستم در پایگاه دانش خود به دنبال اطلاعات مرتبط با سؤال کاربر می‌گردد. سپس محتوای بازیابی‌شده به‌عنوان زمینه به ورودی مدل اضافه می‌شود. در نهایت، مدل زبانی با استفاده از سؤال و اطلاعات بازیابی‌شده، پاسخ را تولید می‌کند. تکنیک‌هایی مانند Embedding و پایگاه‌های داده برداری (Vector Database) به سیستم کمک می‌کنند تا اطلاعات را براساس معنا، نه فقط کلمات دقیق، پیدا کند."
        },
        {
          heading: "کاربرد در محصولات AI",
          text: "RAG در محصولات هوش مصنوعی مختلفی مانند دستیارهای سازمانی، سیستم‌های پشتیبانی مشتری، ابزارهای تحلیل اسناد و پایگاه‌های دانش هوشمند کاربرد دارد. برای مثال، یک دستیار هوشمند درون یک شرکت می‌تواند با استفاده از اسناد و قوانین داخلی به سؤالات کارکنان پاسخ دهد، به جای اینکه فقط به دانش عمومی خود متکی باشد. این قابلیت امکان ساخت محصولات هوش مصنوعی متناسب با کاربران، کسب‌وکارها و منابع اطلاعاتی مشخص را فراهم می‌کند."
        },
        {
          heading: "مزایا و محدودیت‌ها",
          text: "RAG مزایای مختلفی دارد؛ از جمله دسترسی به اطلاعات اختصاصی و به‌روز، کاهش نیاز به آموزش مجدد مدل و تولید پاسخ‌های آگاه‌تر نسبت به زمینه سؤال. با این حال، محدودیت‌هایی نیز دارد. اگر سیستم بازیابی اطلاعات نامرتبط یا ناقصی پیدا کند، مدل همچنان ممکن است پاسخ نادرستی تولید کند. بنابراین کیفیت داده‌ها، فرایند بازیابی و معماری سیستم، همگی در نتیجه نهایی نقش مهمی دارند."
        },
        {
          heading: "دیدگاه من",
          text: "به نظر من ارزش واقعی RAG فقط در اضافه کردن اطلاعات بیشتر به یک مدل نیست؛ بلکه در ایجاد یک ارتباط کنترل‌شده میان مدل‌های زبانی و منابع دانش خارجی است. همین ویژگی باعث می‌شود RAG چیزی فراتر از یک قابلیت فنی باشد و به یکی از بخش‌های مهم طراحی محصولات کاربردی هوش مصنوعی تبدیل شود."
        }
      ]
    }
  },





  {
    id: "ai-agent-beyond-chatbot",
    date: "2026",
    type: "article",
    tags: ["agents", "llm", "automation"],
    image: "assets\\images\\idea\\ai-agent-cover.jpg",
    title: {
      en: "AI Agents: Beyond a Chatbot",
      fa: "AI Agent؛ فراتر از یک Chatbot"
    },
    description: {
      en: "How do AI agents move beyond generating text to making decisions, using tools, and performing real-world tasks?",
      fa: "چگونه AI Agentها از تولید متن فراتر می‌روند و با تصمیم‌گیری، استفاده از ابزارها و اجرای عملیات، وظایف واقعی را انجام می‌دهند؟"
    },
    content: {
      en: [
        {
          heading: "Introduction",
          text: "A traditional chatbot receives a user's message and generates a response based on its language model. An AI Agent goes a step further. It can analyze a request, make decisions, use external tools, and perform actions to achieve a specific goal. In simple terms, a chatbot mainly communicates, while an agent can also take action."
        },
        {
          heading: "From answering to doing",
          text: "The main difference becomes clear when we look at practical tasks. A chatbot can explain how to organize files, but an AI Agent with the right tools can actually scan folders, find documents, and organize them. It can break a task into smaller steps, choose the appropriate tools, and evaluate the results. This turns a language model from a simple conversational interface into part of a system that can perform useful operations."
        },
        {
          heading: "How does an AI Agent work?",
          text: "A typical AI Agent follows a continuous cycle. First, it receives and analyzes the user's request. Then, it decides what action is needed and selects an appropriate tool. The tool executes the operation and returns its result to the agent. Finally, the agent evaluates the result and decides whether the task is complete or another action is required. This cycle can repeat until the goal is achieved or the agent needs more information from the user."
        },
        {
          heading: "Why Tool Calling matters",
          text: "Tool Calling allows a language model to interact with external functions and services through predefined interfaces. Instead of giving the model unrestricted access to the entire system, developers define specific tools with clear inputs, outputs, and permissions. This makes the agent's capabilities more controlled, predictable, and easier to test. For sensitive operations, explicit user confirmation should also be required."
        },
        {
          heading: "Where are AI Agents used?",
          text: "AI Agents can be used in many areas, such as software development, customer support, research, workflow automation, and file management. For example, a coding agent can inspect source code, identify errors, modify files, and run tests. A file management agent can search documents, summarize their content, and perform approved file operations. Their usefulness depends on how well their tools, permissions, and decision-making processes are designed."
        },
        {
          heading: "My take",
          text: "For me, the real difference between an AI Agent and a chatbot isn't simply the ability to use tools. It's the ability to connect reasoning, decision-making, and action within a controlled system. A useful agent should not only perform tasks, but also understand its limitations, handle failures, and know when to ask the user for clarification or permission."
        }
      ],
      fa: [
        {
          heading: "مقدمه",
          text: "یک چت‌بات سنتی پیام کاربر را دریافت می‌کند و براساس مدل زبانی خود پاسخی تولید می‌کند. اما یک AI Agent یک قدم فراتر می‌رود. این سیستم می‌تواند درخواست را تحلیل کند، تصمیم بگیرد، از ابزارهای خارجی استفاده کند و برای رسیدن به یک هدف مشخص اقداماتی انجام دهد. به زبان ساده، یک چت‌بات عمدتاً ارتباط برقرار می‌کند، اما یک Agent علاوه بر آن می‌تواند اقدام هم انجام دهد."
        },
        {
          heading: "از پاسخ دادن تا انجام دادن",
          text: "تفاوت اصلی زمانی مشخص می‌شود که به وظایف عملی نگاه کنیم. یک چت‌بات می‌تواند روش مرتب‌سازی فایل‌ها را توضیح دهد، اما یک AI Agent با ابزارهای مناسب می‌تواند واقعاً پوشه‌ها را بررسی کند، اسناد را پیدا کند و آن‌ها را مرتب‌سازی کند. همچنین می‌تواند یک وظیفه را به مراحل کوچک‌تر تقسیم کند، ابزارهای مناسب را انتخاب کند و نتایج را ارزیابی کند. به این ترتیب، مدل زبانی از یک رابط گفت‌وگوی ساده به بخشی از سیستمی تبدیل می‌شود که قادر به انجام عملیات کاربردی است."
        },
        {
          heading: "یک AI Agent چگونه کار می‌کند؟",
          text: "یک AI Agent معمولاً از یک چرخه پیوسته پیروی می‌کند. ابتدا درخواست کاربر را دریافت و تحلیل می‌کند. سپس تصمیم می‌گیرد چه اقدامی لازم است و ابزار مناسب را انتخاب می‌کند. ابزار عملیات موردنظر را اجرا کرده و نتیجه را به Agent برمی‌گرداند. در نهایت، Agent نتیجه را ارزیابی می‌کند و تصمیم می‌گیرد که آیا وظیفه کامل شده یا به اقدام دیگری نیاز دارد. این چرخه می‌تواند تا رسیدن به هدف یا زمانی که Agent به اطلاعات بیشتری از کاربر نیاز دارد، تکرار شود."
        },
        {
          heading: "چرا Tool Calling مهم است؟",
          text: "قابلیت Tool Calling به مدل زبانی اجازه می‌دهد از طریق رابط‌های از پیش تعریف‌شده با توابع و سرویس‌های خارجی تعامل کند. به جای اینکه دسترسی نامحدود به کل سیستم در اختیار مدل قرار بگیرد، توسعه‌دهندگان ابزارهایی با ورودی، خروجی و مجوزهای مشخص تعریف می‌کنند. این روش باعث می‌شود قابلیت‌های Agent کنترل‌پذیرتر، قابل‌پیش‌بینی‌تر و آزمایش آن‌ها آسان‌تر باشد. همچنین برای عملیات حساس باید تأیید صریح کاربر دریافت شود."
        },
        {
          heading: "AI Agentها کجا استفاده می‌شوند؟",
          text: "AI Agentها در حوزه‌های مختلفی مانند توسعه نرم‌افزار، پشتیبانی مشتری، تحقیقات، خودکارسازی فرایندها و مدیریت فایل کاربرد دارند. برای مثال، یک Coding Agent می‌تواند کدهای پروژه را بررسی کند، خطاها را شناسایی کند، فایل‌ها را تغییر دهد و تست‌ها را اجرا کند. یک File Management Agent نیز می‌تواند اسناد را جست‌وجو کند، محتوای آن‌ها را خلاصه کند و عملیات مجاز روی فایل‌ها را انجام دهد. میزان کاربردپذیری این سیستم‌ها به طراحی صحیح ابزارها، مجوزها و فرایند تصمیم‌گیری آن‌ها بستگی دارد."
        },
        {
          heading: "دیدگاه من",
          text: "از نظر من، تفاوت واقعی یک AI Agent با چت‌بات صرفاً در توانایی استفاده از ابزارها نیست؛ بلکه در توانایی ترکیب استدلال، تصمیم‌گیری و اقدام در قالب یک سیستم کنترل‌شده است. یک Agent کاربردی باید علاوه بر انجام وظایف، محدودیت‌های خود را بشناسد، با خطاها برخورد کند و بداند چه زمانی برای دریافت توضیحات یا مجوز بیشتر باید از کاربر سؤال کند."
        }
      ]
    }
  },




];

// نوع‌ها و تگ‌ها: برای مقاله‌ی جدید فقط کلید (key) رو توی type و tags بذار.
// تگ جدید؟ یک خط به ideaTags اضافه کن؛ چیپ فیلتر خودش ساخته میشه.
const ideaTypes = {
  article: { en: "Article", fa: "مقاله" },
  project: { en: "Project Idea", fa: "ایده‌ی پروژه" }
};
const ideaTags = {
  agents:       { en: "AI Agents",       fa: "ایجنت هوشمند" },
  rag:          { en: "RAG",             fa: "RAG" },
  llm:          { en: "LLMs",            fa: "مدل‌های زبانی" },
  python:       { en: "Python",          fa: "Python" },
  automation:   { en: "Automation",      fa: "اتوماسیون" },
  "dev-tools":  { en: "Developer Tools", fa: "ابزار توسعه" },
  education:    { en: "Learning",        fa: "آموزش" }
};

const ideasUI = {
  en: {
    pageTitle: "Articles",
    pageSubtitle: "Articles, technical notes, and perspectives on AI and technology.",
    readMore: "Read Article",
    back: "All Articles",
    notFound: "This article wasn't found.",
    share: "Share",
    shareTelegram: "Telegram",
    shareCopy: "Copy Link",
    shareNative: "More options…",
    copied: "Link copied",
    all: "All",
    filterType: "Type",
    filterTopic: "Topic",
    allTopics: "All topics",
    clear: "Clear filters",
    empty: "No articles match these filters.",
    results: (n) => (n === 1 ? "1 result" : `${n} results`),
    minRead: (n) => `${n} min read`
  },
  fa: {
    pageTitle: "مقالات",
    pageSubtitle: "مقالات، یادداشت‌های فنی و تحلیل‌های من درباره هوش مصنوعی و تکنولوژی.",
    readMore: "خواندن مقاله",
    back: "همه مقاله‌ها",
    notFound: "این مقاله پیدا نشد.",
    share: "اشتراک‌گذاری",
    shareTelegram: "تلگرام",
    shareCopy: "کپی لینک",
    shareNative: "گزینه‌های بیشتر…",
    copied: "لینک کپی شد",
    all: "همه",
    filterType: "نوع",
    filterTopic: "موضوع",
    allTopics: "همه‌ی موضوع‌ها",
    clear: "پاک کردن فیلترها",
    empty: "مقاله‌ای با این فیلترها پیدا نشد.",
    results: (n) => `${n.toLocaleString("fa-IR")} مورد`,
    minRead: (n) => `${n.toLocaleString("fa-IR")} دقیقه مطالعه`
  }
};

const ideaTypeLabel = (key, lang) => (ideaTypes[key] ? ideaTypes[key][lang] : key);
const ideaTagLabel = (key, lang) => (ideaTags[key] ? ideaTags[key][lang] : key);

// زمان مطالعه: خودکار از روی تعداد کلمه‌های متن مقاله (بدون فیلد دستی)
function ideaWordCount(idea, lang) {
  const blocks = (idea.content && (idea.content[lang] || idea.content.en)) || [];
  return blocks.reduce((sum, b) => {
    const t = `${b.heading || ""} ${b.text || ""}`.trim();
    return sum + (t ? t.split(/\s+/).length : 0);
  }, 0);
}
function ideaReadMinutes(idea, lang) {
  const wpm = lang === "fa" ? 180 : 220;
  return Math.max(1, Math.round(ideaWordCount(idea, lang) / wpm));
}
// بخش‌های متا: { date, read } برای نمایش با آیکن
function ideaMetaParts(idea, lang) {
  return { date: idea.date || "", read: ideasUI[lang].minRead(ideaReadMinutes(idea, lang)) };
}
