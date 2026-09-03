import { faCirclePlay } from "@fortawesome/free-regular-svg-icons";
import biologyImg from '../assets/biology-img.png';
import {
  faMicroscope,
  faScroll,
  faBookOpen,
} from "@fortawesome/free-solid-svg-icons";
const Subject ={
    name:"Biology",
    label:"Bio science stream",
    desc: `Master the complexity of living organisms with our comprehensive learning
ecosystem designed specifically for the A/L curriculum.`,
    icon: biologyImg,
    color: "#04f06a"

}
const modules = [
  {
    id: 1,
    icon: faCirclePlay,
    title: "Video Module",
    desc: "Annotated lesson videos & quizzes covering all 11 units of the Biology syllabus.",
    btntxt: "Explore Module",
    url: "/lessonlist",
    color: "#1E78C8",
  },
  {
    id: 2,
    icon: faMicroscope,
    title: "Practical Module",
    desc: "Video demonstrations & step- by-step model answers for all laboratory practicals.",
    btntxt: "Start Learning",
    url: "#",
    color: "#059669",
  },
  {
    id: 3,
    icon: faScroll,
    title: "Past Papers",
    desc: `Timed exam practice (MCQ &
    structured) with real-time Z-
    score estimation.`,
    btntxt: "Go to Exams",
    url: "/pastpapers",
    color: "#FF6F47",
  },
  {
    id: 4,
    icon: faBookOpen,
    title: "Revision Module",
    desc: "Short notes, essay structure guides, and curated daily study plans.",
    btntxt: "Open Library",
    url: "/revision",
    color: "#7C3AED",
  },
  {
    id: 5,
    icon: "⚙️",
    title: "Settings",
    desc: "Configure application preferences.",
    btntxt: "Open Settings",
    url: "#",
    color: "#1E78C8",
  },
];
export  {Subject,modules};