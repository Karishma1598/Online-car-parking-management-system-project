import React, { useState, useEffect } from 'react';
import { Table } from 'react-bootstrap';
import Axios from 'axios';

const FeedbackDetails=()=>{
    const [feedback, setFeedback] = useState([]);


    useEffect(()=>{
      const getFeedback = async() => {
          try{
              const response = await Axios.get("http://localhost:8080/admin/feedback");
              setFeedback(response.data);
  
          }catch(error){
              console.log(error);
          }
      };
      getFeedback();
  }, []);
    

      return (
        <div className="container">
          <h2>Feedback Details</h2>
          
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Feedback ID</th>
                <th>Feedback</th>
              </tr>
            </thead>         
            <tbody>
              {feedback.map((feedback) => (
                <tr key={feedback.feedId}>
                  <td>{feedback.feedId}</td>
                  <td>{feedback.userFeedback}</td>                 
                </tr>
              ))}
            </tbody>
          </Table>
         
           </div>
    
      );

}

export default FeedbackDetails;