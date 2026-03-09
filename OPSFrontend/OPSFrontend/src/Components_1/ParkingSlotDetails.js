import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form } from 'react-bootstrap';
import Axios from 'axios';

import { useNavigate } from 'react-router-dom';


const ParkingSlotDetails = () => {
  const [slots, setSlots] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editedSlot, setEditedSlot] = useState(null);

  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/addslot');
  };

  const handleDelete = async (id) => {
    try {
      await Axios.delete(`http://localhost:8080/parkingslot/slot/${id}`);
      setSlots(slots.filter((slot) => slot.slotId !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (slot) => {
    setEditedSlot(slot);
    setShowModal(true);
  };

  const handleSave = async () => {
    await Axios.put(`http://localhost:8080/parkingarea/area/${editedSlot.slotId}`, editedSlot);
    setSlots(slots.map(slot => slot.slotId === editedSlot.slotId ? editedSlot : slot));
    setShowModal(false);
  };

  const handleCancel = () => {
    setSlots(null);
    setShowModal(false);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setEditedSlot({...editedSlot, [name]: value });
  };


  useEffect(()=>{
    const getSlot = async() => {
        try{
            const response = await Axios.get("http://localhost:8080/parkingslot/slot");
            setSlots(response.data);
        }catch(error){
            console.log(error);
        }
    };
    getSlot();
}, []);
  

  return (
    <div className="container">
      <h2>Parking Slot Details</h2>

    <div>
      <button className='btn btn-info' onClick={handleClick}>
        Add
      </button>
    </div>
      
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Slot Id</th>
            <th>Slot Name</th>
            <th>Is Occupied</th>
            
            <th>Delete</th>
          </tr>
          
        </thead>
        <tbody>
          {slots.map((slot) => (
            <tr key={slot.slotId}>
              <td>{slot.slotId}</td>
              <td>{slot.slotName}</td>
              <td>{slot.occupied}</td>

              <td>
              <Button
                  variant="danger"
                   onClick={() => handleDelete(slot.slotId)}
                >
                  Delete
                </Button>
              </td>
      
            </tr>
          ))}
        </tbody>
      </Table>

      {/* <Modal show={showModal} onHide={handleCancel}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Slot Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="formBasicAreaName">
              <Form.Label>Area Name</Form.Label>
              <Form.Control type="text" placeholder="Enter area name" name="areaName" value={editedSlot?.slotName || ''} onChange={handleInputChange} />
            </Form.Group>

            <Form.Group controlId="formBasicTotalSlot">
              <Form.Label>Total Slots</Form.Label>
              <Form.Control type="text" placeholder="Enter total slot" name="totalSlots" value={editedSlot?.slotName || ''} onChange={handleInputChange} />
            </Form.Group>

            <Form.Group controlId="formBasicRate">
              <Form.Label>Rate</Form.Label>
              <Form.Control type="text" placeholder="Enter new rate" name="rate" value={editedSlot?.rate || ''} onChange={handleInputChange} />
            </Form.Group>

            
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCancel}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>Save</Button>
        </Modal.Footer>
      </Modal> */}
      

       </div>

  );

 }

 export default ParkingSlotDetails;
