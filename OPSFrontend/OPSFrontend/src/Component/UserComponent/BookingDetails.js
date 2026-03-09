// import "bootstrap/dist/css/bootstrap.min.css";
// import './bookingDetails.css'


// function BookingDetails() {

//   const areaName = localStorage.getItem("areaName");
//   const zoneName = localStorage.getItem("zoneName");
//   const slotName = localStorage.getItem("slotName");
//   const carNo = localStorage.getItem("carNo");
//   const fromDate = localStorage.getItem("carNo");
//   const fromTime = localStorage.getItem("carNo");
//   const toDate = localStorage.getItem("carNo");
//   const toTime = localStorage.getItem("carNo");
//   const rate = localStorage.getItem("areaRate");


//   const fromDateTime = new Date(`${fromDate}T${fromTime}`);
//   const toDateTime = new Date(`${toDate}T${toTime}`);
//   const timeDiffInMs = toDateTime.getTime() - fromDateTime.getTime();
//   const timeDiffInHours = timeDiffInMs / 3600000;

//   const totalAmt = timeDiffInHours * rate;


//   var onButtonClick = () => {
//     localStorage.setItem('totalAmt', totalAmt);
//     console.log("Button Clicked");
//   }
//     ;
//   return (
//     <div>
//       <div className="image-with-text-container">
//         <img src="" alt="AreaName" />
//         <div className="text-overlay">
//           {areaName}
//         </div>
//       </div>
//       <div className="image-with-text-container">
//         <img src="" alt="ZoneName" />
//         <div className="text-overlay">
//           {zoneName}
//         </div>
//       </div>
//       <div className="image-with-text-container">
//         <img src="" alt="SlotName" />
//         <div className="text-overlay">
//           {slotName}
//         </div>
//       </div>
//       <div className="image-with-text-container">
//         <img src="" alt="Time" />
//         <div className="text-overlay">
//           {timeDiffInHours}
//         </div>
//       </div>
//       <div className="image-with-text-container">
//         <img src="" alt="Rate" />
//         <div className="text-overlay">
//           {rate}
//         </div>
//       </div>
//       <div className="image-with-text-container">
//         <img src="" alt="Car no" />
//         <div className="text-overlay">
//           {carNo}
//         </div>
//       </div>
//       <div className="image-with-text-container">
//         <img src="" alt="Total amount" />
//         <div className="text-overlay">
//           {totalAmt}
//         </div>
//       </div>

//       <button className="btn btn-primary" onClick={onButtonClick}>Confirm Payment</button>
//     </div>
//   );
// }

// export default BookingDetails;

import "bootstrap/dist/css/bootstrap.min.css";
import "./bookingDetails.css";
import backgroundImage from '../../images/pk2.jpeg'; 


function BookingDetails() {

  const areaName = localStorage.getItem("areaName");
  const zoneName = localStorage.getItem("zoneName");
  const slotName = localStorage.getItem("slotName");
  const carNo = localStorage.getItem("carNo");
  const fromDate = localStorage.getItem("parkingFromDate");
  const fromTime = localStorage.getItem("parkingFromTime");
  const toDate = localStorage.getItem("parkingToDate");
  const toTime = localStorage.getItem("parkingToTime");
  const rate = localStorage.getItem("areaRate");

  const fromDateTime = new Date(`${fromDate}T${fromTime}`);
  const toDateTime = new Date(`${toDate}T${toTime}`);
  const timeDiffInMs = toDateTime.getTime() - fromDateTime.getTime();
  const timeDiffInHours = timeDiffInMs / 3600000;

  const totalAmt = timeDiffInHours * rate;


  var onButtonClick = () => {
    localStorage.setItem('totalAmt', totalAmt);
    console.log("Button Clicked");
  };

  return (


    <div style={{ 
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.5)" 
    }}>
<div className="style">
      <table className="table-bordered">
        <tbody>
          <tr>
            <td>Area Name</td>
            <td>{areaName}</td>
          </tr>
          <tr>
            <td>Zone Name</td>
            <td>{zoneName}</td>
          </tr>
          <tr>
            <td>Slot Name</td>
            <td>{slotName}</td>
          </tr>
          <tr>
            <td>Duration (in hours)</td>
            <td>{timeDiffInHours}</td>
          </tr>
          <tr>
            <td>Rate</td>
            <td>{rate}</td>
          </tr>
          <tr>
            <td>Car Number</td>
            <td>{carNo}</td>
          </tr>
          <tr>
            <td>Total Amount</td>
            <td>{totalAmt}</td>
          </tr>
        </tbody>
      </table>
      <div className="text-center mt-3">
        <button className="btn btn-primary" onClick={onButtonClick}>
          Confirm Payment
        </button>
      </div>
    </div>
    </div>
  );
}

export default BookingDetails;
