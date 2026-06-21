import gsap from "gsap";
import './style.css';

// let count = 0;
// const loaderCount = document.querySelector('.loader-count h1');

// const interval = setInterval(() => {
//     count++;
//     loaderCount.innerHTML = `${count} %`;

//     if(count === 100){
//         clearInterval(interval)
//         landingAnimation();
//     }
// },20)

// interval();


// function landingAnimation(){
//     const tl = gsap.timeline()

//     tl.to('.loader-count', {
//         opacity: 0,
//         duration: 1,
//         ease: 'power3.out'
//     }).to('.loader', {
//         y: "100%",
//         duration: 1,
//         ease: 'expo.out'
//     }, "-=0.9")
//     .from('.heading h1', {
//         y: "100%",
//         duration: 1.2,
//         ease: "expo.out"
//     }).from('.subheading h2', {
//         y: "100%",
//         duration: 1.2,
//         ease: "expo.out"
//     })
// }


const play = document.querySelector('.play');
const pause = document.querySelector('.pause');
const restart = document.querySelector('.restart');
const reverse = document.querySelector('.reverse');
const seek = document.querySelector('.seek');


const tl = gsap.timeline({paused: true});

tl.to(".box", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
    delay: 0.6,
})
 .to("box1", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
  })
   .to("box2", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
  })
  .addLabel("iphat")
   .to("box3", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
  })


  play.addEventListener('click', () => {
    tl.play();
  })
   pause.addEventListener('click', () => {
    tl.pause();
  })
   restart.addEventListener('click', () => {
    tl.restart();
  })
   reverse.addEventListener('click', () => {
    tl.reverse();
  })
  seek.addEventListener('click', () => {
    // tl.seek(2);
    tl.seek("iphat");
  })


  const loadingTimeline = () => {
    
  }