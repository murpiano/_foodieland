import './Subscribe.scss'
import clsx from 'clsx'
import Button from '@/components/Button/index.js'

export default (props) => {
  const { className } = props

  return (
    <section className={clsx('container subscribe', className)}>
      <div className="subscribe__inner">
        <h2 className="subscribe__title">Deliciousness to your inbox</h2>
        <div className="subscribe__description">
          <p>
            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqut enim ad minim
          </p>
        </div>
        <form className="subscribe__form">
          <label htmlFor="email" className="visually-hidden">
            Email
          </label>
          <input
            className="subscribe__input"
            id="email"
            name="email"
            type="email"
            placeholder="example@mail.com"
          />
          <Button type="submit" className="subscribe__button">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  )
}
