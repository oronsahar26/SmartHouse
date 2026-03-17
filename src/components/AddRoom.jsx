import React from 'react'
import HeaderAddRoom  from './HeaderAddRoom.jsx'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'


function AddRoom({AddNewRoomToTheHouseFunc}) {


const nav = useNavigate();



const [roomType, SetRoomType] = useState('');
const [roomName, SetRoomName] = useState('');
const [roomColor, SetRoomColor] = useState('');


function HandleRoomTypeSelection(e)
{
     SetRoomType(e.target.value);
    console.log(roomType);
}



function HandleRoomColorSelection(e)
{
    SetRoomColor(e.target.value);
    console.log(roomColor);
}



function HandleRoomNameSelection(e)
{
    SetRoomName(e.target.value);
    console.log(roomName);
}

function CreateNewRoom()
{
    debugger;
    if (roomName.length < 1 || roomType === '')
    {
        alert('Insert valid Name and Type to the room')
        nav('/');
    }
    else
    {
        debugger;
        // Adds new room to the array
        AddNewRoomToTheHouseFunc({roomType : roomType, roomName : roomName, roomColor : roomColor, products : []});
        nav('/');
    }
    
}

  return (
    <div>
        <HeaderAddRoom />

        <select id='roomTypeSelect' value={roomType} onChange={HandleRoomTypeSelection}>
            <option value="" disabled>Choose Room Type</option>
            <option value='BedRoom'>Bed Room</option>
            <option value='BathRoom'>Bath Room</option>
            <option value='Kitchen'>Kitchen</option>
        </select>

        <input type='text' value={roomName} placeholder='Insert Room Name' onChange={HandleRoomNameSelection}></input>
        <br />
        <input type='text' value={roomColor} placeholder='Insert Room Color' onChange={HandleRoomColorSelection}></input>
        <button id='createRoomBtn' onClick={CreateNewRoom}>Create Room</button>
    </div>
  )
}

export default AddRoom
