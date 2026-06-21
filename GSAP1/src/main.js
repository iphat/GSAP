import gsap from "gsap";
import './style.css';

// gsap.set('.box',{
//     x: -300,
// })

// gsap.to('.box', {
//     x: 1600,
//     duration: 1.5,
//     delay: 0.6,
//     ease: "power2.inOut",
//     // repeat: 2,//here repeat 2 times 1 time is already running = 3 times
//     repeat: -1,
//     // yoyo: true // it reverse the direction as well = 2 foward 1 backward = 3 times
// })

// // Call back functions
// //1- onStart
// gsap.to ('.box', {
//     x: 500,
//     duration: 1.4,
//     delay: 0.6,
//     ease: 'power2.inOut',
// // This function works after delay
//     onStart: () => {
//         console.log('Animation is started....')
//     },

//     onComplete: () => {
//         console.log('Animation is completed')
//     },
//     onUpdate: () => {
//         console.log('FRAMES')
//     }
// })


// stagger

// gsap.to ('.box', {
//     x: 800,
//     duration: 1.2,
//     delay: 0.8,
//     ease: 'power3.inOut',
//     // stagger: 0.3,
//     // stagger: -0.3,
//     stagger: {
//         each:  0.3,
//         // from: 'center'
//         from: 'random'
//     }
//  }
// )


// 


// gsap.from ('h1 span', {
//     y: 150,
//     opacity:0,
//     duration: 1,
//     // delay: 0.8,
//     ease: 'expo.out',   
//     stagger:{
//         each: 0.03,
//         from: 'center'
//     }
// });


// gsap.to ('.box', {
//     x: 1000,
//     duration: 1,
//     // delay: 0.8,
//     ease: 'power3.out',   
//     delay: 0.6,
// });
// gsap.to ('.box1', {
//     x: 1200,
//     duration: 1.3,
//     // delay: 0.8,
//     ease: 'power4.inOut',   
//     delay: 1.6,
// });
// gsap.to ('.box2', {
//     x: 1400,
//     duration: 1.6,
//     // delay: 0.8,
//     ease: 'power3.out',   
//     delay: 2.6,
// });

// OR

const tl = gsap.timeline();

tl.to ('.box', {
    x: 1000,
    duration: 1,
    // delay: 0.8,
    ease: 'power3.out',   
    delay: 0.6,
},
"iphat"
)
.to ('.box1', {
    x: 1000,
    duration: 1,
    ease: 'power3.out',   
    // delay: 1.6,
},
// "<", //run both at same time box,box1
)
.to ('.box2', {
    x: 1000,
    duration: 1,
    ease: 'power3.out',   
    // delay: 1.6,
},
// "<0.3", //box3 run after 3s of box2
// "-=0.3",
).to ('.box3', {
    x: 1000,
    duration: 1,
    ease: 'power3.out',   
    // delay: 1.6,
},
// "iphat"
"iphat+=0.4"
);


// 1- Position Parameters
//  "<" , "-=0.2"
// "<0.2" , "+=0.2"

// Labels
// "labels-=0.3" (ex- "iphat-=0.3"), "labels"("iphat")