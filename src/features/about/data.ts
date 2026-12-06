export const STATS = [
  { value: '100%', label: 'прозорий процес', subtext: 'код у вашому GitHub', link: { text: 'Дивитись кейси в портфоліо', href: '/portfolio/' } },
  { value: '3+', label: 'роки досвіду', subtext: 'Full-Stack розробки' },
  { value: '14–28', label: 'днів на запуск MVP', subtext: 'від ТЗ до перших клієнтів' },
  { value: '30 днів', label: 'гарантійної підтримки', subtext: 'безкоштовні фікси після релізу' },
]

export const WHY_ME = [
  { icon: 'user-check', title: 'Прямий контакт із розробником', desc: 'Спілкуєтеся безпосередньо з автором коду без акаунт-менеджерів та зіпсованого телефону. Будь-які технічні питання та правки узгоджуються за лічені хвилини.' },
  { icon: 'rocket', title: 'Швидкий запуск MVP за 14–28 днів', desc: 'Перший інтерактивний прототип ви тестуєте вже на 5–7 день. Швидкі спринти без зайвої бюрократії дозволяють перевірити ідею на ринку в обумовлені строки.' },
  { icon: 'coins', title: 'Економія до 40% кошторису', desc: 'Оплата виключно за чисту інженерію. Відсутність витрат на оренду офісів та менеджерський штат студій дає високу якість за чесну та фіксовану ціну.' },
  { icon: 'shield-check', title: '30 днів гарантії та 100% ваш Git', desc: 'Весь код належить вам з першого коміту у вашому репозиторії. Після релізу надаю місяць безкоштовної гарантійної підтримки та нагляду за сервером.' },
]

export const GUARANTEE = [
  { icon: 'bug-slash', title: 'Безкоштовне усунення багів (30 днів)', desc: 'Якщо після релізу під час живого навантаження виявиться прихована помилка або розбіжність із ТЗ — усуваю її безкоштовно та першочергово.' },
  { icon: 'server', title: 'Налаштування серверів та домену', desc: 'Повний запуск під ключ на вашому хостингу. Підключаю Cloudflare, Vercel або виділений VPS, налаштовую SSL-сертифікат та перевіряю стабільність.' },
  { icon: 'key', title: '100% права на вихідний код', desc: "Синхронізація у ваш приватний Git з 1-го дня. Після релізу ви володієте всіма файлами, базою даних та архітектурою без прив'язки до одного програміста." },
  { icon: 'zap', title: 'Швидкі консультації в Telegram', desc: 'Відповідаю на технічні питання протягом 15 хвилин у робочий час. Допомагаю розібратися з панеллю керування та оновленням налаштувань.' },
]

type Cell = { text: string; status: 'good' | 'neutral' }
export const COMPARISON: { feature: string; me: Cell; agency: Cell; freelancer: Cell }[] = [
  { feature: 'Рівень інженерії та дизайн', me: { text: 'Агентський рівень', status: 'good' }, agency: { text: 'Агентський рівень', status: 'good' }, freelancer: { text: 'Залежить від навичок', status: 'neutral' } },
  { feature: 'Вартість проєкту', me: { text: 'Пряма ціна (економія до 40%)', status: 'good' }, agency: { text: 'Висока (офіс + менеджери)', status: 'neutral' }, freelancer: { text: 'Низька або плаваюча', status: 'neutral' } },
  { feature: 'Швидкість запуску MVP', me: { text: '14–28 днів', status: 'good' }, agency: { text: '1.5–3 місяці', status: 'neutral' }, freelancer: { text: 'Непередбачувано', status: 'neutral' } },
  { feature: 'Комунікація', me: { text: 'Прямо з автором коду', status: 'good' }, agency: { text: 'Через менеджера (PM)', status: 'neutral' }, freelancer: { text: 'Прямий контакт', status: 'good' } },
  { feature: 'Робота під ключ (дизайн + код)', me: { text: 'Повний цикл від ідеї до релізу', status: 'good' }, agency: { text: 'Повний цикл від ідеї до релізу', status: 'good' }, freelancer: { text: 'Часто лише окрема частина', status: 'neutral' } },
  { feature: 'Гарантійна підтримка', me: { text: '30 днів включено', status: 'good' }, agency: { text: 'За окремим контрактом', status: 'neutral' }, freelancer: { text: 'За домовленістю', status: 'neutral' } },
  { feature: 'Контроль та вихідний код', me: { text: 'Ваш приватний Git з 1-го дня', status: 'good' }, agency: { text: 'Корпоративний репозиторій', status: 'good' }, freelancer: { text: 'За домовленістю', status: 'neutral' } },
]

export const TECH_STACK = [
  { category: 'Web & Сайти', icon: 'globe', items: ['React & Next.js', 'Astro & Vite', 'TypeScript / JavaScript', 'Tailwind CSS & SCSS', 'HTML5 / CSS3 / Responsive UI', 'SSR, SPA & Оптимізація SEO'] },
  { category: 'Мобільні застосунки', icon: 'smartphone', items: ['React Native', 'Expo Framework', 'Кросплатформність (iOS & Android)', 'Нативні модулі та пуш-сповіщення', 'Офлайн-кеш та синхронізація', 'Публікація в App Store & Google Play'] },
  { category: 'Telegram & Боти', icon: 'telegram', items: ['aiogram 3 & Python', 'Telegram Mini Apps (TMA)', 'Telegram Bot API & Webhooks', 'Багаторівневі інтерактивні сценарії', 'CRM-боти та автоворонки', 'High-load черги та асинхронність'] },
  { category: 'Backend & Бази даних', icon: 'server', items: ['Node.js (Express / Fastify)', 'Python (FastAPI / Django)', 'PostgreSQL, MySQL, SQLite', 'Redis (кешування та черги)', 'REST API, GraphQL & WebSocket', 'Docker & Linux VPS (Ubuntu / Debian)'] },
  { category: 'Платежі & Fintech', icon: 'credit-card', items: ['Monobank API (еквайринг та QR)', 'LiqPay & PrivatBank', 'WayForPay & NovaPay', 'Stripe & PayPal', 'Автофіскалізація (Checkbox / Вчасно)', 'Рекурентні платежі та підписки'] },
  { category: 'Інтеграції & Інструменти', icon: 'settings', items: ['Інтеграція з CRM (KeyCRM, SalesDrive)', 'Google Sheets & Drive API', 'OpenAI & Claude AI інтеграції', 'Нова Пошта & Укрпошта API', 'Git, GitHub & CI/CD автоматизація', 'Sentry & Моніторинг працездатності'] },
]

export const STEPS = [
  { step: '01', title: 'Аналіз завдання та бриф', desc: 'Обговорюємо бізнес-ціль у Telegram, обираємо оптимальну архітектуру та фіксуємо етапи й дедлайн до старту робіт.' },
  { step: '02', title: 'Прототип і структура', desc: 'Проєктую базу даних, логіку сценаріїв та інтерфейс. Перший робочий прототип ви тестуєте вже на 5–7 день.' },
  { step: '03', title: 'Розробка та інтеграції', desc: 'Пишу чистий код, підключаю онлайн-оплати (Monobank, LiqPay, Stripe), CRM, аналітику та AI-моделі.' },
  { step: '04', title: 'Тестування, реліз і гарантія', desc: 'Перевіряю всі сценарії під навантаженням, налаштовую сервер і домен. Запускаємо продукт і надаю 30 днів гарантії.' },
]
