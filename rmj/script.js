// when the page is ready, fade/slide in the name area
document.addEventListener('DOMContentLoaded', function () {
  const nameBlock = document.querySelector('.hero-name-wrap');
  if (nameBlock) {
    nameBlock.classList.add('visible');
  }
});

// sections
const homeSection = document.getElementById('home');
const workSection = document.getElementById('work');
const aboutSection = document.getElementById('about');
const contactSection = document.getElementById('contact');

// nav items
const navHome = document.querySelector('.nav-home');
const navWork = document.querySelector('.nav-work');
const navAbout = document.querySelector('.nav-about');
const navItems = document.querySelectorAll('.nav-item');
const navContact = document.querySelector('.nav-contact');


function setActiveNav(active) {
  navItems.forEach(item => item.classList.remove('active'));
  active.classList.add('active');
}

// HOME click
navHome.addEventListener('click', function (e) {
  e.preventDefault();
  homeSection.style.display = 'block';
  workSection.style.display = 'none';
  aboutSection.style.display = 'none';
  setActiveNav(navHome);
});

// WORK click
navWork.addEventListener('click', function (e) {
  e.preventDefault();
  homeSection.style.display = 'none';
  workSection.style.display = 'flex'; // show as split screen
  aboutSection.style.display = 'none';
  setActiveNav(navWork);
});

// ABOUT click – show default red WHO first
navAbout.addEventListener('click', function (e) {
  e.preventDefault();
  homeSection.style.display = 'none';
  workSection.style.display = 'none';
  aboutSection.style.display = 'block';
  setActiveNav(navAbout);
  showAboutDefault();
});

// WORK list hover – active item
const workItems = document.querySelectorAll('.work-item');

workItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    workItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});


// ---------- ABOUT PAGE LOGIC ----------

// bottom step buttons and sentence
const aboutSteps = document.querySelectorAll('.about-step');
const aboutSentence = document.getElementById('aboutSentence');

// sentences for each mode
const aboutSentences = {
  cinema:
    'Before coding, cinema was the first love: lights, cameras and early short films.',
  theater:
    'Then came theater years: directing and performing experimental shows across Europe.',
  code:
    'With code, visuals and motion moved to the web, mixing cinema and theater energy.'
};

// reset to base red WHO (no horse/man/birds/arrow)
function showAboutDefault() {
  aboutSteps.forEach(s => s.classList.remove('about-step--active'));
  aboutSection.classList.remove(
    'about-section--cinema',
    'about-section--theater',
    'about-section--code'
  );
  aboutSentence.textContent =
    'Hover CINEMA, THEATER or CODE to discover each part of the story.';
}

// change WHO look on hover over CINEMA / THEATER / CODE
aboutSteps.forEach(step => {
  step.addEventListener('mouseenter', () => {
    const mode = step.dataset.mode; // cinema / theater / code

    // active button style
    aboutSteps.forEach(s => s.classList.remove('about-step--active'));
    step.classList.add('about-step--active');

    // apply mode class
    aboutSection.classList.remove(
      'about-section--cinema',
      'about-section--theater',
      'about-section--code'
    );
    aboutSection.classList.add('about-section--' + mode);

    // update text
    aboutSentence.textContent = aboutSentences[mode];

  });
});

//contect section

navContact.addEventListener('click', function (e) {
  e.preventDefault();
  homeSection.style.display = 'none';
  workSection.style.display = 'none';
  aboutSection.style.display = 'none';
  contactSection.style.display = 'block';
  setActiveNav(navContact);
});


