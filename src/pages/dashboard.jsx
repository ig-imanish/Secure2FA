import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DisplayCards from "../components/DisplayCards";
import PinReqMessage from "../components/PinReqMessage";
import Footer from "../components/Footer";

import { SkeletonDashboard } from "../components/Skeleton";
// import { userAPI } from "../services/api";

function Dashboard() {
  const [sidebarActive, setSidebarActive] = useState(false);
  const [showCards, setShowCards] = useState(false);
  const [enteredPin, setEnteredPin] = useState("");

  const handlePinVerified = (pin) => {
    setEnteredPin(pin);
    setShowCards(true);
  };

  const toggleSidebar = () => {
    setSidebarActive(!sidebarActive);
  };

  // useEffect(() => {
  //   checkVerificationStatus();
  // }, []);

  // const checkVerificationStatus = async () => {
  //   try {
  //     const userInfo = await userAPI.getCurrentUser();
  //     setVerificationStatus({ isVerified: userInfo.verified || false });
  //   } catch (err) {
  //     console.error("Failed to check verification status:", err);
  //     setVerificationStatus({ isVerified: false });
  //   }
  // };

  // const handleVerificationUpdate = (isVerified) => {
  //   setVerificationStatus((prev) => ({ ...prev, isVerified }));
  // };

  return (
    <>
      {sidebarActive && (
        <div className="backdrop" onClick={toggleSidebar}></div>
      )}
      <Sidebar isActive={sidebarActive} />
      <div className="main">
        <Navbar toggleSidebar={toggleSidebar} />

        <div className="content">
          <h1>Dashboard</h1>
          <p>Welcome to your dashboard!</p>
          {!showCards ? (
            <PinReqMessage onPinVerified={handlePinVerified} />
          ) : (
            <div>
              <DisplayCards enteredPin={enteredPin} />
            </div>
          )}
        </div>
        <Footer />
      </div>
    </>
  );
}

export default Dashboard;
