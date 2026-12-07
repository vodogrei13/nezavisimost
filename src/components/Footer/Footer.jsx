import { useRef } from "react";
import { PrivacyLink } from "../FormFields";
import { sitePath } from "../../utils/sitePath";
import Logo from "../Logo/Logo";
import "./Footer.css";

function Footer() {
  const developerDialog = useRef(null);
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo dark />
          <p>
            Аренда кранов и спецтехники
            <br />
            для строительных и промышленных задач.
          </p>
        </div>
        <div>
          <b>Навигация</b>
          <a href={sitePath("/")}>Главная</a>
          <a href={sitePath("/services")}>Аренда / услуги</a>
          <a href={sitePath("/about")}>О компании</a>
          <a href={sitePath("/contacts")}>Контакты</a>
        </div>
        <div>
          <b>Каталог техники</b>
          <a href={sitePath("/services?category=cranes")}>Автокраны</a>
          <a href={sitePath("/services?category=platforms")}>Автовышки</a>
          <a href={sitePath("/services")}>Вся техника</a>
        </div>
        <div>
          <b>Контакты</b>
          <a href="tel:+79997993883">+7 999 799 38 83</a>
          <a href="https://web.max.ru/119096413">MAX</a>
          <a href="mailto:gusev@nzst.ru">gusev@nzst.ru</a>
          <span>
            г. Санкт-Петербург, Московский пр-кт, д. 2/6, лит. А, оф. 116
          </span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 ООО «Независимость». Все права защищены.</span>
        <PrivacyLink />
        <button
          type="button"
          className="footer-developer"
          aria-haspopup="dialog"
          onClick={() => developerDialog.current?.showModal()}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" />
          </svg>
          <span>
            Developed by <strong>Vodogrei</strong>
          </span>
        </button>
      </div>
      <dialog
        ref={developerDialog}
        className="developer-dialog"
        aria-labelledby="developer-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            const r = e.currentTarget.getBoundingClientRect();
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            )
              e.currentTarget.close();
          }
        }}
      >
        <button
          type="button"
          className="developer-close"
          aria-label="Закрыть"
          onClick={() => developerDialog.current?.close()}
        >
          ×
        </button>
        <div className="developer-heading">
          <span className="developer-mark" aria-hidden="true">
            &lt;/&gt;
          </span>
          <div>
            <small>О разработчике</small>
            <h2 id="developer-title">Vodogrei</h2>
            <small>Web Development &amp; Digital Solutions</small>
          </div>
        </div>
        <p>
          Разработка современных сайтов и веб-приложений, проектирование
          интерфейсов, адаптивный дизайн и автоматизация бизнес-процессов.
        </p>
        <h3>Направления деятельности</h3>
        <ul>
          {[
            "Разработка сайтов и веб-приложений",
            "UI/UX и адаптивный дизайн",
            "Интернет-реклама и продвижение",
            "Создание чат-ботов",
            "Разработка и сопровождение сайтов на 1С-Битрикс",
            "Автоматизация бизнес-процессов",
          ].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </dialog>
    </footer>
  );
}

export default Footer;
