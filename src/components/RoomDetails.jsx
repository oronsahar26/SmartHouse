import { useState } from 'react';
import { Link, redirect, useParams } from 'react-router-dom';

function RoomDetails({roomList, UpdateRoomPrductsFunc}) {
 
    const [productType, SetProductType] = useState('');
    const [isVisible, SetIsVisible] = useState(false);
 

    // Gets the room name from the params
    const   {roomName} = useParams();
    const   room = roomList.find(room =>(room.roomName === roomName));

    console.log(room);

     if (!room) {
        return <h1>Room Not Found</h1>;
    }
     
    const roomType = room.roomType;

    const productList = room.products || [];


    function HandleProductTypeSelection(e)
    {        
        SetProductType(e.target.value);
    }

    function ShowAddProductDiv()
    {
        SetIsVisible(true);
    }

    function AddProductToList()
    {

        if ( productType === 'Stereo' && productList.filter(item => item.productType === 'Stereo').length>0 )
        {
            alert('Adding more than one stero to a room is not allowed');
        }

        else if (productType === 'HeatWater' && roomType != 'BathRoom' )
        {
            alert('Adding HeatWater to room type bedised BathRoom is not allowed');
        }
        else if (productList.length === 5)
        {
            alert('Adding more than 5 products is not allowed');

        }
        else 
        {
            const newProduct = { productType: productType, productActivity: false };
            const updatedProductList = [...productList, newProduct];
            UpdateRoomPrductsFunc(roomName, updatedProductList);            
         }

         // Cleans the input field
        SetProductType('');

        SetIsVisible(false);
     }

     function ChangeActivity(index)
     {
        debugger;
        
        console.log(productList[index].productActivity);


        // First we create a new array of products with the exception
        const newProductList = productList.map((item, productIndex)=>
            {
                if (productIndex === index)
                {
                    return {...item, productActivity : !item.productActivity};
                }
                else
                {
                    return item;
                }
            
            }
        );

        UpdateRoomPrductsFunc(roomName, newProductList);


      }

  return (
    <div className='roomDetails'>
        <h2>Room Name: {roomName}</h2>
        <h2>Room Type: {roomType}</h2>
        <button id = 'addProductBtn' onClick={ShowAddProductDiv} style={{ display: !isVisible ? 'block' : 'none' }}>Add Product</button>

        <div className='listOfProducts'>
            {productList.map( (product, index) => 
            (
                <div style={{backgroundColor : product.productActivity ? 'green' : 'red' , padding: '10px', margin: '5px'}} onClick={()=>ChangeActivity(index)}>
                    <h2>{product.productType}</h2>
                    
                    
                </div>
            ))
            }

        </div>


        <div className='AddProductDiv' style={{ display: isVisible ? 'block' : 'none' }}>
            <select id='productTypeSelect' value={productType} onChange={HandleProductTypeSelection} >
                <option value="" disabled>Choose Product Type</option>
                <option value='AC'>AC</option>
                <option value='Stereo'>Stereo</option>
                <option value='Lamp'>Lamp</option>
                <option value='HeatWater'>HeatWater</option>
            </select>
            <button onClick={AddProductToList}>Add Product</button>
        </div>


        <Link to = '/'>Go to the house</Link>    

    </div>
  )
}

export default RoomDetails
