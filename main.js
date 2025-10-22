const wrapper = document.querySelector('.wrapper');
const span = document.querySelector('.span');
const image1 = document.querySelector('.image1');
const image2 = document.querySelector('.image2');
const knob1 = document.querySelector('.knob1');
const knob2 = document.querySelector('.knob2');

knob2.addEventListener('click', function(){
    image2.classList.remove('imagehidden');
    image1.classList.add('imagehidden');

    knob1.classList.remove('knobactive');
    knob2.classList.add('knobactive');

    wrapper.classList.add('rainy');
    span.textContent = 'Rainy';
});

knob1.addEventListener('click', function(){
    image1.classList.remove('imagehidden');
    image2.classList.add('imagehidden');

    knob2.classList.remove('knobactive');
    knob1.classList.add('knobactive');

    wrapper.classList.remove('rainy');
    span.textContent = 'Sunny';
});