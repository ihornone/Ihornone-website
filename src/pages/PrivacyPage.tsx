import { Mail, Send } from 'lucide-react'
import { Reveal, STAGGER, Stagger, StaggerItem, VIEWPORT } from '../animations'
const lastUpdated = '26 вересня 2026 року'

export function PrivacyPage() {
  return (
    <>
      <section className="w-full px-4 pt-28 pb-8 sm:pt-36 sm:pb-10">
        <Reveal trigger="mount">
          <h1 className="m-0 mx-auto max-w-4xl text-center text-3xl font-black leading-[1.15] tracking-tight text-[#141416] sm:text-4xl md:text-5xl lg:text-6xl">Політика конфіденційності</h1>
        </Reveal>
      </section>
<div className="max-w-4xl mx-auto px-4 sm:px-6 pt-2 sm:pt-4 pb-16 sm:pb-24 space-y-8">
 <Stagger stagger={STAGGER.fast} viewport={VIEWPORT.eager} className="space-y-8 text-[#141416]">

 <StaggerItem>
 <div className="p-6 rounded-xl bg-[#FAF9F7] border border-[#141416]/10/30 text-sm text-[#141416] leading-relaxed font-medium">
 Ця Політика конфіденційності регулює порядок обробки та захисту персональних даних користувачів сайту <strong>ihornone.site</strong> (далі — «Сайт»). Користуючись сайтом або надсилаючи запит через форму зв'язку, ви погоджуєтесь з цими умовами.
 <p className="mt-2 text-xs text-[#141416]/70">Останнє оновлення: {lastUpdated}</p>
 </div>
 </StaggerItem>

 <StaggerItem>
 <section className="space-y-3">
 <h2 className="text-base font-black text-[#141416] ">1. Які дані збираються</h2>
 <p className="text-sm text-[#141416]/85 leading-relaxed font-medium ">
 1.1. При заповненні форми заявки або відправці запиту збираються виключно дані, які ви вказуєте самостійно:
 </p>
 <ul className="list-disc list-inside text-sm text-[#141416]/85 space-y-2 pl-2 font-medium">
 <li><strong>Ім'я</strong> — для ідентифікації та коректного особистого звернення;</li>
 <li><strong>Контакт</strong> (Telegram-нікнейм, номер телефону або email) — для надання відповіді на ваш запит;</li>
 <li><strong>Опис проєкту або запитання</strong> — для оцінки задачі та формування попереднього кошторису.</li>
 </ul>
 <p className="text-sm text-[#141416]/85 leading-relaxed font-medium ">
 1.2. Сайт не збирає платіжні реквізити банківських карток, паспортні дані чи іншу надлишкову конфіденційну інформацію.
 </p>
 </section>
 </StaggerItem>

 <StaggerItem>
 <section className="space-y-3">
 <h2 className="text-base font-black text-[#141416] ">2. Де та як зберігаються дані</h2>
 <p className="text-sm text-[#141416]/85 leading-relaxed font-medium ">
 2.1. Дані з форми заявки <strong>надсилаються безпосередньо в закритий Telegram-бот</strong>, доступ до якого має виключно автор та розробник сайту (ihornone).
 </p>
 <p className="text-sm text-[#141416]/85 leading-relaxed font-medium ">
 2.2. Дані <strong>не зберігаються у базах даних сайту</strong> і не накопичуються на веб-сервері.
 </p>
 <p className="text-sm text-[#141416]/85 leading-relaxed font-medium ">
 2.3. Подальше робоче листування ведеться в захищених чатах месенджера Telegram з дотриманням стандартів безпеки сервісу.
 </p>
 </section>
 </StaggerItem>

 <StaggerItem>
 <section className="space-y-3">
 <h2 className="text-base font-black text-[#141416] ">3. Мета використання даних</h2>
 <p className="text-sm text-[#141416]/85 leading-relaxed font-medium ">
 3.1. Отримана інформація використовується виключно для:
 </p>
 <ul className="list-disc list-inside text-sm text-[#141416]/85 space-y-2 pl-2 font-medium">
 <li>Відповіді на ваш запит та консультації щодо проєкту;</li>
 <li>Узгодження технічного завдання, кошторису та термінів реалізації;</li>
 <li>Прямої робочої комунікації під час виконання розробки.</li>
 </ul>
 <p className="text-sm text-[#141416]/85 leading-relaxed font-medium ">
 3.2. Ваші дані ніколи не використовуються для розсилки спаму, нав'язливої реклами чи маркетингових кампаній.
 </p>
 </section>
 </StaggerItem>

 <StaggerItem>
 <section className="space-y-3">
 <h2 className="text-base font-black text-[#141416] ">4. Передача даних третім особам</h2>
 <p className="text-sm text-[#141416]/85 leading-relaxed font-medium ">
 4.1. Ваші персональні дані <strong>категорично не передаються, не продаються та не розголошуються</strong> жодним третім особам, рекламним чи аналітичним платформам.
 </p>
 <p className="text-sm text-[#141416]/85 leading-relaxed font-medium ">
 4.2. Єдиним отримувачем є безпосередній розробник.
 </p>
 </section>
 </StaggerItem>

 <StaggerItem>
 <section className="space-y-3">
 <h2 className="text-base font-black text-[#141416] ">5. Видалення персональних даних</h2>
 <p className="text-sm text-[#141416]/85 leading-relaxed font-medium ">
 5.1. Ви маєте повне право у будь-який момент вимагати видалення ваших контактів та наданої інформації.
 </p>
 <p className="text-sm text-[#141416]/85 leading-relaxed font-medium ">
 5.2. Оскільки повідомлення надходять у закритий Telegram-бот, до якого має доступ лише розробник, <strong>для видалення даних необхідно звернутися напряму до розробника</strong> через Telegram (<a href="https://t.me/ihornone" target="_blank" rel="noopener noreferrer" className="text-[#9333EA] font-bold underline hover:text-[#141416]">@ihornone</a>) або на email (<a href="mailto:hello@ihornone.site" className="text-[#9333EA] font-bold underline hover:text-[#141416]">hello@ihornone.site</a>). Вся інформація буде видалена за вашим запитом.
 </p>
 </section>
 </StaggerItem>

 <StaggerItem>
 <section className="space-y-3 pt-2">
 <h2 className="text-base font-black text-[#141416] ">6. Контакти для звернень</h2>
 <div className="flex flex-wrap gap-3">
 <a
 href="https://t.me/ihornone"
 target="_blank"
 rel="noopener noreferrer"
 data-numo-event="cta_click"
 data-numo-event-location="privacy"
 data-numo-event-label="telegram"
 className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-[#141416]/10 text-[#141416] text-sm font-bold transition-[translate,box-shadow] duration-200 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none no-underline"
 >
 <Send size={15} className="text-[#9333EA]" aria-hidden="true" />
 <span>Telegram: @ihornone</span>
 </a>
 <a
 href="mailto:hello@ihornone.site"
 data-numo-event="cta_click"
 data-numo-event-location="privacy"
 data-numo-event-label="email"
 className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-[#141416]/10 text-[#141416] text-sm font-bold transition-[translate,box-shadow] duration-200 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none no-underline"
 >
 <Mail size={15} className="text-[#9333EA]" aria-hidden="true" />
 <span>Email: hello@ihornone.site</span>
 </a>
 </div>
 </section>
 </StaggerItem>

 </Stagger>
 </div>
    </>
  )
}
