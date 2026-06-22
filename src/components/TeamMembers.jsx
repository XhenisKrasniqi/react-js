
import React from 'react'

function TeamMembers({image, name, position, description}) {
  return (
    <div className='teamMembers'>
        <img src={image} alt="" />
        <h1>{name}</h1>
        <p>{position}</p>
        <p>{description}</p>

    </div>
  )
}

export default TeamMembers