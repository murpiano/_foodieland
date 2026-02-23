import getAttrNameFromSelector from '@/utils/getAttrNameFromSelector';
import Swiper from 'swiper';
import { Autoplay } from 'swiper/modules';

const rootSelector = '[data-js-slider]';

class Slider {
  constructor(rootElement) {
    this.rootElement = rootElement;
    this.sliderConfig = JSON.parse(
      this.rootElement.getAttribute(getAttrNameFromSelector(rootSelector))
    );
    this.init();
  }

  init() {
    const isAutoPlay = this.sliderConfig?.autoplay !== undefined;
    const slider = new Swiper(this.rootElement, {
      modules: [isAutoPlay ? Autoplay : null],
      ...this.sliderConfig,
    });

    slider.init();

    if (isAutoPlay && slider.autoplay) {
      setTimeout(() => {
        slider.autoplay.start();
      }, 500);
    }
  }
}

class SliderCollection {
  constructor() {
    this.init();
  }

  init() {
    document.querySelectorAll(rootSelector).forEach((slider) => {
      new Slider(slider);
    });
  }
}

export default SliderCollection;
