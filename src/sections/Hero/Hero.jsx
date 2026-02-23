import HeroCard from '@/components/HeroCard';
import Swiper from '@/components/Slider';
import './Hero.scss';

export default () => {
  const addSlidesUtil = () =>
    slideComponentProps.length >= 6
      ? slideComponentProps
      : Array(6).fill(slideComponentProps).flat().slice(0, 6);

  const sliderProps = {
    slidesPerView: 'auto',
    centeredSlides: true,
    initialSlide: 2,
    loop: true,
    loopedSlides: 2,
    // autoplay: {
    //   delay: 3000,
    //   disableOnInteraction: false,
    //   pauseOnMouseEnter: true,
    // },
    speed: 800,
  };
  const slideComponentName = HeroCard;
  const slideComponentProps = [
    {
      category: {
        imgSrc: 'src/assets/images/scroll.png',
        label: 'Hot Recipes',
      },
      title: 'Spicy delicious chicken wings',
      TitleTag: 'h1',
      description:
        'Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim',
      tags: [
        { iconName: 'timer', label: '30 Minutes' },
        { iconName: 'fork-knife', label: 'Chicken' },
      ],
      author: {
        imgSrc: 'src/assets/images/author-1.jpg',
        name: 'John Smith',
        date: { dateTime: '2022-03-15', label: '15 March 2022' },
      },
      imgSrc: 'src/assets/images/chicken.jpg',
    },
    {
      category: {
        imgSrc: 'src/assets/images/scroll.png',
        label: 'Hot Recipes',
      },
      title: 'Spicy delicious chicken wings',
      TitleTag: 'h1',
      description:
        'Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim',
      tags: [
        { iconName: 'timer', label: '30 Minutes' },
        { iconName: 'fork-knife', label: 'Chicken' },
      ],
      author: {
        imgSrc: 'src/assets/images/author-1.jpg',
        name: 'John Smith',
        date: { dateTime: '2022-03-15', label: '15 March 2022' },
      },
      imgSrc: 'src/assets/images/chicken.jpg',
    },
  ];
  const slideComponentPropsCorrect = sliderProps.loop ? addSlidesUtil() : slideComponentProps;

  return (
    <section
      className='hero'
      aria-labelledby='hero-title'
    >
      <Swiper
        className='hero__slider'
        sliderProps={sliderProps}
        slideComponentName={slideComponentName}
        slideComponentProps={slideComponentPropsCorrect}
      />
    </section>
  );
};
