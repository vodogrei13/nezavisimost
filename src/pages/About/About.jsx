import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { sitePath } from "../../utils/sitePath";
import craneIcon from "../../assets/kran-icon.png";
import documentIcon from "../../assets/document-icon.png";
import likeIcon from "../../assets/like-icon.png";
import yearIcon from "../../assets/10 year.png";
import "./About.css";

const advantages = [
  {
    icon: yearIcon,
    title: "Работаем с 2016 года",
    text: "Опыт в сфере аренды строительной техники и оборудования.",
  },
  {
    icon: craneIcon,
    title: "Собственный парк техники",
    text: "Автокраны и автовышки для строительных, монтажных и промышленных задач.",
  },
  {
    icon: documentIcon,
    title: "Официальное сотрудничество",
    text: "Работаем по договору с организациями и частными заказчиками.",
  },
  {
    icon: likeIcon,
    title: "Подбор под задачу",
    text: "Учитываем необходимую грузоподъёмность, вылет стрелы и условия на объекте.",
  },
];
const projects = [
  {
    title: "Установка моста в Угличе",
    region: "Ярославская область",
    image: "Uglich.webp",
    text: "Участие в работах по установке моста в городе Углич в рамках государственного контракта.",
  },
  {
    title: "Работы на заводе в Архангельске",
    region: "Архангельская область",
    image: "Arhangelsk.webp",
    text: "Выполнение работ на промышленном объекте в городе Архангельске в рамках государственного контракта.",
  },
];
function About() {
  return (
    <>
      <Header active="about" />
      <main className="inner-page company-about">
        <div className="container">
          <h1 className="page-title">О компании</h1>
          <div className="breadcrumbs">
            <a href={sitePath("/")}>Главная</a> / О компании
          </div>
          <section className="company-about-intro">
            <div className="about-hero-copy">
              <span className="about-kicker">СПЕЦТЕХНИКА ДЛЯ ВАШИХ ЗАДАЧ</span>
              <h2>
                Независимость.
                <br />
                <em>Работаем на результат.</em>
              </h2>
              <p>
                С 2016 года предоставляем в аренду строительную спецтехнику для
                монтажных, строительных и промышленных работ. Подбираем
                автокраны и автовышки под особенности объекта.
              </p>
              <a className="about-action" href={sitePath("/services")}>
                Наш парк техники <span>→</span>
              </a>
            </div>
            <div className="about-hero-art">
              <img
                src={`${import.meta.env.BASE_URL}equipment/sany-stc1200t5.webp`}
                alt="Автокран SANY из каталога техники"
              />
              <span>ООО «НЕЗАВИСИМОСТЬ»</span>
            </div>
          </section>
          <div className="about-facts">
            <div>
              <span className="about-fact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/></svg></span>
              <div className="about-fact-copy"><strong>2016</strong>
              <span>Год основания</span></div>
            </div>
            <div>
              <span className="about-fact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span>
              <div className="about-fact-copy"><strong>Ярославль</strong>
              <span>Основной регион работы</span></div>
            </div>
            <div>
              <span className="about-fact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z M14 3v6h6M8 15l3 3 5-6"/></svg></span>
              <div className="about-fact-copy"><strong>Госконтракты</strong>
              <span>Опыт работы на государственных объектах</span></div>
            </div>
          </div>
          <section className="about-story">
            <span className="about-kicker">О НАС</span>
            <h2>Техника для масштабных задач</h2>
            <p>
              Компания из Ярославля работает с частными заказчиками,
              строительными организациями и промышленными предприятиями.
              Помогаем подобрать технику с учётом необходимой грузоподъёмности,
              вылета стрелы и условий на объекте.
            </p>
          </section>
          <section className="company-about-section">
            <h2>Наши преимущества</h2>
            <span className="accent-line" />
            <div className="company-about-benefits">
              {advantages.map((item) => (
                <article key={item.title}>
                  <span className="about-benefit-icon"><img src={item.icon} alt="" /></span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="company-about-section about-contracts">
            <span className="about-kicker">НАШ ОПЫТ</span>
            <h2>Выполненные государственные контракты</h2>
            <span className="accent-line" />
            <div className="company-about-projects">
              {projects.map((project) => (
                <article key={project.title}>
                  <figure>
                    <img
                      src={`${import.meta.env.BASE_URL}about/${project.image}`}
                      alt={project.title}
                      loading="lazy" decoding="async"
                    />
                  </figure>
                  <div>
                    <small>{project.region}</small>
                    <h3>{project.title}</h3>
                    <p>{project.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="company-about-region">
            <div>
              <h2>Работаем за пределами Ярославской области</h2>
              <p>
                Выезжаем в соседние регионы и рассматриваем заявки на более
                удалённые объекты. Возможность выезда и условия аренды обсуждаем
                индивидуально.
              </p>
            </div>
            <a className="about-action" href={sitePath("/contacts")}>
              Связаться с нами <span aria-hidden="true">→</span>
            </a>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
export default About;
