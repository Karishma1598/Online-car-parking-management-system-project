import React, { useState, useEffect} from 'react';
import { Table } from 'react-bootstrap';
import Axios from 'axios';



const ParkingDetails = () => {
  const [parkingdetail, setDetails] = useState([]);

  
  useEffect(()=>{
    const getDetails = async() => {
        try{
            const response = await Axios.get("http://localhost:8080/base/parkingdetails");
            setDetails(response.data);

        }catch(error){
            console.log(error);
        }
    };
    getDetails();
}, []);

  return (
    <div className="container">
      <h2>Parking Details</h2>
      
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Details Id</th>
            <th>From Date</th>
            <th>To Date</th>
            <th>Payement Mode</th>
            <th>Total Amount</th>
            <th>Car Id</th> 
            <th>Area Id</th>
            <th>Slot Id</th>

          </tr>
          
        </thead>
        <tbody>
          {parkingdetail.map((parking) => (
            <tr key={parking.detailsId}>
              <td>{parking.detailsId}</td>
              <td>{parking.fromDate}</td>
              <td>{parking.toDate}</td>
              <td>{parking.paymentMode}</td>
              <td>{parking.totalAmt}</td>
              <td>{parking.carId}</td>
              <td>{parking.areaId}</td>
              <td>{parking.slotId}</td>
           
            </tr>
          ))}
        </tbody>
      </Table>
      

       </div>

  );

 }

 export default ParkingDetails;
