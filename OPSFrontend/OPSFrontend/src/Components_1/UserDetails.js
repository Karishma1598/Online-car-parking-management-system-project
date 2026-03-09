import React, { useState, useEffect } from 'react';
import { Table, Button} from 'react-bootstrap';
import Axios from 'axios';
import img1 from '../images/cb2f.jpg';
import 'bootstrap/dist/css/bootstrap.min.css';




const UserDetails = () => {
  const [users, setUsers] = useState([]);

  const handleDelete = async (id) => {
    try {
      await Axios.delete(`http://localhost:8080/admin/user/${id}`);
      setUsers(users.filter((user) => user.userId !== id));
    } catch (error) {
      console.log(error);
    }
  };

  
  useEffect(()=>{
    const getUsers = async() => {
        try{
            const response = await Axios.get("http://localhost:8080/admin/user");
            setUsers(response.data);

        }catch(error){
            console.log(error);
        }
    };
    getUsers();
}, []);
 
  return (

      
<>
<div
      style={{
        backgroundImage: `url(${img1})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        opacity:'0.8',
      }}
    >

    {/* <div>
      <img src={img1} alt='Myimage' className="img-fluid"/> */}
    

    <div className="container">
      <h2>User Details</h2>

      

      
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>User ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Mobile No</th>
            <th>Email</th>                
            <th>Delete</th>
            

          </tr>
          
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.userId}>
              <td>{user.userId}</td>
              <td>{user.firstName}</td>
              <td>{user.lastName}</td>
              <td>{user.mobileNo}</td>
              <td>{user.email}</td>
              <td>
               
                <Button
                  variant="danger"
                  onClick={() => handleDelete(user.userId)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      

       </div>
       </div>
       {/* </div> */}

       </>

  );

 }

 export default UserDetails;
