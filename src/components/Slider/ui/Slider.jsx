import clsx from 'clsx'
import 'swiper/css'
import './Slider.scss'

export default (props) => {
  const {
    className,
    sliderProps,
    slideComponentName: Component,
    slideComponentProps = [],
  } = props

  const addSlidesUtil = () =>    slideComponentProps.length >= 6
      ? slideComponentProps
      : Array(6).fill(slideComponentProps).flat().slice(0, 6)
  sliderProps.loop ? addSlidesUtil() : slideComponentProps

  const slideComponentPropsCorrect = sliderProps.loop ? addSlidesUtil() : slideComponentProps;

  return (
    <div
      className={clsx('swiper', className)}
      data-js-slider={JSON.stringify({ ...sliderProps })}
      data-js-slider1={JSON.stringify({ ...slideComponentProps })}
    >
      <ul className={clsx('swiper-wrapper', `${className}-list`)}>
        {slideComponentPropsCorrect.map((slideProps, index) => {
          return (
            <li
              className={clsx('swiper-slide', `${className}-item`)}
              key={index}
            >
              {Component && <Component {...slideProps} className={className} />}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
