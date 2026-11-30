import { useEffect, useState } from "react";
import "./MachineRequestModal.css";
import {useMailForm} from "./useMailForm";
import {EmailField,MailStatus,NameField,PhoneField,Consent} from "./FormFields";

export default function MachineRequestModal({ machine, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const {status,submit}=useMailForm("machine",machine?.name || "");
  useEffect(() => {
    if (!machine) return;
    const onKey = (e) => {
      if (e.key === "Escape" && !document.querySelector(".privacy-dialog[open]")) onClose();
    };
    document.addEventListener("keydown", onKey);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = old;
    };
  }, [machine, onClose]);
  if (!machine) return null;
  return (
    <div
      className="machine-modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        className="machine-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="machine-modal-title"
      >
        <button
          className="machine-modal-close"
          type="button"
          aria-label="Закрыть"
          onClick={onClose}
        >
          ×
        </button>
        <div className="machine-modal-eyebrow">Заявка на аренду</div>
        <h2 id="machine-modal-title">{machine.name}</h2>
          <form onSubmit={submit}>
            <p>Оставьте контакты для заявки по выбранной технике.</p>
            <label>
              Ваше имя
              <NameField
                autoFocus
                required
                autoComplete="name"
                value={name}
                onChange={setName}
                placeholder="Как к вам обращаться"
              />
            </label>
            <label>
              Телефон
              <PhoneField
                required
                autoComplete="tel"
                value={phone}
                onChange={setPhone}
                placeholder="+7 (___) ___-__-__"
              />
            </label>
            <label>Электронная почта<EmailField /></label>
            <Consent />
            <button className="machine-modal-submit" type="submit" disabled={status.pending || status.success}>
              Отправить заявку
            </button>
            <MailStatus status={status}/>
          </form>
      </section>
    </div>
  );
}
