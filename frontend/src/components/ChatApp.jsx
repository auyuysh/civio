import React, { useState } from 'react'
import CommunitySearch from './CommunitySearch'
import CommunityList from './CommunityList'
import GroupList from './GroupList'
import ChatInterface from './ChatInterface'
import './ChatApp.css'

const mockCommunities = [
  { id: 1, name: 'Tech Hub', state: 'California', city: 'San Francisco' },
  { id: 2, name: 'Dev Community', state: 'California', city: 'Los Angeles' },
  { id: 3, name: 'Python Users', state: 'New York', city: 'New York City' },
  { id: 4, name: 'Web Devs', state: 'Texas', city: 'Austin' },
]

const mockGroups = {
  1: [
    { id: 1, name: 'General Chat' },
    { id: 2, name: 'React Developers' },
    { id: 3, name: 'Backend Talk' },
  ],
  2: [
    { id: 4, name: 'General' },
    { id: 5, name: 'Events' },
  ],
  3: [
    { id: 6, name: 'General' },
    { id: 7, name: 'Python Tips' },
  ],
  4: [
    { id: 8, name: 'General' },
    { id: 9, name: 'Frontend' },
  ],
}

function ChatApp() {
  const [selectedCommunity, setSelectedCommunity] = useState(null)
  const [selectedGroup, setSelectedGroup] = useState(null)

  const handleCommunitySelect = (community) => {
    setSelectedCommunity(community)
    setSelectedGroup(null)
  }

  const handleGroupSelect = (group) => {
    setSelectedGroup(group)
  }

  return (
    <div className="chatapp">
      <div className="sidebar">
        <CommunitySearch />
        <CommunityList
          communities={mockCommunities}
          selectedCommunity={selectedCommunity}
          onSelectCommunity={handleCommunitySelect}
        />
      </div>
      <div className="main-content">
        {selectedGroup ? (
          <ChatInterface
            group={selectedGroup}
            community={selectedCommunity}
            onBack={() => setSelectedGroup(null)}
          />
        ) : (
          <GroupList
            community={selectedCommunity}
            groups={selectedCommunity ? mockGroups[selectedCommunity.id] : []}
            onSelectGroup={handleGroupSelect}
          />
        )}
      </div>
    </div>
  )
}

export default ChatApp
