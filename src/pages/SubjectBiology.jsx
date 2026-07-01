import React from 'react'
import SubjectHub from '../components/subject_hubs/SubjectHub'
// Biology Subject Hub Page
import { Subject } from '../components/subject_hubs/dummyData'
import SideBarLayout from '../components/SideBarLayout'

function SubjectBiology() {
  return (
    <div className="w-full">
      <SideBarLayout>
        <SubjectHub Hname={Subject.name} Hlabel={Subject.label} Hdesc={Subject.desc} Himg={Subject.img} />
      </SideBarLayout>
    </div>
  )
}

export default SubjectBiology