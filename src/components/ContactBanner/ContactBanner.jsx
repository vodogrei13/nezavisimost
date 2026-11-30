import "./ContactBanner.css";
import {useMailForm} from "../useMailForm";
import {EmailField,MailStatus,NameField,PhoneField,Consent,useContactFields} from "../FormFields";
import contactImage from "../../assets/contact-image.webp";

function ContactBanner() {
 const {status,submit}=useMailForm("banner");
 const {name,setName,phone,setPhone}=useContactFields();
  return (
    <section className="dark-request" id="request-banner">
      <div className="container">
        <div className="request-banner">
          <div>
            <h2>Не нашли нужную технику?</h2>
            <p>
              Оставьте заявку — мы подберём оптимальное решение под ваш проект и
              бюджет
            </p>
            <form className="inline-form" onSubmit={submit}>
              <NameField placeholder="Ваше имя" value={name} onChange={setName}/>
              <PhoneField value={phone} onChange={setPhone}/>
              <EmailField/>
              <input required name="comment" maxLength={2000} placeholder="Комментарий" />
              <button type="submit" disabled={status.pending || status.success} className="btn btn-primary">Отправить заявку</button><Consent/><MailStatus status={status}/>
            </form>
          </div>
          <div className="banner-machine"><img src={contactImage} alt="" loading="lazy" decoding="async" /></div>
        </div>
      </div>
    </section>
  );
}

export default ContactBanner;
