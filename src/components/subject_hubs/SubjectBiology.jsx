import React from 'react'
import SubjectHub from './SubjectHub'
// Biology Subject Hub Page
import { Subject } from './dummyData'
import SideBarLayout from '../SideBarLayout'

function SubjectBiology() {
  return (
    <SideBarLayout>
      <SubjectHub Hname={Subject.name} Hlabel={Subject.label} Hdesc={Subject.desc} Himg={Subject.img} />
    </SideBarLayout>
  )
}

export default SubjectBiology