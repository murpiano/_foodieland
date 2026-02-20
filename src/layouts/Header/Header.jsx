import BurgerButton from '@/components/BurgerButton';
import Logo from '@/components/Logo';
import Soc1als from '@/components/Soc1als';
import clsx from 'clsx';
import './Header.scss';

export default (props) => {
  const { url } = props;
  const isActive = (href) => (href === url ? 'is-active' : '');

  const menuItems = [
    { href: '/', label: 'Home' },
    { href: '/recipes', label: 'Recipes' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
    { href: '/about', label: 'About us' },
  ];
  return (
    <header
      className='header'
      data-js-mobile-menu=''
    >
      <div className='header__inner container'>
        <Logo className='header__logo' />
        <nav
          className='header__menu'
          data-js-mobile-menu-overlay=''
        >
          <ul className='header__menu-list'>
            {menuItems.map(({ href, label }) => (
              <li
                className='header__menu-item'
                key={label}
              >
                <a
                  href={href}
                  className={clsx('header__menu-link', isActive(href))}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Soc1als className='header__soc1als' />
        <BurgerButton className='header__burger-button visible-mobile' />
      </div>
    </header>
  );
};
