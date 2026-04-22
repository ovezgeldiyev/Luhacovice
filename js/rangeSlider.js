const fromThumb = document.getElementById("from-thumb");
const toThumb = document.getElementById("to-thumb");
const fromInput = document.getElementById("fromInput");
const toInput = document.getElementById("toInput");
const sliderTrack = document.getElementById("slider-track");

const min = 0;
const max = 5800;

function updateInputAndThumb(thumb, input) {
  const value = parseInt(thumb.dataset.value);
  input.value = value;
  thumb.style.left = `${(value / (max - min)) * 100}%`;
  updateSliderTrack();
}

function updateSliderTrack() {
  const fromValue = parseInt(fromThumb.dataset.value);
  const toValue = parseInt(toThumb.dataset.value);
  const fromPosition = (fromValue / (max - min)) * 100;
  const toPosition = (toValue / (max - min)) * 100;
  sliderTrack.style.background = `linear-gradient(to right, #f2f2f2 0%, #f2f2f2 ${fromPosition}%, #c38b75 ${fromPosition}%, #c38b75 ${toPosition}%, #f2f2f2 ${toPosition}%, #f2f2f2 100%)`;
}

function setupThumbDragging(thumb, otherThumb, input) {
  let isDragging = false;
  let offsetX;

  // Mouse events
  thumb.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - thumb.getBoundingClientRect().left;
    thumb.style.cursor = "grabbing";
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
    thumb.style.cursor = "grab";
  });

  // Touch events
  thumb.addEventListener("touchstart", (e) => {
    isDragging = true;
    offsetX = e.touches[0].clientX - thumb.getBoundingClientRect().left;
  });

  document.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  });

  document.addEventListener("touchend", () => {
    isDragging = false;
  });

  function handleMove(clientX) {
    let newX = clientX - offsetX - sliderTrack.getBoundingClientRect().left;
    newX = Math.max(0, Math.min(newX, sliderTrack.offsetWidth));

    let newValue = Math.round((newX / sliderTrack.offsetWidth) * (max - min));
    const otherValue = parseInt(otherThumb.dataset.value);

    if (thumb === fromThumb) {
      newValue = Math.min(newValue, otherValue);
    } else {
      newValue = Math.max(newValue, otherValue);
    }

    thumb.dataset.value = newValue;
    updateInputAndThumb(thumb, input);
  }
}

setupThumbDragging(fromThumb, toThumb, fromInput);
setupThumbDragging(toThumb, fromThumb, toInput);

fromInput.addEventListener("input", () => {
  fromThumb.dataset.value = fromInput.value;
  updateInputAndThumb(fromThumb, fromInput);
});

toInput.addEventListener("input", () => {
  toThumb.dataset.value = toInput.value;
  updateInputAndThumb(toThumb, toInput);
});

updateSliderTrack();
