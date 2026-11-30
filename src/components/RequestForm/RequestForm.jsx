import { useMailForm } from "../useMailForm";
import {
  EmailField,
  MailStatus,
  NameField,
  PhoneField,
  Consent,
  CommentField,
  useContactFields,
} from "../FormFields";
import { useId } from "react";
import "./RequestForm.css";

function RequestForm({ compact = false }) {
  const dateId = useId();
  const { status, submit } = useMailForm(compact ? "contact" : "estimate");
  const { name, setName, phone, setPhone } = useContactFields();
  return (
    <form
      className={`request-form ${compact ? "compact" : ""}`}
      onSubmit={submit}
    >
      <h3>{compact ? "Оставить заявку" : "Быстрый расчёт стоимости"}</h3>
      <p>
        {compact
          ? "Заполните форму, и мы свяжемся с вами в ближайшее время"
          : "Оставьте заявку — перезвоним и подберём технику"}
      </p>
      <NameField placeholder="Ваше имя" value={name} onChange={setName} />
      <PhoneField value={phone} onChange={setPhone} />
      <EmailField />
      {compact ? (
        <CommentField multiline placeholder="Комментарий" rows="3" />
      ) : (
        <>
          <input
            required
            name="capacity"
            maxLength={30}
            type="text"
            placeholder="Необходимая грузоподъёмность (т)"
            aria-label="Необходимая грузоподъёмность"
          />
          <input
            required
            name="boom"
            maxLength={30}
            type="text"
            placeholder="Необходимая стрела (м)"
            aria-label="Необходимая длина стрелы"
          />
          <input
            required
            name="location"
            maxLength={250}
            type="text"
            placeholder="Место работ"
            aria-label="Место работ"
          />
          <label className="request-date-label" htmlFor={dateId}>
            Дата работ
          </label>
          <input
            required
            id={dateId}
            name="workDate"
            type="date"
            aria-label="Дата работ"
          />
        </>
      )}
      <button
        className="btn btn-primary"
        type="submit"
        disabled={status.pending || status.success}
      >
        Отправить заявку
      </button>
      <Consent />
      <MailStatus status={status} />
    </form>
  );
}

export default RequestForm;
