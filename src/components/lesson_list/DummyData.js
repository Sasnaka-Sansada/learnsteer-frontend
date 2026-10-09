
const units = [
  { 
    id: 1,
    name: "Cell Biology",
    uniProgress: "3/5",
    color: "#059669",
    lessons: [
      {
        number: 1,
        name: "Introduction to Cells",
        duration: "18 min",
        type: "Video & Summary",
        status:"Review" ,
        lesStatText :"Review",
      },
      {
        number: 2,
        name: "Cell Membrane Structure",
        duration: "29 min",
        type: "Detailed Diagramming",
        status: "Watch Again",
        lesStatText :"Watch Again",
      },
      {
        number: 3,
        name: "Cell Division: Mitosis",
        duration: "32 min",
        type: "Animation Pack",
        status: 65,
        lesStatText :"65% Done",
      },
      {
        number: 4,
        name: "Cytoplasmic Organelles",
        duration: "45 min",
        type: "Interactive Tour",
        status: "Locked" ,// Shown with lock icon in screenshot
        lesStatText: "Start" 
      },
      {
        number: 5,
        name: "Cell Metabolism",
        duration: "55 min",
        type: "Concept Map",
         status: "Locked" ,// Shown with lock icon in screenshot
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
         status: "Locked" ,// Shown with lock icon in screenshot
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
  name:"Bio-Unit 01 Assesment",
  details: "Starts in 2 days * 15.00PM",
  extra:"Master the expaned Unit 01 Lessons to unlock the practice simulation made early",
}
const lessonProgress ={
  precent: "80",
  totalLes : "42",
  lesComplete : "30",
  studyTime: "148 hrs"
}
export  {units,upcomingMock,lessonProgress};