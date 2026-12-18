const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profile_img = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');
const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

setTimeout(getData, 2500);
function getData() {
  header.innerHTML = '<img src="question 1/images/pinkmountain.jpg" alt="Pink Color Mountain">';
  title.innerHTML = 'Lorem Ipsum';
  excerpt.innerHTML = 'Lorem Ipsum';
  profile_img.innerHTML = '<img src="question 1/images/pfp.jpg" alt="Profile Photo">';
  name.innerHTML = 'Jasmine';
  date.innerHTML = '19th December, 2026';

  animated_bgs.forEach((bg) => bg.classList.remove('animated-bg'));
  animated_bg_texts.forEach((bg) => bg.classList.remove('animated-bg-text'));
}