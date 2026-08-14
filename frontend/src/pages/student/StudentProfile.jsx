import Navbar from "../../components/Navbar";
import ProfileCard from "../../components/ProfileCard";
import "../../styles/dashboard.css";

const StudentProfile = () => {
  return (
   <>
<Navbar/>
      <div className="dashboard-header">
        <h1>My Profile</h1>
        <p>View and update your profile</p>
      </div>

      <ProfileCard />

    </>
  );
};

export default StudentProfile;