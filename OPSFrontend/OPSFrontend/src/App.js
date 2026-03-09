import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ParkingDetails from './Component/UserComponent/ParkingDetails';
import UserDashboard from './Component/UserComponent/UserDashboard';
import SelectTime from './Component/UserComponent/SelectTime';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserDashboard />} />
        <Route path="/ParkingDetails" element={<ParkingDetails />} />
        <Route path="/SelectTime" element={<SelectTime />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;