import { useMailForm } from "../useMailForm";
import { EmailField, MailStatus, NameField, PhoneField, Consent, CommentField, useContactFields } from "../FormFields";
import { useId, useState } from "react";
import "./RequestForm.css";
import "./HeroForm.css";

function RequestForm({ compact = false, hero = !compact, source = "" }) {
  const dateId = useId();
  const detailsId = useId();
  const [expanded, setExpanded] = useState(false);
  const {status,submit}=useMailForm(hero ? (source === "regions" ? "region_estimate" : "hero_estimate") : compact ? "contact" : "estimate");
  const {name,setName,phone,setPhone}=useContactFields();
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
      {!hero && <EmailField />}
      {hero && <button type="button" className="request-expand" aria-expanded={expanded} aria-controls={detailsId} onClick={() => setExpanded(v => !v)}>{expanded ? "Свернуть параметры заказа" : "Уточнить параметры заказа"}<span aria-hidden="true" className={expanded ? "is-open" : ""}>⌄</span></button>}
      {hero && <input type="hidden" name="expanded" value={expanded ? "1" : "0"} />}
      {compact ? (
        <CommentField multiline placeholder="Комментарий" rows="3" />
      ) : (
        <fieldset id={detailsId} className="request-details" hidden={hero && !expanded} disabled={hero && !expanded}>
          <input required name="capacity" maxLength={30} type="text" placeholder="Необходимая грузоподъёмность (т)" aria-label="Необходимая грузоподъёмность" />
          <input required name="boom" maxLength={30} type="text" placeholder="Необходимая стрела (м)" aria-label="Необходимая длина стрелы" />
          <input required name="location" maxLength={250} type="text" placeholder="Место работ" aria-label="Место работ" />
          <label className="request-date-label" htmlFor={dateId}>Дата работ</label>
          <input required id={dateId} name="workDate" type="date" aria-label="Дата работ" />
        </fieldset>
      )}
      <button className="btn btn-primary" type="submit" disabled={status.pending || status.success}>
        Отправить заявку
      </button>
      <Consent includeEmail={!hero} />
      <MailStatus status={status}/>
    </form>
  );
}

export default RequestForm;
