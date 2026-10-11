import { faCirclePlay } from "@fortawesome/free-regular-svg-icons";
import biologyImg from '../assets/biology-img.png';
import {
  faMicroscope,
  faScroll,
  faBookOpen,
} from "@fortawesome/free-solid-svg-icons";
const subject = {
  name: "Biology",
  label: "Bio science stream",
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


const units = [
  {
    id: 1,
    name: "Cell Biology",
    uniProgress: "3/5",
    color: "#0C7A43",
    
    lessons: [
      {
        number: 1,
        name: "Introduction to Cells",
        duration: "18 min",
        type: "Video & Summary",
        status: "Review",
        lesStatText: "Review",
      },
      {
        number: 2,
        name: "Cell Membrane Structure",
        duration: "29 min",
        type: "Detailed Diagramming",
        status: "Watch Again",
        lesStatText: "Watch Again",
      },
      {
        number: 3,
        name: "Cell Division: Mitosis",
        duration: "32 min",
        type: "Animation Pack",
        status: 65,
        lesStatText: "65% Done",
      },
      {
        number: 4,
        name: "Cytoplasmic Organelles",
        duration: "45 min",
        type: "Interactive Tour",
        status: "Locked",// Shown with lock icon in screenshot
        lesStatText: "Start"
      },
      {
        number: 5,
        name: "Cell Metabolism",
        duration: "55 min",
        type: "Concept Map",
        status: "Locked",// Shown with lock icon in screenshot
        lesStatText: "Start"
      }
    ]
  },
  {
    id: 2,
    name: "Genetics",
    uniProgress: "0/8",
    color: "#EDEDF9",
    lessons: [
      {
        number: 1,
        name: "DNA Structure and Replication",
        duration: "40 min",
        type: "3D Model Explorer",
        status: "Locked",// Shown with lock icon in screenshot
        lesStatText: "Start"
      },
      {
        number: 2,
        name: "Mendelian Inheritance",
        duration: "35 min",
        type: "Punnett Square Lab",
        status: "Locked"
      },
      {
        number: 3,
        name: "Transcription & Translation",
        duration: "50 min",
        type: "Video & Quiz",
        status: "Locked"
      }
    ]
  },
  {
    id: 3,
    name: "Evolution",
    uniProgress: "0/4",
    color: "#EDEDF9",
    lessons: [
      {
        number: 1,
        name: "Natural Selection",
        duration: "25 min",
        type: "Case Study Video",
        status: "Locked"
      },
      {
        number: 2,
        name: "Evidence for Evolution",
        duration: "42 min",
        type: "Interactive Timeline",
        status: "Locked"
      }
    ]
  }
];
const upcomingMock = {
  name: "Bio-Unit 01 Assesment",
  details: "Starts in 2 days * 15.00PM",
  extra: "Master the expaned Unit 01 Lessons to unlock the practice simulation made early",
}
const lessonProgress = {
  precent: "80",
  totalLes: "42",
  lesComplete: "30",
  studyTime: "148 hrs"
}
export { subject, modules , units, upcomingMock, lessonProgress };