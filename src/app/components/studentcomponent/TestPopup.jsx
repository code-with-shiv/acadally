"use client";
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import B2cSubscriptionPopup from "./modal/B2cSubscriptionPopup";
import SettingsPopup from "./modal/SettingsPopup";
import PlanConfirmPopup from "./modal/PlanConfirmPopup";
import UpgradePlanPopup from "./modal/UpgradePlanPopup";
import B2bUpgradePopup from "./modal/B2bUpgradePopup";
import B2bUpgradeCurrentPopup from "./modal/B2bUpgradeCurrentPopop";
import EliteSmartProUpgradePopup from "./modal/EliteSmartProUpgradePopup";






const TestPopup = () => {
  const [activePopup, setActivePopup] = useState(null);

  const openPopup = (popupType) => {
    setActivePopup(popupType);
  };

  const closePopup = () => {
    setActivePopup(null);
  };
  
  return (
    <div className="raiseAticket">
      <div className="profile-back-arrow">
        <h4>Test Popup Demo</h4>
      </div>

      <div className="feedback-classes-section">
        <div className="popup-buttons-container" style={{ padding: '20px' }}>
          <h5 style={{ marginBottom: '20px' }}>Click any button to open different popups:</h5>
          
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary"
              onClick={() => openPopup('b2csubscription')}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#007bff',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Open Subscription Popup
            </button>

            <button
              className="btn btn-success"
              onClick={() => openPopup('settings')}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#28a745',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Open Settings Popup
            </button>

            <button
              className="btn btn-warning"
              onClick={() => openPopup('confirmplan')}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#ffc107',
                color: 'black',
                cursor: 'pointer'
              }}
            >
              Open Confirm Plan Popup
            </button>

            <button
              className="btn btn-warning"
              onClick={() => openPopup('upgrade')}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: 'red',
                color: 'black',
                cursor: 'pointer'
              }}
            >
              Open Upgrader Popup
            </button>



            <button
              className="btn btn-warning"
              onClick={() => openPopup('b2bupgrade')}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: 'pink',
                color: 'black',
                cursor: 'pointer'
              }}
            >
              B2B Upgrader Popup
            </button>





            <button
              className="btn btn-warning"
              onClick={() => openPopup('b2bupgradecurrent')}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: 'orange',
                color: 'black',
                cursor: 'pointer'
              }}
            >
              B2B Upgrader Current Popup
            </button>









            <button
              className="btn btn-warning"
              onClick={() => openPopup('elitesmartproupgrade')}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: 'green',
                color: 'black',
                cursor: 'pointer'
              }}
            >
              Elite Upgrader Popup
            </button>








          </div>

          
        </div>
      </div>

      {/* Render active popup */}
      {activePopup === 'b2csubscription' && <B2cSubscriptionPopup onClose={closePopup} />}
      {activePopup === 'settings' && <SettingsPopup onClose={closePopup} />}
      {activePopup === 'confirmplan' && <PlanConfirmPopup onClose={closePopup} />}
      {activePopup === 'upgrade' && <UpgradePlanPopup onClose={closePopup} />}
      {activePopup === 'b2bupgrade' && <B2bUpgradePopup onClose={closePopup} />}
      {activePopup === 'b2bupgradecurrent' && <B2bUpgradeCurrentPopup onClose={closePopup} />}
      {activePopup === 'elitesmartproupgrade' && <EliteSmartProUpgradePopup onClose={closePopup} />}







    </div>
  );
};

export default TestPopup;