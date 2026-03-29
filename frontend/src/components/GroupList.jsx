import React from 'react'
import './GroupList.css'

function GroupList({ community, groups, onSelectGroup }) {
  if (!community) {
    return (
      <div className="group-list-empty">
        <p>Select a community to view groups</p>
      </div>
    )
  }

  return (
    <div className="group-list">
      <div className="group-list-header">
        <h2>{community.name}</h2>
        <span className="group-count">{groups.length} groups</span>
      </div>
      <ul>
        {groups.map((group) => (
          <li
            key={group.id}
            className="group-item"
            onClick={() => onSelectGroup(group)}
          >
            <span className="group-icon">#</span>
            <span className="group-name">{group.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default GroupList
