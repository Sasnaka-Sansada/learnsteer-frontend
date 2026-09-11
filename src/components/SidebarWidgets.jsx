import React from 'react'
import ProgressCard from './Widgets/ProgressCard'
import IslandRankCard from './Widgets/IslandRankCard'
import Upcoming from './Widgets/Upcoming'
import { lessonProgress,upcomingMock } from '../data/dummyData'

function SidebarWidgets() {
  return (
    <>
      <ProgressCard precentage={lessonProgress.precent} lesTotal={lessonProgress.totalLes} lesComplete={lessonProgress.lesComplete} lesTime={lessonProgress.studyTime}></ProgressCard>
      <IslandRankCard/>
      <Upcoming mockName={upcomingMock.name} mockDetails={upcomingMock.details} extraDetails={upcomingMock.extra}/>
    </>
  )
}

export default SidebarWidgets