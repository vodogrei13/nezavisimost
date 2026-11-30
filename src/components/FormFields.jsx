import { useState, useRef } from "react";
export const cleanName = (s) => s.replace(/[^\p{L}]/gu, "").slice(0, 60);
export function formatPhone(s) {
  let d = s.replace(/\D/g, "");
  if (s.startsWith("+7") || (d.length === 11 && (d[0] === "7" || d[0] === "8")))
    d = d.slice(1);
  d = d.slice(0, 10);
  return (
    "+7" +
    (d.length ? " (" + d.slice(0, 3) : "") +
    (d.length >= 3 ? ")" : "") +
    (d.length > 3 ? " " + d.slice(3, 6) : "") +
    (d.length > 6 ? "-" + d.slice(6, 8) : "") +
    (d.length > 8 ? "-" + d.slice(8) : "")
  );
}
export function NameField({ value, onChange, ...props }) {
  return (
    <input
      {...props}
      name="name"
      maxLength={60}
      required
      autoComplete="given-name"
      aria-label="Ваше имя"
      pattern={String.raw`[\p{L}]+`}
      value={value}
      onChange={(e) => onChange(cleanName(e.target.value))}
    />
  );
}
export function PhoneField({ value, onChange, ...props }) {
  return (
    <input
      {...props}
      name="phone"
      maxLength={18}
      required
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      aria-label="Телефон"
      pattern={String.raw`\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}`}
      placeholder="+7 (___) ___-__-__"
      value={value}
      onChange={(e) =>
        onChange(e.target.value ? formatPhone(e.target.value) : "")
      }
      onFocus={() => {
        if (!value) onChange("+7");
      }}
    />
  );
}
export function PrivacyLink() {
  const ref = useRef(null);
  return (
    <>
      <button
        type="button"
        className="privacy-link"
        onClick={() => ref.current.showModal()}
      >
        Политика конфиденциальности
      </button>
      <dialog
        ref={ref}
        className="privacy-dialog"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div className="privacy-content">
          <button
            type="button"
            className="privacy-close"
            aria-label="Закрыть"
            onClick={() => ref.current.close()}
          >
            ×
          </button>
          <h2>Политика обработки персональных данных</h2>
          <p>
            Оператор: ООО «Независимость», ИНН 7838056332, ОГРН 1167847281161.
            Адрес: 190031, Санкт-Петербург, Московский пр-кт, д. 2/6, лит. А,
            помещ. 2-Н, оф. 116.
          </p>
          <h3>1. Общие положения</h3>
          <p>
            Политика описывает обработку персональных данных посетителей сайта в
            соответствии с Федеральным законом № 152-ФЗ «О персональных данных».
          </p>
          <h3>2. Данные и цели</h3>
          <p>
            Имя, телефон, электронная почта и сведения о заявке используются для
            ответа на обращение, расчёта стоимости, согласования аренды и
            исполнения договора. Не следует указывать в комментариях лишние
            персональные данные.
          </p>
          <h3>3. Основания и порядок обработки</h3>
          <p>
            Обработка осуществляется на основании согласия субъекта, договора
            или иных оснований, предусмотренных законом. Данные могут
            собираться, храниться, уточняться, использоваться и удаляться в
            пределах указанных целей. Передача третьим лицам допускается при
            наличии законного основания.
          </p>
          <h3>4. Хранение и защита</h3>
          <p>
            Данные хранятся не дольше, чем необходимо для целей обработки, если
            иной срок не установлен законом. Оператор обязан принимать
            необходимые организационные и технические меры защиты данных.
          </p>
          <h3>5. Права посетителя</h3>
          <p>
            Вы вправе запросить сведения об обработке, уточнение, блокирование
            или удаление данных, отозвать согласие и обжаловать действия
            оператора. Обращения:{" "}
            <a href="mailto:gusev@nzst.ru">gusev@nzst.ru</a>.
          </p>
          <h3>6. Технические данные</h3>
          <p>
            При посещении сайта хостинг и браузер могут обрабатывать технические
            сведения, необходимые для работы сайта. Политика подлежит
            актуализации при изменении способов обработки.
          </p>
        </div>
      </dialog>
    </>
  );
}
export function Consent() {
  return (
    <div className="privacy-consent">
      <label>
        <input type="checkbox" required name="consent" /> Даю согласие ООО
        «Независимость» на обработку персональных данных.
      </label>
      <PrivacyLink />
    </div>
  );
}
export function useContactFields() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  return { name, setName, phone, setPhone };
}

export function CommentField({ multiline = false, ...props }) {
  const [value, setValue] = useState("");
  const Field = multiline ? "textarea" : "input";
  return (
    <div className="limited-comment" style={{ minWidth: 0, width: "100%" }}>
      <Field
        {...props}
        name="comment"
        required
        maxLength={2000}
        value={value}
        onChange={(e) => setValue(e.target.value.slice(0, 2000))}
        style={{ width: "100%", boxSizing: "border-box" }}
      />
      <small
        style={{
          display: "block",
          textAlign: "right",
          fontSize: 11,
          marginTop: 3,
          opacity: 0.8,
        }}
      >
        {value.length} / 2000
      </small>
    </div>
  );
}

export function EmailField() {
  return (
    <input
      name="email"
      type="email"
      required
      maxLength={254}
      autoComplete="email"
      placeholder="Электронная почта"
      aria-label="Электронная почта"
    />
  );
}
export function MailStatus({ status }) {
  return status.message ? (
    <div
      role="status"
      aria-live="polite"
      style={{
        gridColumn: "1 / -1",
        padding: 12,
        borderRadius: 8,
        background: status.success ? "#e8f3ec" : "#f3f6f8",
        color: "#101f29",
        fontSize: 14,
      }}
    >
      {status.message}
    </div>
  ) : null;
}
