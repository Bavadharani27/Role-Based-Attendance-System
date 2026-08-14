import Navbar from "../../components/Navbar";
import ProfileCard from "../../components/ProfileCard";
import StudentProfile from "../student/StudentProfile";

const TeacherProfile = () => {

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

export default TeacherProfile;