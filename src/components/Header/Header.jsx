import { sitePath } from "../../utils/sitePath";
import { useState } from "react";
import Logo from "../Logo/Logo";
import RequestForm from "../RequestForm/RequestForm";
import "./Header.css";
function Header({ active = "home" }) {
  const [modal, setModal] = useState(false);
  const request = () => {
    if (
      window.location.pathname === sitePath("/") ||
      window.location.pathname === sitePath("/").replace(/\/$/, "")
    ) {
      document
        .getElementById("request")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else setModal(true);
  };
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav className="main-nav">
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
          </nav>
          <a className="phone" href="tel:+79206537070">
            +7 (920) 653-70-70
          </a>
          <button className="btn btn-primary header-btn" onClick={request}>
            Оставить заявку
          </button>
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
            <RequestForm />
          </div>
        </div>
      )}
    </>
  );
}
export default Header;
