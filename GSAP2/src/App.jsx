// // gsap in react
// import {useRef} from 'react';
// import {useGSAP} from '@gsap/react'
// import gsap from 'gsap';
// // import AnimateOnX from './components/AnimateOnX';


// const App = () => {
//      const boxRef = useRef([]);
//   const containerRef = useRef(null);

//   const{contextSafe} =  useGSAP(() => {
//     gsap.to([boxRef.current], {
//       x: 700,
//       duration: 1,
//       delay: 0.5,
//       stagger: 0.2
//     })
//     // The scope option in useGSAP tells GSAP which DOM element to use
//   },
//   {scope: containerRef, dependencies:[], revertOnUpdate:true})

//   return (
//     <div ref={containerRef}>
//       <div ref={(el) => boxRef.current.push(el)} className="box"></div>
//       <div ref={(el) => boxRef.current.push(el)} className="box"></div>
//       <div ref={(el) => boxRef.current.push(el)} className="box"></div>

//       {/* we can't addd gsap directly so we use 'contextSafe */}
//       <button onClick={(contextSafe(() => {
//         gsap.to
//       }))}>Click Me</button>
      
//     </div>

//   )
// }




// // motion in gsap

// import {motion} from 'motion/react';


// const App = () => {
//   return (
//     <div>
//     <div className="page"></div>
//       <motion.div
//       initial= {{opacity:0, scale: 0.7}}
//       transition={{duration: 1, ease: "easeInOut"}} 
//       // animate={{x: 500, opacity:1}} 
//       // whileHover= {{scale: 1.5}}
//       // whileTap= {{scale: 0.8}}
//       viewport={{once: false, amount: 1}}
//       whileInView= {{opacity: 1, scale:1 }}
//       className='box'>

//       </motion.div>

//     <div className="page"></div>
//     </div>
//   )
// }




// // Variants 

// import {motion} from 'motion/react';

// const App = () => {
//    const containerVarient = {
//     hidden: {},
//     visible: {}
//   };

//   const boxVarient = {
//     hidden: {
//       opacity: 0,
//     },
//     visible: {
//       opacity: 1,
//       x:500
//     }
//   };

//   return (
//     <div>

//     <motion.div variant={containerVarient}
//     initial="hidden"
//     animate="visible"
//     transition={{staggerChildren: 0.1}}
//     className="containerDiv">
//       <motion.div
//       variants={boxVarient}
//       transition={{duration: 1.3, ease: "easeInOut"}}   
//       className='box'>
//       </motion.div>

//       <motion.div
//       variants={boxVarient} 
//       transition={{duration: 1.3, ease: "easeInOut"}} 
//       className='box'>
//       </motion.div>

//       <motion.div
//       variants={boxVarient}
//       transition={{duration: 1.3, ease: "easeInOut"}} 
//       className='box'>
//       </motion.div>
//     </motion.div>

//     </div>
//   )
// }



// Animate Presence
import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';

const App = () => {
   const [show, setShow] = useState(false)

  return (
    <div>
    <button onClick={() => {
      setShow((prev) => !prev)
    }}>

    Close

    </button>
    <AnimatePresence>
      {
      show 
      && 
      <motion.div 
      initial={{opacity:0, y: 300}}
      animate={{opacity:1, y: 0}}
      transition= {{duration:1}}
      exit={{opacity:0, y:300}}
      className="box">

      </motion.div>
    }
    </AnimatePresence>
    </div>
  )
}

export default App
