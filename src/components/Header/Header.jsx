import { sitePath } from "../../utils/sitePath";
import { useState } from "react";
import Logo from "../Logo/Logo";
import RequestForm from "../RequestForm/RequestForm";
import "./Header.css";
function Header({ active = "home" }) {
  const [modal, setModal] = useState(false);
  const [menu,setMenu]=useState(false);
  const request = () => {
    if (
      window.location.pathname === sitePath("/") ||
      window.location.pathname === sitePath("/").replace(/\/$/, "")
    ) {
      const target = document.getElementById("request");
      const form = target?.querySelector(".request-form");
      if (!form || !target.getClientRects().length) {
        setModal(true);
        return;
      }
      const rect = form.getBoundingClientRect();
      const headerBottom = Math.max(0, document.querySelector(".site-header")?.getBoundingClientRect().bottom || 0);
      const viewport = window.innerHeight;
      const visible = Math.max(0, Math.min(rect.bottom, viewport) - Math.max(rect.top, headerBottom));
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (visible >= Math.min(rect.height, Math.max(0, viewport - headerBottom)) * 0.85 && visible > 0) {
        form.classList.remove("request-attention");
        void form.offsetWidth;
        form.classList.add("request-attention");
      } else {
        target.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "center" });
      }
    } else setModal(true);
  };
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav id="main-menu" className={`main-nav ${menu ? "menu-open" : ""}`}>
            <a
              className={active === "home" ? "active" : ""}
              href={sitePath("/")}
            >
              Главная
            </a>
            <a
              className={active === "services" ? "active" : ""}
              href={sitePath("/services")}
            >
              Аренда спецтехники
            </a>
            <a
              className={active === "gallery" ? "active" : ""}
              href={sitePath("/gallery")}
            >
              Галерея
            </a>
            <a className={active === "about" ? "active" : ""} href={sitePath("/about")} aria-current={active === "about" ? "page" : undefined}>
              О компании
            </a>
            <a
              className={active === "contacts" ? "active" : ""}
              href={sitePath("/contacts")}
            >
              Контакты
            </a>
          <a className="mobile-menu-phone" href="tel:+79997993883">+7 999 799 38 83</a>
          </nav>
          <button className="btn btn-primary header-btn" onClick={request}>
            Оставить заявку
          </button>
          <div className="header-contacts"><a className="header-phone-link" href="tel:+79997993883" aria-label="Позвонить"><img src={`${import.meta.env.BASE_URL}icons/phone.png`} alt="" onError={e=>e.currentTarget.hidden=true}/><span>+7 999 799 38 83</span></a><a className="header-max-link" href="https://web.max.ru/119096413" aria-label="Написать в MAX"><img src={`${import.meta.env.BASE_URL}icons/max.svg`} alt="" onError={e=>e.currentTarget.hidden=true}/><span>MAX</span></a></div><button type="button" className="mobile-menu-toggle" aria-label={menu?"Закрыть меню":"Открыть меню"} aria-expanded={menu} aria-controls="main-menu" onClick={()=>setMenu(!menu)}><i/><i/><i/></button>

        </div>
      </header>
      {modal && (
        <div
          className="request-modal-backdrop"
          onMouseDown={() => setModal(false)}
        >
          <div
            className="request-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Оставить заявку"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              className="request-modal-close"
              onClick={() => setModal(false)}
              aria-label="Закрыть"
            >
              ×
            </button>
            <RequestForm hero />
          </div>
        </div>
      )}
    </>
  );
}
export default Header;
