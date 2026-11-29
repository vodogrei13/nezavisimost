import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import RequestForm from '../../components/RequestForm/RequestForm'
import { sitePath } from '../../utils/sitePath'
import './Contacts.css'

const address = '190031, г. Санкт-Петербург, вн.тер.г. муниципальный округ Сенной округ, Московский пр-кт, д. 2/6, лит. А, помещ. 2-Н, оф. 116'
const mapUrl = 'https://yandex.ru/maps/?text=' + encodeURIComponent('Санкт-Петербург, Московский проспект, 2/6')
const details = [
  ['Полное наименование', 'Общество с ограниченной ответственностью «Независимость»'],
  ['Дата регистрации', '05 июля 2016 г.'],
  ['ИНН', '7838056332'],
  ['КПП', '783801001'],
  ['ОГРН', '1167847281161'],
  ['Руководитель', 'Гусев Дмитрий Алексеевич'],
  ['Основной вид деятельности (ОКВЭД 77.32)', 'Аренда и лизинг строительных машин и оборудования'],
  ['Юридический адрес', address],
]

function Contacts() {
  return <>
    <Header active="contacts" />
    <main className="inner-page contacts-page">
      <div className="container">
        <h1 className="page-title">Контакты</h1>
        <div className="breadcrumbs"><a href={sitePath('/')}>Главная</a> / Контакты</div>
        <div className="contacts-grid">
          <section className="contact-card company-contact-card" aria-label="Контактные данные">
            <h2>Свяжитесь с нами</h2>
            <div><span aria-hidden="true">☎</span><p><small>Телефон</small><a href="tel:+79206537070">+7 (920) 653-70-70</a></p></div>
            <div><span aria-hidden="true">✉</span><p><small>Электронная почта</small><a href="mailto:gusev@nzst.ru">gusev@nzst.ru</a></p></div>
            <div className="company-address"><span aria-hidden="true">●</span><p><small>Юридический адрес</small><b>{address}</b><a className="company-map-link" href={mapUrl} target="_blank" rel="noopener noreferrer">Посмотреть на карте →</a></p></div>
          </section>
          <RequestForm compact />
        </div>
        <section className="company-details">
          <h2>Реквизиты организации</h2>
          <dl className="company-requisites">
            {details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </section>
      </div>
    </main>
    <Footer />
  </>
}

export default Contacts
