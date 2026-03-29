import React from 'react'
import './CommunityList.css'

function CommunityList({ communities, selectedCommunity, onSelectCommunity }) {
  return (
    <div className="community-list">
      <h3>Communities</h3>
      <ul>
        {communities.map((community) => (
          <li
            key={community.id}
            className={`community-item ${selectedCommunity?.id === community.id ? 'selected' : ''}`}
            onClick={() => onSelectCommunity(community)}
          >
            <div className="community-name">{community.name}</div>
            <div className="community-location">{community.city}, {community.state}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CommunityList
