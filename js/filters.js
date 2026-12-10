import {renderPictures} from './pictures.js';
import {debounce, shuffleArray} from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const Filter = {
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersElement = document.querySelector('.img-filters');
const filtersFormElement = filtersElement.querySelector('.img-filters__form');

let loadedPhotos = [];
let discussedPhotos = [];
let activeButtonElement = filtersFormElement.querySelector(`.${ACTIVE_BUTTON_CLASS}`);

const compareByComments = (photoA, photoB) => photoB.comments.length - photoA.comments.length;

const getFilteredPhotos = (filter) => {
  if (filter === Filter.RANDOM) {
    return shuffleArray(loadedPhotos).slice(0, RANDOM_PHOTOS_COUNT);
  }

  if (filter === Filter.DISCUSSED) {
    return discussedPhotos;
  }

  return loadedPhotos;
};

const renderFilteredPhotos = debounce((filter) => {
  renderPictures(getFilteredPhotos(filter));
});

const onFiltersFormClick = (evt) => {
  const buttonElement = evt.target.closest('.img-filters__button');

  if (!buttonElement || buttonElement === activeButtonElement) {
    return;
  }

  activeButtonElement.classList.remove(ACTIVE_BUTTON_CLASS);
  buttonElement.classList.add(ACTIVE_BUTTON_CLASS);
  activeButtonElement = buttonElement;

  renderFilteredPhotos(buttonElement.id);
};

const initFilters = (photos) => {
  loadedPhotos = photos;
  discussedPhotos = [...photos].sort(compareByComments);
  filtersElement.classList.remove('img-filters--inactive');
  filtersFormElement.addEventListener('click', onFiltersFormClick);
};

export {initFilters};
