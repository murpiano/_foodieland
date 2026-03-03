import './Footer.scss'
import Soc1als from '@/components/Soc1als/index.js'
import Logo from '@/components/Logo/index.js'

export default () => {
  const menuItems = [
    { href: '/', label: 'Home' },
    { href: '/recipes', label: 'Recipes' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
    { href: '/about', label: 'About us' },
  ]

  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__body">
          <div className="footer__info">
            <Logo />
            <div className="footer__description">
              <p>Lorem ipsum dolor sit amet, consectetuipisicing elit, </p>
            </div>
          </div>
          <nav className="footer__menu">
            <ul className="footer__menu-list">
              {menuItems.map(({ href, label }) => (
                <li className="footer__menu-item" key={label}>
                  <a href={href} className="footer__menu-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer__extra">
          <div className="footer__copyright">
            © &nbsp;<time dateTime={currentYear}>{currentYear}</time>&nbsp;
            Flowbase. Powered by&nbsp;
            <a href="/" target="_blank">
              Webflow
            </a>
          </div>
          <Soc1als className="footer__soc1als" />
        </div>
      </div>
    </footer>
  )
}
