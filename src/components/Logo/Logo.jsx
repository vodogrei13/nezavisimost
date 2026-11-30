import { sitePath } from '../../utils/sitePath'
import logoImage from '../../assets/logo.png'
import './Logo.css'

function Logo({ dark = false }) {
  const image = dark ? `${import.meta.env.BASE_URL}icons/logo-white.png` : logoImage
  return <a className="brand" href={sitePath('/')} aria-label="Независимость — главная">
    <img className="brand-logo" src={image} onError={dark ? (event) => { if (event.currentTarget.getAttribute("src") !== logoImage) event.currentTarget.src = logoImage } : undefined} alt="Логотип Независимость" />
    <span className="brand-name">Независимость</span>
  </a>
}

export default Logo
