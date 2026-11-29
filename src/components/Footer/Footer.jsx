import { sitePath } from '../../utils/sitePath'
import Logo from '../Logo/Logo'
import './Footer.css'

function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Logo /><p>Аренда кранов и спецтехники<br/>для строительных и промышленных задач.</p></div>
      <div><b>Навигация</b><a href={sitePath('/')}>Главная</a><a href={sitePath('/services')}>Аренда / услуги</a><a href={sitePath('/about')}>О компании</a><a href={sitePath('/contacts')}>Контакты</a></div>
      <div><b>Каталог техники</b><a href={sitePath('/services?category=cranes')}>Автокраны</a><a href={sitePath('/services?category=platforms')}>Автовышки</a><a href={sitePath('/services')}>Вся техника</a></div>
      <div><b>Контакты</b><a href="tel:+79206537070">+7 (920) 653-70-70</a><a href="mailto:gusev@nzst.ru">gusev@nzst.ru</a><span>г. Санкт-Петербург, Московский пр-кт, д. 2/6, лит. А, оф. 116</span></div>
    </div>
    <div className="container footer-bottom"><span>© 2016 ООО «Независимость»</span><a href="#">Политика конфиденциальности</a></div>
  </footer>
}

export default Footer
