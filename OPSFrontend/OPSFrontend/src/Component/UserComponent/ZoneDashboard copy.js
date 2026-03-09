import React, { useState, useEffect } from 'react';
import axios from 'axios';
import "bootstrap/dist/css/bootstrap.min.css";
//import { ToastContainer, toast } from 'react-toastify';

const ZoneDashboard1 = () => {

  const [zones, setZones] = useState([]);
  const [zoneSlots, setZoneSlots] = useState({});
  const [selectedZoneId, setSelectedZoneId] = useState(null);
  const [selectedZoneName, setSelectedZoneName] = useState(null);
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [selectedSlotName, setSelectedSlotName] = useState('No slot selected');

  useEffect(() => {
    const area = localStorage.getItem('areaId');
    axios.get(`http://localhost:7070/user/getarea/${area}`)
      .then(response => {
        setZones(response.data);
        const slots = {};
        response.data.forEach(zone => {
          slots[zone.zoneId] = zone.slots;
        });
        setZoneSlots(slots);
      })
      .catch(error => {
        console.error(error);
      });
  }, []);

  const handleZoneClick = (zoneId, zoneName) => {
    setSelectedZoneId(zoneId);
    setSelectedZoneName(zoneName);
    setSelectedSlotId(null);
    setSelectedSlotName('No slot selected');
  }

  const handleSlotClick = (slotId, slotName) => {
    setSelectedSlotId(slotId);
    setSelectedSlotName(slotName);
  }

  const BookButton = () => {
    if (selectedSlotId === null || selectedZoneId === null) {
      // toast.error("Please select zone and slot Id", {
      //   autoClose: 5000, // Set the time (in milliseconds) for the message to be displayed
      //   position: toast.POSITION.TOP_CENTER // Set the position of the message
      // })

      alert("Please select zone and slot Id");
    }
    else {
      localStorage.setItem("slotId", selectedSlotId);
      localStorage.setItem("slotName", selectedSlotId);
      localStorage.setItem("zoneId", selectedZoneId);
      localStorage.setItem("zoneName", selectedZoneName);
      window.location.href = "/CarDashboard";
    }
  }

  const slotStyle = {
    // display: 'flex',
    display: 'inline-block',
    justifyContent: 'center',
    alignItems: 'center',
    width: '80px',
    height: '40px',
    margin: '2px',
    borderRadius: '2px',
    cursor: 'pointer',
    boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.25)',
  };

  const availableSlotStyle = {
    ...slotStyle,
    backgroundColor: 'green'
  };

  const occupiedSlotStyle = {
    ...slotStyle,
    backgroundColor: 'red'
  };

  return (
    <div>
      {zones.map(zone => (
        <div key={zone.zoneId}>
          <button onClick={() => handleZoneClick(zone.zoneId, zone.zoneArea)}>{zone.zoneArea}</button>
          {selectedZoneId === zone.zoneId && (
            <div>
              <p>Total Slots: {zone.totalSlots}</p>
              <p>Available Slots: {zone.availSlots}</p>
              <div>
                {zoneSlots[zone.zoneId].map(slot => (
                  <div
                    key={slot.slotId}
                    style={slot.occupied ? occupiedSlotStyle : availableSlotStyle}
                    onClick={() => handleSlotClick(slot.slotId, slot.slotName)}
                  >
                    {slot.slotName}
                  </div>
                ))}
              </div>
              {/* <p>Selected Slot: {selectedSlotId}</p> */}
              <p>Selected Slot: {selectedSlotName}</p>
            </div>
          )}
        </div>
      ))}
      <div>
        <button className="btn btn-primary" onClick={BookButton}>Book</button>
      </div>
      {/* <ToastContainer /> */}
    </div>
  );
};

export default ZoneDashboard1;
