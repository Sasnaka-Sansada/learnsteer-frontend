import React from 'react'
import ProgressCard from './Widgets/ProgressCard'
import IslandRankCard from './Widgets/IslandRankCard'
import Upcoming from './Widgets/Upcoming'


function SidebarWidgets({subject_progress,island_rank_goal,upcomingMock}) {
  return (
    <>
      <ProgressCard precentage={subject_progress.percentage} lesTotal={subject_progress.total_lessons} lesComplete={subject_progress.completed_lessons} lesTime={subject_progress.study_time}></ProgressCard>
      <IslandRankCard title={island_rank_goal.title} description={island_rank_goal.description} />
      <Upcoming mockName={upcomingMock.name} mockDetails={upcomingMock.details} extraDetails={upcomingMock.extra}/>
    </>
  )
}

export default SidebarWidgets