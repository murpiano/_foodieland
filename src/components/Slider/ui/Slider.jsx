import clsx from 'clsx';
import 'swiper/css';
import './Slider.scss';

export default (props) => {
  const { className, sliderProps, slideComponentName:Component, slideComponentProps=[]  } = props;

  return (
    <div
      className={clsx('swiper', className)}
      data-js-slider={JSON.stringify({ ...sliderProps })}
      data-js-slider1={JSON.stringify({ ...slideComponentProps })}
    >
      <ul className={clsx('swiper-wrapper', `${className}-list`)}>
        {slideComponentProps.map((slideProps, index) => {
          return (
            <li
              className={clsx('swiper-slide', `${className}-item`)}
              key={index}
            >
              {Component && <Component {...slideProps} className={className} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
