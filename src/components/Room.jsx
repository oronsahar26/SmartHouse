import { useNavigate } from 'react-router-dom'

function Room(props) {
  // props contains the roomDetails

  const nav = useNavigate();


  function showRoomDetails()
  {
    debugger;
      // Navigates to the room adding the name of the room to the url
      nav(`/room/${props.roomDetails.roomName}`);
       

    }

  return (
    <div className='roomDetails' style={{backgroundColor: props.roomDetails.roomColor, padding: '10px', margin: '5px'}} onClick={showRoomDetails}>
        
        <h2>{props.roomDetails.roomName}</h2>
        <h2>{props.roomDetails.roomType}</h2>
      
    </div>

  )



            
}

export default Room
