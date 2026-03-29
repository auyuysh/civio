import React, { useState } from 'react'
import './CommunitySearch.css'

const states = ['California', 'New York', 'Texas']
const cities = {
  'California': ['San Francisco', 'Los Angeles'],
  'New York': ['New York City', 'Buffalo'],
  'Texas': ['Austin', 'Houston'],
}

function CommunitySearch() {
  const [selectedState, setSelectedState] = useState('')
  const [selectedCity, setSelectedCity] = useState('')

  return (
    <div className="community-search">
      <h3>Find Communities</h3>
      <div className="search-form">
        <select
          value={selectedState}
          onChange={(e) => {
            setSelectedState(e.target.value)
            setSelectedCity('')
          }}
          className="search-select"
        >
          <option value="">Select State</option>
          {states.map((state) => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="search-select"
          disabled={!selectedState}
        >
          <option value="">Select City</option>
          {selectedState && cities[selectedState].map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default CommunitySearch
