import { gsap } from "gsap";
 import './style4.css';   
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(Draggable,ScrollTrigger,SplitText);