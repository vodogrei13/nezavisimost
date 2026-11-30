import { useRef } from 'react'
import RequestForm from '../../components/RequestForm/RequestForm'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import Hero from '../../components/Hero/Hero'
import EquipmentSection from '../../components/EquipmentSection/EquipmentSection'
import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs'
import ContactBanner from '../../components/ContactBanner/ContactBanner'
import AboutSection from '../../components/AboutSection/AboutSection'
import './Home.css'


function ServiceRegions({ onRequest }) {
  return (
    <section className="service-regions" aria-labelledby="service-regions-title">
      <div className="container service-regions-inner">
        <div className="service-regions-copy">
          <h2 id="service-regions-title">Работаем в Ярославле<br />и за пределами региона</h2>
          <p>Предоставляем автокраны и спецтехнику в Ярославле, по Ярославской области и в соседних регионах. Рассматриваем заявки и на более удалённые объекты — один из недавних заказов был в Архангельской области.</p>
          <p>Сообщите нам, где находится ваш объект. Обсудим возможность выезда, сроки и условия доставки техники.</p>
          <button type="button" className="btn btn-primary" onClick={onRequest}>Обсудить выезд на объект <span aria-hidden="true">→</span></button>
        </div>
        <div className="service-regions-panel">
          <div className="service-regions-stop"><span className="service-regions-pin" aria-hidden="true"/><div><small>Основной регион</small><strong>Ярославль и область</strong></div></div>
          <div className="service-regions-stop"><span className="service-regions-pin" aria-hidden="true"/><div><small>Выезд на объекты</small><strong>Соседние области</strong></div></div>
          <div className="service-regions-stop"><span className="service-regions-pin" aria-hidden="true"/><div><small>Один из недавних заказов</small><strong>Архангельская область</strong></div></div>
        </div>
      </div>
    </section>
  )
}

function Home() {
 const dialog = useRef(null)
 return <>
 <Header active="home" />
 <main>
 <Hero />
 <EquipmentSection />
 <WhyChooseUs />
 <ServiceRegions onRequest={() => dialog.current?.showModal()} />
 <dialog ref={dialog} className="region-request-dialog" aria-label="Быстрый расчёт стоимости" onClick={(e) => { if (e.target === e.currentTarget) dialog.current.close() }}>
   <div className="region-request-content">
     <button type="button" className="region-request-close" aria-label="Закрыть" onClick={() => dialog.current.close()}>×</button>
     <RequestForm hero source="regions" />
   </div>
 </dialog>
 <ContactBanner />
 <AboutSection />
 </main>
 <Footer />
 </>
}

export default Home
