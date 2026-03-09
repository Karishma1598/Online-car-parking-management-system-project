import React, { useState } from 'react';
import login from '../../images/login.jpg';

function Home() {
  const [selectedPhase, setSelectedPhase] = useState('');

  const handlePhaseChange = (event) => {
    setSelectedPhase(event.target.value);
  };

  return (
    <div style={{ position: 'relative', height: '100vh' }}>

      {/* Image at the left upper corner */}
      <img src="https://via.placeholder.com/100x100" alt="placeholder" style={{ position: 'absolute', top: 10, left: 10, height: 75, width: 150 }} />

      {/* Login In icon */}
      <div style={{ position: 'absolute', top: 10, right: 10 }}>
        <a href="https://www.linkedin.com/login">
          <img src={login} alt="Login In" style={{ height: 50, width: 50 }} />
          <div style={{ textAlign: 'center' }}>Login In</div>
        </a>
      </div>

      {/* Sign In icon */}
      <div style={{ position: 'absolute', top: 100, right: 15 }}>
        <a href="https://www.example.com/signin">
          <img src="https://via.placeholder.com/50x50" alt="Sign In" style={{ height: 50, width: 50 }} />
          <div style={{ textAlign: 'center' }}>Sign In</div>
        </a>
      </div>

      {/* Help icon */}
      <div style={{ position: 'absolute', bottom: 40, left: 10 }}>
        <a href="https://www.example.com/signin">
          <img src="https://via.placeholder.com/50x50" alt="Sign In" style={{ height: 50, width: 50 }} />
          <div style={{ textAlign: 'center' }}>Help</div>
        </a>
      </div>

       {/* Contact us icon */}
       <div style={{ position: 'absolute', bottom: 120, left: 10 }}>
        <a href="https://www.example.com/signin">
          <img src="https://via.placeholder.com/50x50" alt="Sign In" style={{ height: 50, width: 50 }} />
          <div style={{ textAlign: 'center' }}>Contact us</div>
        </a>
      </div>

       {/* About us icon */}
       <div style={{ position: 'absolute', bottom: 200, left: 10 }}>
        <a href="https://www.example.com/signin">
          <img src="https://via.placeholder.com/50x50" alt="Sign In" style={{ height: 50, width: 50 }} />
          <div style={{ textAlign: 'center' }}>About us</div>
        </a>
      </div>

      {/* Image in the middle */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '75vh' }}>
        <img src="https://via.placeholder.com/500x500" alt="placeholder" style={{ height: 300, width: 700 }} />
      </div>

      {/* Yellow background DIV box */}
      <div style={{ backgroundColor: 'yellow', width: '400px', height: '25px', position: 'relative', margin: '0 auto', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '20px' }}>
        <div style={{ textAlign: 'center' }}>
          <h2>Follow us on</h2>
        </div>
      </div>

      {/* Four images with links */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 90, position: 'absolute', bottom: 20, left: 0, right: 0 }}>
        <a href="https://www.instagram.com/" style={{ marginRight: 30 }}>
          <img src="https://via.placeholder.com/300x300" alt="placeholder" style={{ height: 40, width: 40 }} />
        </a>
        <a href="https://www.whatsapp.com/" style={{ marginRight: 30 }}>
          <img src="https://via.placeholder.com/300x300" alt="placeholder" style={{ height: 40, width: 40 }} />
        </a>
        <a href="https://www.facebook.com/" style={{ marginRight: 30 }}>
          <img src="https://via.placeholder.com/300x300" alt="placeholder" style={{ height: 40, width: 40 }} />
        </a>
        <a href="https://twitter.com/">
          <img src="https://via.placeholder.com/300x300" alt="placeholder" style={{ height: 40, width: 40 }} />
        </a>
      </div>

    </div>
  );
}

export default Home;