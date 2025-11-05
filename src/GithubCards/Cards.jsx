import React from 'react'

function Cards({profile}) {
  return (
    <div className="Cards">
        <h1>{profile.id}</h1>
        <img src={profile.avatar_url} alt="" />
        <h3>{profile.login}</h3>
        <button><a href={profile.html_url}>View Details</a></button>
    </div>
  )
}

export default Cards