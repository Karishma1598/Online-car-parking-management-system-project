import React, { useEffect, useState } from 'react';
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import backgroundImage from '../../images/pk1.jpg';


function UserDashboard() {
  var [selectedArea, setSelectedArea] = useState('Select Area');
  var [area, setArea] = useState([]);
  var [message, setMessage] = useState('Welcome to ParkVilla');

  var handlePhaseChange = (event) => {
    const selectedValue = event.target.value;
    const selectedAreaObject = area.find(area => area.areaName === selectedValue);
    localStorage.setItem("areaId", selectedAreaObject.areaId);
    localStorage.setItem("areaName", selectedAreaObject.areaName);
    localStorage.setItem("areaRate", selectedAreaObject.rate)
    setSelectedArea(selectedArea);
    setMessage(`Parking Charges at ${selectedAreaObject.areaName} is ${selectedAreaObject.rate}`);
    setSelectedArea(selectedValue);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get('http://localhost:8080/user/showarea', 
    {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then(response => {
        setArea(response.data);
      })
      .catch(error => {
        console.error(error);
      })
  }, []);

  var ParkingDetailsButton = () => {
    <Link to="/parkingDetails"></Link>
  }

  var userDetailsbutton = ()=>
  {
<Link to="/UpdateUser"></Link>
  }

  var BookButton = () => {
    window.location.href = "selectTime";
  }

  return (
    <div  style={{ 
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh'
    }}>
      {/* Dropdown on upper left corner */}
      <div style={{ position: 'absolute', top: 40, left: 80 }}>
        <select
          value={selectedArea}
          onChange={handlePhaseChange}
        >
          <option value="">{selectedArea}</option>
          {area.map((option) => (
            <option key={option.areaId} value={option.areaName}>
              {option.areaName}
            </option>
          ))}
        </select>
      </div>

      {/* Button on upper right corner */}
      <div style={{ position: 'absolute', top: 40, right: 100 }}>
  <button className='btn btn-primary' style={{ height: 50, width: 150 }} onClick={ParkingDetailsButton}>Parking Details</button>
</div>

<div style={{ position: 'absolute', top: 100, right: 100 }}>
  <button className='btn btn-info' style={{ height: 50, width: 150 }} onClick={userDetailsbutton}>Your Details</button>
</div>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 50 }}>
        <p className="text-center font-weight-bold">{message}</p>
        `  </div>

      {/* Two buttons below the image */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 50 }}>
        <button style={{ height: 40, width: 100 }}>Services</button>
        <button style={{ height: 40, width: 100, marginLeft: 50 }} onClick={BookButton}>Book</button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 90 }}>
        <img src="https://via.placeholder.com/300x300" alt="placeholder" style={{ height: 30, width: 30, marginRight: 25 }} />
        <img src="https://via.placeholder.com/300x300" alt="placeholder" style={{ height: 30, width: 30, marginRight: 25 }} />
        <img src="https://via.placeholder.com/300x300" alt="placeholder" style={{ height: 30, width: 30 }} />
      </div>
    </div>

  );
}

export default UserDashboard;