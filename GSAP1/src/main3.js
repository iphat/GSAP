// split lines, words, characters,draggable
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { Flip } from "gsap/Flip";


import './style3.css';

gsap.registerPlugin(ScrollTrigger,SplitText, Draggable, InertiaPlugin, Flip);

// // 1

// let split = new SplitText(".title h1 ", {
//     // type: 'chars',
// type: "words"
// });

// // gsap.from(split.chars, {
// //     y: "100%",
// //     opacity: 0,
// //     ease: 'expo.out',
// //     stagger: {
// //         each: 0.09,
// //         from: 'center'
// //     }
// // })

// gsap.from(split.words, {
//     y: "100%",
//     opacity: 0,
//     duration:1.2,
//     ease: 'expo.out',
//     stagger: {
//         each: 0.09,
//         from: 'start'
//     }
// })

// let split = new SplitText(".title p", {
//     type: 'chars,words,lines'
// });
// gsap.from(split.lines, {
//     y: "100%",
//     opacity: 0,
//     duration:1.2,
//     ease: 'expo.out',
//     stagger: {
//         each: 1,
//         from: 'end'
//     }
// })


// let split = new SplitText(".title h1", {
//     type: 'chars,words,lines',
//     // check this class in style3.css
//     wordsClass: 'titleWord', //its a class just like class in html
//     charsClass: 'titleChars'
// });

// gsap.from(split.chars, {
//     y: "100%",
//     opacity: 0,
//     duration:1.2,
//     ease: 'expo.out',
//     stagger: {
//         each: 0.04,
//         // from: 'end',
//        from: 'edges'

//     }
// })



// // 2- Draggable
// Draggable.create(".box", {
//     bounds: "#app", // this stop it running outside the screen
//     type: "x,y", // move in both axis
//     edgeResistance: 1,
//     inertia: true,// just like momentum (on one small drag go long distance )
//     dragResistance: 0.4,
// })


//2- FLIP = F- first, L- last, I- invert, P- play

const img1 = document.querySelector('.specialImage1');
const img2 = document.querySelector('.specialImage2');


 img1.addEventListener('click', () => {
    const state1 = Flip.getState(img1);
    const state2 = Flip.getState(img2);

    document.querySelector('.imageGallery').appendChild(img2);
    document.querySelector('.imageShow').appendChild(img1);

    Flip.from(state1, {
        duration: 1.3,
        ease: 'power3.inOut',
        absolute:true,
        scale:true
    })

     Flip.from(state2, {
        duration: 1.3,
        ease: 'power3.inOut',
        absolute:true,
        scale:true
    })

 })