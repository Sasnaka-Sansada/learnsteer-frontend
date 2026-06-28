import React from 'react'
import SidebarWidgets from '../components/lesson_list/SidebarWidgets'
import LessonContent from '../components/lesson_list/LessonContent'
import '../components/lesson_list/LessonListPage.css'
import {units} from '../components/lesson_list/DummyData'
const lesonPage = {
  title: "Biology",
  details: `Comprehensive lesson list for the G.C.E. A/L Biology syllabus. Master
each unit through structured video lessons, practical guides, and
assessment modules.`
}
function LessonListPage() {
  return (
    <main className='main-content text-[16px] p-10 flex flex-col gap-6 max-w-screen-xl ml-[25vw] mt-[10vh] '>
      <div className="nav-breadcrubmbs">
       <p className='text-sm'>{`Dashboard > My Subjects > Biology Lessons`}</p>
      </div>
      <div className="container grid grid-cols-12 grid-rows-1 gap-8 ">
        <div className="widgets-bar-container row-start-1 col-start-9 col-span-4 row-span-1 flex flex-col gap-6 ">
          <SidebarWidgets />
        </div>
        <div className="lesson-content-container row-start-1 col-start-1 col-span-8 row-span-1 flex flex-col gap-8 ">
          <LessonContent title={lesonPage.title} details={lesonPage.details} units={units} />
        </div>
      </div>
    </main>
  )
}

export default LessonListPage