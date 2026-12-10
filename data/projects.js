// ==========================================================================
// دیتای مرکزی پروژه‌ها — برای پروژه جدید فقط یک آبجکت به آرایه projects اضافه کن.
// فیلدهای اختیاری (نذاری یا خالی باشه => آن بخش نمایش داده نمیشه):
//   cover, overview, problem, solution, features, architecture, gallery, github, demo, code
// تصاویر: assets/images/projects/<id>/  (cover.jpg و 1.jpg, 2.jpg, ...)
// ==========================================================================
const projects = [
  {
    id: "lumi",
    name: "LUMI",
    description: { // Caption
      en: "A Persian AI psychological assistant designed for self-reflection, emotional support, and improving focus, motivation, and personal growth.",
      fa: "دستیار هوش مصنوعی روان‌شناختی فارسی برای خودشناسی، حمایت احساسی و بهبود تمرکز، انگیزه و رشد فردی."
    },
    cover: "assets/images/projects/lumi/lumi-cover.jpg",
    overview: {
      en: "LUMI is a Persian AI assistant designed to help users through natural conversation with self-reflection, better understanding and management of emotions, focus, motivation, and personal growth.",
      fa: "LUMI یک دستیار هوش مصنوعی فارسی است که از طریق گفت‌وگوی طبیعی، به کاربران در خودشناسی، مدیریت و درک بهتر احساسات، تمرکز، انگیزه و رشد فردی کمک می‌کند."
    },
    problem: {
      en: "Many AI assistants are primarily developed for English and general-purpose use, while access to a Persian experience focused on self-reflection and emotional support, with awareness of conversational context, is more limited.",
      fa: "بسیاری از دستیارهای هوش مصنوعی با تمرکز بر زبان انگلیسی و کاربردهای عمومی توسعه یافته‌اند؛ در حالی که دسترسی به یک تجربه فارسی، متناسب با زمینه گفتگو و متمرکز بر خودشناسی و حمایت احساسی، محدودتر است."
    },
    solution: {
      en: "LUMI combines a language model with Retrieval-Augmented Generation (RAG) and a vector database to provide relevant information to the model and generate responses that are better aligned with the conversation context and content.",
      fa: "LUMI یک مدل زبانی را با سیستم بازیابی اطلاعات (RAG) و پایگاه داده برداری ترکیب می‌کند تا اطلاعات مرتبط را در اختیار مدل قرار داده و پاسخ‌هایی متناسب‌تر با زمینه و محتوای گفتگو تولید کند."
    },
    features: {
      en: ["Natural Persian conversation", "Context retrieval with RAG and ChromaDB", "Local (Ollama) and cloud (OpenRouter) model support", "Focus on reflection, motivation, and personal development"],
      fa: ["گفتگوی طبیعی به زبان فارسی", "بازیابی زمینه با RAG و ChromaDB", "پشتیبانی از مدل‌های محلی (Ollama) و ابری (OpenRouter)", "تمرکز بر خودشناسی، انگیزه و رشد فردی"]
    },
    tech: ["Python", "FastAPI", "LLM", "RAG", "ChromaDB", "Ollama", "OpenRouter"],
    architecture: {
      en: ["User sends a message", "FastAPI backend receives the request", "Relevant context is retrieved from ChromaDB", "LLM (Ollama / OpenRouter) generates the reply"],
      fa: ["کاربر پیام می‌فرستد", "بک‌اند FastAPI درخواست را دریافت می‌کند", "اطلاعات مرتبط از ChromaDB بازیابی می‌شود", "مدل زبانی (Ollama / OpenRouter) پاسخ را تولید می‌کند"]
    },
    gallery: [
      "assets/images/projects/lumi/1.jpg",
      "assets/images/projects/lumi/2.jpg",
      "assets/images/projects/lumi/3.jpg",
      "assets/images/projects/lumi/4.jpg",
      "assets/images/projects/lumi/5.jpg",
      "assets/images/projects/lumi/6.jpg"
    ],
    github: "",
    demo: ""
  },



  {
    id: "python-ai-coding-mentor",
    name: "Python AI Coding Mentor",
    description: {
      en: "A lightweight AI coding agent designed to help Python learners understand code, execute programs, analyze errors, and improve their coding skills.",
      fa: "یک ایجنت هوش مصنوعی سبک برای کمک به یادگیری پایتون، درک کدها، اجرای برنامه‌ها، تحلیل خطاها و بهبود مهارت‌های برنامه‌نویسی."
    },
    cover: "assets/images/projects/ai-coding-mentor/python-ai-coding-mentor.png",
    overview: {
      en: "Python AI Coding Mentor is an AI-powered coding agent that assists Python learners through practical interaction with code and project files. It can inspect files, read and write code with permission, execute Python programs, run tests, analyze errors, and attempt to repair code while preserving original files for recovery.",
      fa: "Python AI Coding Mentor یک ایجنت هوش مصنوعی برای کمک به یادگیری پایتون از طریق تعامل عملی با کدها و فایل‌های پروژه است. این ایجنت می‌تواند فایل‌ها را بررسی کند، با تأیید کاربر کد بنویسد یا تغییر دهد، برنامه‌های پایتون را اجرا کند، تست‌ها را انجام دهد، خطاها را تحلیل کند و برای اصلاح کد تلاش کند؛ در حالی که امکان بازیابی فایل‌های اصلی نیز در نظر گرفته شده است."
    },
    problem: {
      en: "Python learners often struggle to understand runtime errors, debug programs, navigate project files, and apply corrections safely. General-purpose AI chatbots can suggest code, but they do not always provide a structured workflow for interacting with real files, executing programs, validating results, and recovering from unsuccessful changes.",
      fa: "یادگیرندگان پایتون اغلب در درک خطاهای زمان اجرا، دیباگ برنامه‌ها، مدیریت فایل‌های پروژه و اعمال ایمن تغییرات با مشکل مواجه می‌شوند. چت‌بات‌های عمومی می‌توانند کد پیشنهاد دهند، اما همیشه فرایندی ساختاریافته برای کار با فایل‌های واقعی، اجرای برنامه، اعتبارسنجی نتایج و بازیابی تغییرات ناموفق ارائه نمی‌کنند."
    },
    solution: {
      en: "The project combines an LLM with a controlled tool-calling workflow that allows the agent to inspect project files, read and write code, execute Python programs, run tests, and analyze execution errors. Structured tool validation, user approval for file modifications, bounded repair attempts, and file restoration help make the workflow more controlled and reliable.",
      fa: "این پروژه یک مدل زبانی را با گردش کاری مبتنی بر فراخوانی ابزارها ترکیب می‌کند تا ایجنت بتواند فایل‌های پروژه را بررسی کند، کد بخواند و بنویسد، برنامه‌های پایتون را اجرا کند، تست بگیرد و خطاهای اجرا را تحلیل کند. اعتبارسنجی ساختاریافته ابزارها، دریافت تأیید کاربر برای تغییر فایل‌ها، محدودکردن دفعات تلاش برای تعمیر و امکان بازیابی فایل‌ها به کنترل‌پذیری و قابلیت اطمینان فرایند کمک می‌کنند."
    },
    features: {
      en: [
        "AI-powered Python coding assistance",
        "Project file listing and reading",
        "Controlled file writing with user approval",
        "Python code execution and test running",
        "Execution error analysis and automated repair attempts",
        "Bounded repair loop with original-file restoration",
        "Structured JSON and schema validation for tool calls",
        "Conversation context and lightweight memory",
        "OpenAI-compatible API configuration",
        "Command-line interface with help and conversation controls"
      ],
      fa: [
        "دستیار هوش مصنوعی برای کدنویسی پایتون",
        "نمایش فهرست فایل‌ها و خواندن محتوای آن‌ها",
        "نوشتن و تغییر کنترل‌شده فایل‌ها با تأیید کاربر",
        "اجرای کد پایتون و انجام تست‌ها",
        "تحلیل خطاهای اجرا و تلاش برای تعمیر خودکار کد",
        "چرخه تعمیر محدود همراه با امکان بازیابی فایل‌های اصلی",
        "اعتبارسنجی ساختار JSON و نوع داده‌های فراخوانی ابزارها",
        "حفظ زمینه گفتگو و حافظه سبک",
        "پیکربندی APIهای سازگار با رابط OpenAI",
        "رابط خط فرمان همراه با راهنما و مدیریت گفتگو"
      ]
    },
    tech: [
      "Python",
      "LLM",
      "OpenAI-Compatible API",
      "Tool Calling",
      "JSON",
      "CLI",
      "Automated Debugging",
      "File System Operations"
    ],
    architecture: {
      en: [
        "User submits a coding request through the CLI",
        "The LLM interprets the request and determines the required actions",
        "The agent validates tool calls and applies execution policies",
        "Approved tools inspect files, modify code, run Python, or execute tests",
        "Execution results and errors are returned to the agent",
        "The agent analyzes feedback and may attempt a bounded code repair",
        "Original files can be restored if the repair process fails",
        "The agent returns the result to the user"
      ],
      fa: [
        "کاربر درخواست برنامه‌نویسی را از طریق خط فرمان ارسال می‌کند",
        "مدل زبانی درخواست را تحلیل کرده و اقدامات موردنیاز را مشخص می‌کند",
        "ایجنت فراخوانی ابزارها را اعتبارسنجی کرده و سیاست‌های اجرایی را اعمال می‌کند",
        "ابزارهای مجاز فایل‌ها را بررسی می‌کنند، کد را تغییر می‌دهند یا برنامه و تست‌ها را اجرا می‌کنند",
        "نتایج اجرا و خطاها به ایجنت بازگردانده می‌شوند",
        "ایجنت بازخورد را تحلیل کرده و در صورت نیاز برای اصلاح کد تلاش می‌کند",
        "در صورت شکست فرایند تعمیر، امکان بازیابی فایل‌های اصلی وجود دارد",
        "ایجنت نتیجه را به کاربر ارائه می‌دهد"
      ]
    },
    gallery: [],
    github: "https://github.com/mahdimohamadi4596-boop/Ai-Mentor-v.1",
    demo: "https://github.com/mahdimohamadi4596-boop/Ai-Mentor-v.1/releases/download/v1.0.0/python-ai-coding-mentor-v-1-0.zip"
  },



  {
    id: "blubank-rag-assistant",
    name: "Blubank RAG Assistant",
    description: {
      en: "A simple RAG-based assistant that answers questions about Blubank using its official PDF documents.",
      fa: "یک دستیار پاسخ‌گوی ساده‌ی RAG که به سؤالات درباره‌ی بلو بانک، با استفاده از اسناد رسمی PDF آن، پاسخ می‌دهد."
    },
    cover: "assets/images/projects/blubank-rag-assistant/blubank-rag-assistant.png",
    overview: {
      en: "Blu Assistant is a mobile-first chat assistant for Blubank. Users ask questions in a chat interface, and the system retrieves the relevant passages from three official Blubank PDF documents (terms and conditions, FAQs, and business cooperation), then generates an answer together with its source.",
      fa: "بلو دستیار یک دستیار چت موبایل‌محور برای بلو بانک است. کاربر سؤالش را در رابط چت می‌پرسد و سیستم بخش‌های مرتبط را از سه فایل PDF رسمی بلو بانک (شرایط و قوانین، سؤالات متداول و همکاری تجاری) پیدا کرده و پاسخ را همراه با منبعش تولید می‌کند."
    },
    problem: {
      en: "Customers often have to search long documents to find simple answers about terms or cooperation. A general-purpose chatbot may also invent answers that do not exist in the official documents.",
      fa: "مشتریان معمولاً برای پیدا کردن پاسخ ساده درباره‌ی شرایط یا همکاری باید در اسناد طولانی جست‌وجو کنند. چت‌بات‌های عمومی هم ممکن است پاسخ‌هایی بسازند که در اسناد رسمی وجود ندارد."
    },
    solution: {
      en: "The project uses Retrieval-Augmented Generation (RAG). The PDFs are split into small chunks, converted to embeddings with a local multilingual model (multilingual-e5-small), and stored in ChromaDB. For each question, the most relevant chunks are retrieved and sent to an LLM with strict rules: answer only from the retrieved text, and clearly say when the information is not found.",
      fa: "این پروژه از روش RAG (تولید پاسخ با کمک بازیابی) استفاده می‌کند. فایل‌های PDF به تکه‌های کوچک تقسیم، با مدل چندزبانه‌ی multilingual-e5-small به بردار تبدیل و در ChromaDB ذخیره می‌شوند. برای هر سؤال، مرتبط‌ترین تکه‌ها پیدا شده و همراه با قوانین مشخص به مدل زبانی فرستاده می‌شوند: فقط بر اساس همان متن پاسخ بده و اگر اطلاعات نبود، صریحاً اعلام کن."
    },
    features: {
      en: [
        "Answers grounded in official Blubank documents",
        "Source (file and page) shown for each answer",
        "Conversation context from recent questions",
        "Mobile-first chat interface with glassmorphism design",
        "Animated splash screen",
        "Persian (RTL) support with bold text rendering",
        "Local embedding model, no separate embedding API",
        "Easy-to-change settings for chunk size, retrieval count and model"
      ],
      fa: [
        "پاسخ بر اساس اسناد رسمی بلو بانک",
        "نمایش منبع (فایل و صفحه) برای هر پاسخ",
        "حفظ زمینه‌ی گفتگو با سؤال‌های اخیر",
        "رابط چت موبایل‌محور با طراحی شیشه‌ای",
        "صفحه‌ی ورودی انیمیشنی",
        "پشتیبانی کامل از فارسی و راست‌به‌چپ",
        "مدل embedding محلی، بدون نیاز به API جداگانه",
        "تنظیمات قابل تغییر برای اندازه‌ی تکه، تعداد نتایج و مدل"
      ]
    },
    tech: [
      "Python",
      "FastAPI",
      "RAG",
      "ChromaDB",
      "Sentence Transformers",
      "multilingual-e5-small",
      "OpenRouter",
      "PyMuPDF",
      "JavaScript",
      "CSS"
    ],
    architecture: {
      en: [
        "PDF documents are extracted to text with PyMuPDF",
        "The text is split into overlapping chunks, each with its source file and page",
        "Chunks are embedded with multilingual-e5-small and stored in ChromaDB",
        "The user's question is embedded and the closest chunks are retrieved",
        "Recent user questions and the retrieved text form the prompt for the LLM",
        "The FastAPI endpoint returns the answer together with its sources",
        "The frontend shows the answer and the sources in a chat interface"
      ],
      fa: [
        "متن اسناد PDF با PyMuPDF استخراج می‌شود",
        "متن به تکه‌های هم‌پوشان تقسیم می‌شود و هر تکه منبع و صفحه‌اش را دارد",
        "تکه‌ها با multilingual-e5-small به بردار تبدیل و در ChromaDB ذخیره می‌شوند",
        "سؤال کاربر به بردار تبدیل و نزدیک‌ترین تکه‌ها پیدا می‌شوند",
        "سؤال‌های اخیر کاربر و متن بازیابی‌شده، prompt مدل زبانی را می‌سازند",
        "endpoint با FastAPI پاسخ را همراه با منابع برمی‌گرداند",
        "فرانت پاسخ و منابع را در رابط چت نمایش می‌دهد"
      ]
    },
    gallery: [
      "assets/images/projects/blubank-rag-assistant/Bloo-1.png",
      "assets/images/projects/blubank-rag-assistant/Bloo-2.png",
      "assets/images/projects/blubank-rag-assistant/Bloo-3.png",
    ],
    github: "",
    demo: ""
  },


      {
    id: "nexora-ecommerce",
    name: "NEXORA E-Commerce",
    description: {
      en: "A full-stack demo e-commerce store for computer accessories, built with vanilla JavaScript on the frontend and FastAPI with SQLite on the backend.",
      fa: "یک فروشگاه نمایشی کامل برای لوازم جانبی کامپیوتر؛ با فرانت‌اند JavaScript خالص و بک‌اند FastAPI همراه با SQLite."
    },
    cover: "assets/images/projects/nexora-ecommerce/nexora-ecommerce-banner.webp",
    overview: {
      en: "NEXORA is a complete e-commerce demo for computer accessories, covering 100 products across 9 categories. The storefront is built with pure HTML, CSS and JavaScript (ES Modules) and is fully responsive for mobile and desktop. The FastAPI and SQLite backend provides the catalog, search and filtering, authentication, cart, orders with simulated payment, order tracking and account management. All payments are simulated and no real transactions take place.",
      fa: "NEXORA یک فروشگاه نمایشی کامل برای لوازم جانبی کامپیوتر است که ۱۰۰ محصول در ۹ دسته را پوشش می‌دهد. رابط کاربری با HTML، CSS و JavaScript (ES Modules) ساخته شده و برای موبایل و دسکتاپ ریسپانسیو است. بک‌اند با FastAPI و SQLite کاتالوگ، جستجو و فیلتر، احراز هویت، سبد خرید، سفارش با پرداخت نمایشی، پیگیری سفارش و مدیریت حساب کاربری را ارائه می‌دهد. همه پرداخت‌ها نمایشی هستند و هیچ تراکنش واقعی انجام نمی‌شود."
    },
    problem: {
      en: "Many learning and portfolio projects stop at static pages, without real data flow, authentication or a complete purchase workflow. A realistic store needs server-side filtering, cart persistence across devices, merging of guest carts after login, simulated payment outcomes and secure password storage.",
      fa: "بسیاری از پروژه‌های آموزشی و نمونه کار در حد صفحات ایستا می‌مانند و جریان واقعی داده، احراز هویت یا یک مسیر خرید کامل را ندارند. یک فروشگاه واقعی‌نما نیازمند فیلتر روی سرور، ذخیره سبد بین دستگاه‌ها، ادغام سبد مهمان بعد از ورود، شبیه‌سازی نتیجه پرداخت و ذخیره امن رمز عبور است."
    },
    solution: {
      en: "The frontend and backend are cleanly separated. Product data is seeded from JSON into a relational database and exposed through REST APIs. Filtering, sorting and pagination run on the server. Passwords are hashed with bcrypt and sessions use tokens stored in the database. Signed-in users keep their cart on the server, while guests use local storage and their cart is merged after login.",
      fa: "فرانت‌اند و بک‌اند کاملاً از هم جدا هستند. داده محصولات از JSON به یک پایگاه داده رابطه‌ای منتقل و از طریق APIهای REST ارائه می‌شود. فیلتر، مرتب‌سازی و صفحه‌بندی روی سرور انجام می‌شوند. رمز عبور با bcrypt هش می‌شود و نشست‌ها با توکن در دیتابیس نگهداری می‌شوند. کاربر وارد شده سبدش را روی سرور دارد، در حالی که مهمان از localStorage استفاده می‌کند و سبدش بعد از ورود ادغام می‌شود."
    },
    features: {
      en: [
        "Catalog of 100 products across 9 categories",
        "Server-side filtering, sorting, search and pagination",
        "Product pages with specifications, sellers, reviews and a value chart",
        "Comparison of up to three products",
        "Cart stored on the server with promo code validation",
        "Guest cart merged into the account after login",
        "Checkout with simulated payment outcomes and unique tracking codes",
        "Order tracking with live status and cancellation",
        "Account management: profile, addresses, accessibility settings and favorites",
        "Skeleton loading states and responsive design for mobile and desktop"
      ],
      fa: [
        "کاتالوگ ۱۰۰ محصول در ۹ دسته",
        "فیلتر، مرتب‌سازی، جستجو و صفحه‌بندی روی سرور",
        "صفحه جزئیات محصول با مشخصات فنی، فروشندگان، نظرات و نمودار ارزش خرید",
        "مقایسه تا سه محصول",
        "سبد خرید با ذخیره روی سرور و اعتبارسنجی کد تخفیف",
        "ادغام سبد مهمان با حساب کاربری بعد از ورود",
        "تسویه‌حساب با پرداخت نمایشی و کد پیگیری یکتا",
        "پیگیری سفارش با وضعیت زنده و امکان لغو",
        "مدیریت حساب: پروفایل، آدرس‌ها، تنظیمات دسترس‌پذیری و علاقه‌مندی‌ها",
        "نمایش اسکلتون هنگام بارگذاری و طراحی ریسپانسیو"
      ]
    },
    tech: [
      "JavaScript (ES Modules)",
      "HTML",
      "CSS",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Pydantic",
      "bcrypt",
      "REST API",
      "Responsive Design"
    ],
    architecture: {
      en: [
        "The frontend loads catalog, banner, promotion and review data from REST endpoints through a shared API client",
        "FastAPI routers handle catalog, content, authentication, cart, orders and account requests",
        "Authenticated requests send a bearer token that is validated against the sessions table",
        "Filters and sorting are translated into SQLAlchemy queries on the server",
        "Cart and orders are stored in SQLite, and totals and promo discounts are calculated on the server",
        "Order status is derived from the creation time and returned with each response",
        "The frontend renders each page from the returned data using a hash-based router"
      ],
      fa: [
        "فرانت‌اند داده کاتالوگ، بنرها، تخفیف‌ها و نظرات را از طریق یک لایه ارتباطی مشترک با REST API می‌خواند",
        "روترهای FastAPI درخواست‌های کاتالوگ، محتوا، احراز هویت، سبد، سفارش و حساب را مدیریت می‌کنند",
        "درخواست‌های احراز شده توکنی می‌فرستند که با جدول نشست‌ها اعتبارسنجی می‌شود",
        "فیلتر و مرتب‌سازی به کوئری‌های SQLAlchemy روی سرور تبدیل می‌شوند",
        "سبد و سفارش در SQLite نگهداری می‌شوند و جمع کل و تخفیف روی سرور محاسبه می‌شوند",
        "وضعیت سفارش بر اساس زمان ثبت محاسبه و همراه هر پاسخ برگردانده می‌شود",
        "فرانت‌اند هر صفحه را با داده دریافتی و روتر مبتنی بر هش نمایش می‌دهد"
      ]
    },
    gallery: [
      "assets/images/projects/nexora-ecommerce/NEXORA1.webp",
      "assets/images/projects/nexora-ecommerce/NEXORA2.webp",
      "assets/images/projects/nexora-ecommerce/NEXORA3.webp",
      "assets/images/projects/nexora-ecommerce/NEXORA4.webp",
      "assets/images/projects/nexora-ecommerce/NEXORA5.webp",
      "assets/images/projects/nexora-ecommerce/NEXORA6.webp",
      "assets/images/projects/nexora-ecommerce/NEXORA7.webp",
      "assets/images/projects/nexora-ecommerce/NEXORA8.webp",
      "assets/images/projects/nexora-ecommerce/NEXORA9.webp",
      "assets/images/projects/nexora-ecommerce/NEXORA10.webp"
    ],
    github: "https://github.com/mahdimohamadi4596-boop/NEXORA",
    demo: "https://mahdimohamadi4596-boop.github.io/NEXORA/"
  },



  {
    id: "ai-file-agent",
    name: "AI File Management Agent",
    description: {
      en: "An AI agent that can understand user requests and safely interact with files through controlled tools and permissions.",
      fa: "یک ایجنت هوش مصنوعی که درخواست کاربر را می‌فهمد و از طریق ابزارها و دسترسی‌های کنترل‌شده با فایل‌ها تعامل امن برقرار می‌کند."
    },
    cover: "assets/images/projects/ai-file-agent/cover.jpg",
    overview: {
      en: "An AI agent that understands natural-language requests and works with files through a controlled set of tools, always within defined permissions.",
      fa: "ایجنتی هوش مصنوعی که درخواست‌های زبان طبیعی را می‌فهمد و از طریق مجموعه‌ای از ابزارهای کنترل‌شده و در چارچوب دسترسی‌های تعریف‌شده با فایل‌ها کار می‌کند."
    },
    problem: {
      en: "Giving an AI direct access to files is risky: without limits, a wrong action can modify or delete important data.",
      fa: "دادن دسترسی مستقیم به فایل‌ها به هوش مصنوعی پرریسک است: بدون محدودیت، یک اقدام اشتباه می‌تواند داده مهمی را تغییر دهد یا حذف کند."
    },
    solution: {
      en: "Every action goes through explicit tools and permission checks, so the agent can only do what it is allowed to do.",
      fa: "هر اقدام از طریق ابزارهای مشخص و بررسی دسترسی انجام می‌شود، بنابراین ایجنت فقط کارهای مجاز را انجام می‌دهد."
    },
    features: {
      en: ["Natural-language file requests", "Tool calling for every action", "Permission checks before execution", "Fast inference with Groq"],
      fa: ["درخواست‌های فایل به زبان طبیعی", "Tool Calling برای هر اقدام", "بررسی دسترسی پیش از اجرا", "استنتاج سریع با Groq"]
    },
    tech: ["Python", "LLM", "Groq", "Tool Calling", "Agent Architecture"],
    architecture: {
      en: ["User describes the task", "LLM (Groq) chooses a tool", "Permission layer validates the action", "Tool runs and returns the result"],
      fa: ["کاربر کار را توضیح می‌دهد", "مدل زبانی (Groq) ابزار مناسب را انتخاب می‌کند", "لایه دسترسی اقدام را اعتبارسنجی می‌کند", "ابزار اجرا می‌شود و نتیجه برمی‌گردد"]
    },
    gallery: [], // خالی => بخش Gallery نمایش داده نمیشه
    github: "",
    demo: "",
    code: { // نمونه — با کد واقعی خودت عوض کن؛ اگه نخوای این بخش رو حذف کن
      language: "python",
      snippet: `import os

WORK_DIR = "agent_files"


def list_files():
    return os.listdir(WORK_DIR)


def read_file(name):
    path = os.path.join(WORK_DIR, name)
    with open(path, "r", encoding="utf-8") as f:
        return f.read()


def write_file(name, content):
    path = os.path.join(WORK_DIR, name)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)


def delete_file(name):
    path = os.path.join(WORK_DIR, name)
    if os.path.exists(path):
        os.remove(path)
        return "Deleted"
    return "File not found"


def agent(command):
    parts = command.split(" ", 2)
    action = parts[0]

    if action == "list":
        return list_files()

    elif action == "read":
        return read_file(parts[1])

    elif action == "write":
        write_file(parts[1], parts[2])
        return "Created"

    elif action == "delete":
        return delete_file(parts[1])

    return "Unknown command"


os.makedirs(WORK_DIR, exist_ok=True)

while True:
    command = input("Agent > ")

    if command == "exit":
        break

    try:
        print(agent(command))
    except Exception as e:
        print("Error:", e)`
    }
  },



  {
    id: "lumina",
    name: "LUMINA",
    description: { // Caption
      en: "A smart Windows CLI assistant for faster, more convenient command execution and file interaction.",
      fa: "دستیار هوشمند ویندوز CLI برای اجرای راحت و سریع تر دستورات و ارتباط با فایل ها"
    },
    cover: "assets/images/projects/lumina/cover.jpg",
    overview: {
      en: "LUMINA is a smart Windows command-line assistant designed to speed up tasks—such as creating files or generating PDFs from templates—allowing you to have a smart assistant by your side while you work on a project.",
      fa: "لومینا یک دستیار هوشمند ویندوز کامند فرمان برای اجرای سریع‌تر دستورات مانند ساخت فایل یا ساخت PDF با قالب آماده که به شما این امکان را میدهد زمانی که دارید روی یک پروژه کار میکنید یک دستیار هوشمند کنار خود داشته باشد برای کار با فایل ها ساخت PDF ارتبا با سخت افزار و ..."
    },
    problem: {
      en: "For example, when you are coding and need to create a file, copy it, and place it elsewhere, you have to switch between files to ultimately place that single file in multiple locations.",
      fa: "برای مثال زمانی که شما درحال کدنویسی هستید نیاز دارید یک فایل بسازید ان را کپی کنید و در جای دیگری بگذاری و برای این کار باید بین فایل ها جابجا شوید تا در نهایت یک فایل را در چند جا بگذارید."
    },
    solution: {
      en: "Lumina allows you to access all your files and hardware through a simple application with a terminal-like interface, and simplifies your tasks using pre-designed scripts.",
      fa: "لومینا به شما این امکان را میدهد با یک برنامه ساده که محیطی شبیه به ترمینال دارد به تمام فایل های خود دسترسی داشته باشید، به سخت افزار دسترسی داشته باشید و با اسکریپت های از قبل طراحی شده کار خود را راحت تر کنید."
    },
    features: {
      en: ["High-speed file management", "A lightweight application compatible with all types of hardware.", "Ready-made PDF and Word templates", "Reading and writing documents"],
      fa: ["سرعت بالای مدیریت فایل", "برنامه سبک و قابل استفاده در همه نوع سخت‌افزار", "قالب های اماده PDFو word", "خواندن نوشتن در اسناد"]
    },
    tech: ["Python", "CustomTkinter", "Machine Learning (ML)", "Windows API / OS", "File System", "PDF Generation", "Audio Playback"],
    architecture: {
      en: ["Receives commands such as help, cf, or cp.", "Identifies the command and routes it to the appropriate tool.", "Collects the required inputs for the operation.", "Executes the operation on Windows and displays the result."],
      fa: ["دریافت دستور از کاربر مثل help، cf یا cp.", "تشخیص دستور و هدایت آن به ابزار مربوطه.", "گرفتن ورودی‌های موردنیاز برای اجرای عملیات.", "اجرای عملیات روی ویندوز و نمایش نتیجه."]
    },
    gallery: [],
    github: "",
    demo: "https://github.com/mahdimohamadi4596-boop/LUMINA-app/releases/download/v1.0.0/LUMINA-v1.0-win64.zip",
      code: { // نمونه — با کد واقعی خودت عوض کن؛ اگه نخوای این بخش رو حذف کن
      language: "python",
      snippet: `
# Example code for creating a file
# This is only a simple example and is not part of LUMINA.

filename = input("File name: ")

with open(filename, "w") as file:
    pass

print(f"{filename} created successfully.")

**Note:** This is a standalone example to demonstrate the basic file creation process and is not part of the LUMINA source code.
`
    }  
  },
];

// متن‌های رابط صفحات Projects (دوزبانه)
const projectsUI = {
  en: {
    title: "Projects", subtitle: "A selection of AI products and agents I've built.",
    view: "View Project", back: "All Projects", notFound: "Project not found.",
    overview: "Overview", problem: "Problem", solution: "Solution", features: "Features",
    stack: "Tech Stack", how: "Architecture / How It Works", gallery: "Gallery",
    demo: "Live Demo", github: "Source Code", code: "Code Showcase",
    more: "More", less: "Less", copy: "Copy", copied: "Copied!"
  },
  fa: {
    title: "پروژه‌ها", subtitle: "مجموعه‌ای از محصولات و ایجنت‌های هوش مصنوعی که ساخته‌ام.",
    view: "مشاهده پروژه", back: "همه پروژه‌ها", notFound: "پروژه‌ای پیدا نشد.",
    overview: "درباره پروژه", problem: "مسئله", solution: "راه‌حل", features: "ویژگی‌ها",
    stack: "تکنولوژی‌ها", how: "معماری / نحوه کار", gallery: "گالری",
    demo: "دموی آنلاین", github: "کد منبع", code: "نمونه کد",
    more: "بیشتر", less: "کمتر", copy: "کپی", copied: "کپی شد!"
  }
};

// توابع کمکی مشترک بین صفحات
function pText(obj, lang) { return (obj && (obj[lang] || obj.en)) || ""; }
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}