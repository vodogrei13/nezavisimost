import { useRef } from "react";
import RequestForm from "../RequestForm/RequestForm";
import kranImage from "../../assets/kran-icon.png";
import manImage from "../../assets/man-icon.png";
import docImage from "../../assets/document-icon.png";
import "./Hero.css";

function Hero() {
  const modal = useRef(null);
  return (
    <section className="hero-section hero-mobile-420">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>
            Аренда кранов
            <br />и спецтехники
          </h1>
          <p className="lead">
            Подберём технику под вашу задачу.
            <br />
            Доставим на объект точно в срок
          </p>
          <button
            type="button"
            className="btn btn-primary mobile-quick"
            onClick={() => modal.current.showModal()}
          >
            Быстрый расчёт стоимости
          </button>
          <div className="benefits-row">
            <div>
              <span>
                <img src={kranImage} alt="техника" />
              </span>
              <b>Техника под задачи любой сложности</b>
              <small>Подберём оптимальный кран для вашего проекта</small>
            </div>
            <div>
              <span>
                <img src={manImage} alt="./assets/man-icon.png" />
              </span>
              <b>Опытные операторы</b>
              <small>Точная и безопасная работа на площадке</small>
            </div>
            <div>
              <span>
                <img src={docImage} alt="./assets/document-icon.png" />
              </span>
              <b>Без скрытых условий</b>
              <small>Понятная стоимость и работа по договору</small>
            </div>
          </div>
        </div>
        <div id="request">
          <RequestForm />
        </div>
        <dialog
          ref={modal}
          className="region-request-dialog"
          aria-label="Быстрый расчёт стоимости"
          onClick={(e) => {
            if (e.target === modal.current) modal.current.close();
          }}
        >
          <div className="region-request-content">
            <button
              type="button"
              className="region-request-close"
              aria-label="Закрыть"
              onClick={() => modal.current.close()}
            >
              ×
            </button>
            <RequestForm />
          </div>
        </dialog>
      </div>
      <div className="hero-machine" aria-hidden="true"></div>
    </section>
  );
}

export default Hero;
