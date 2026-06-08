import React from 'react'
import SubjectHub from './SubjectHub'
// Biology Subject Hub Page 
import { Subject } from './dummyData'
function SubjectBiology() {
  return (
    
    <SubjectHub Hname={Subject.name} Hlabel={Subject.label} Hdesc={Subject.desc} Himg={Subject.img}/>
    
  )
}

export default SubjectBiology