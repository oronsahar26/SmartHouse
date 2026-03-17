import { useState } from 'react'
import Header from './components/Header.jsx'
import { BrowserRouter, Link, Route, Routes , useNavigate } from 'react-router-dom'
import AddRoom from './components/AddRoom.jsx'
import Home from './components/Home.jsx'
import './App.css'
import RoomDetails from './components/RoomDetails.jsx'



  
function App() {

  const [roomList, SetRoomList] = useState([]);



  function AddNewRoomToTheHouse(newRoom)
  {
    debugger;
   
    SetRoomList([...roomList, newRoom]);
     

  } 

function updateRoomProducts(roomName, newProducts) {

  // Creates a copy of rooms 
  const updatedRoomList = roomList.map(room => {
        if (room.roomName === roomName) {
          // Returns a new room object
          const newRoom = {...room, products : newProducts};
            return newRoom;
        }

        // Returns the current room
        return room;
    });

    // עדכון ה-State
    SetRoomList(updatedRoomList);
}




  

  return (
    <>     
    
    <BrowserRouter>
        <Header />  

        <Routes>
            <Route path='/' element = {<Home roomList = {roomList} />}/>
            <Route path='/room/:roomName' element = {<RoomDetails roomList = {roomList}  UpdateRoomPrductsFunc = {updateRoomProducts}/>}/>

            <Route path='/AddRoom' element = {<AddRoom AddNewRoomToTheHouseFunc = {AddNewRoomToTheHouse} />}/>
        </Routes>
    
    </BrowserRouter>




     
    </>
  )
}

export default App
