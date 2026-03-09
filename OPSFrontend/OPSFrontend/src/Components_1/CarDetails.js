import React, { useState, useEffect } from 'react';
import { Table } from 'react-bootstrap';
import Axios from 'axios';

const CarDetails = () => {
  const [cars, setCar] = useState([]);

  

  
  useEffect(()=>{
    const getCars = async() => {
        try{
            const response = await Axios.get("http://localhost:8080/base/cardetails");
            setCar(response.data);

        }catch(error){
            console.log(error);
        }
    };
    getCars();
}, []);
  

  return (
    <div className="container">
      <h2>Car Details</h2>
      
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Car Id</th>
            <th>Car Type</th>
            <th>Car No</th>
            

          </tr>
          
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr key={car.carId}>
              <td>{car.carId}</td>
              <td>{car.carType}</td>
              <td>{car.carNo}</td>
              
              
            </tr>
          ))}
        </tbody>
      </Table>
      

       </div>

  );

 }

 export default CarDetails;
