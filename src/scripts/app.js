import initLoad from "./animations/loading-animation";

import {
  loadingAnimation
} from "./animations/loading-animation";

import {
  listAnimation
} from './animations/list-animation.js';

import {
  mouseMove
} from './animations/mouse-animation';

import {
  fadeUpTitle
} from './animations/title-animation.js';

import {
  sliderAnimation
} from './animations/horizontal_scroll.js'

import {
  circlesAnimation
} from './animations/circles-animation.js';

import {
  fadeAnimation
} from './animations/fade-in--up.js';

import {
  pinAnimation
} from './animations/pin-animation.js';



const afterLoader = () => {

  pinAnimation()
  sliderAnimation();
  mouseMove();
  circlesAnimation();
  fadeAnimation();
  fadeUpTitle();
  listAnimation();

};

initLoad(afterLoader);