const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', ()=>{
  navLinks.classList.toggle('active');
});

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
  counter.innerText = '0';

  const updateCounter = () => {
    const target = +counter.getAttribute('data-target');
    const c = +counter.innerText;

    const increment = target / 200;

    if(c < target){
      counter.innerText = `${Math.ceil(c + increment)}`;
      setTimeout(updateCounter,10);
    }else{
      counter.innerText = target;
    }
  };

  updateCounter();
});

const scrollBtn = document.getElementById('scrollTopBtn');

window.onscroll = ()=>{
  if(document.body.scrollTop > 300 || document.documentElement.scrollTop > 300){
    scrollBtn.style.display = 'block';
  }else{
    scrollBtn.style.display = 'none';
  }
};

scrollBtn.addEventListener('click', ()=>{
  window.scrollTo({
    top:0,
    behavior:'smooth'
  });
});

window.addEventListener('load', ()=>{
  document.querySelector('.loader').style.display = 'none';
});

const testimonials = document.querySelectorAll('.testimonial');

let currentTestimonial = 0;

function showTestimonial(){

testimonials.forEach(testimonial=>{
testimonial.classList.remove('active');
});

testimonials[currentTestimonial].classList.add('active');

currentTestimonial++;

if(currentTestimonial >= testimonials.length){
currentTestimonial = 0;
}

}

setInterval(showTestimonial,4000);