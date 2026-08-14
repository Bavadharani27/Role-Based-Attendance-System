import Navbar from "../../components/Navbar";
import ProfileCard from "../../components/ProfileCard";
import "../../styles/profile.css";

const HMProfile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
      <>
  <Navbar/>
    <div className="profile-page">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>View and update your profile</p>
      </div>
 <ProfileCard />
    </div>
    </>
  );
};

export default HMProfile;