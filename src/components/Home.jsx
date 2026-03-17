import React from 'react'
import Room from './Room.jsx'
import { Link } from 'react-router-dom'


function Home({roomList}) {
  return (
    <div>
      <div className = 'roomsInThehouse'>
            {roomList.map((room, index) => (
                  <Room roomDetails={room} key={index}/>
              ))}      
 
            
          </div>

          <div id='AddRoomLink'>        
            <Link to='/AddRoom'>+</Link>
          </div>
    </div>
  )
}

export default Home
