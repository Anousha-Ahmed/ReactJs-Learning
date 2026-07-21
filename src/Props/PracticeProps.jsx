import React from 'react'

const PracticeProps = ({name,role,isActive,skills}) => {
  return (
    <>
      <div>
        <h2>Name : {name}</h2>
        <h2>Role: {role}</h2>
        <h2>Status: {isActive? "Active":"Inactive"}</h2>
        <h2>
          <ul>
            {skills.map((skill,index)=>(
              <li list={index}>Skills:{skill}</li>
            ))}
          </ul>
        </h2>
      </div>
    </>
  )
}

export default PracticeProps
