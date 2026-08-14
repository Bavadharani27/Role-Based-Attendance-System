import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import "../styles/profile.css";

const ProfileCard = () => {
  const { user, token, login } = useAuth();

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(
    user?.profileImage
      ? `http://localhost:5000${user.profileImage}`
      : "/default-profile.png"
  );

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setError("");
    setMessage("");
  };

  const handleUpload = async () => {
    if (!image) {
      setError("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("profileImage", image);

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await axios.post(
        `http://localhost:5000/api/users/profile-image`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const updatedUser = response.data.user;

      login({
        token,
        user: updatedUser
      });

      setMessage("Profile image updated successfully");
      setImage(null);

    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to upload profile image"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-card">

      <div className="profile-image-section">

        <img
          src={preview}
          alt="Profile"
          className="profile-image"
          onError={(e) => {
            e.target.src = "/default-profile.png";
          }}
        />

        <label className="upload-label">
          Choose Image

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            hidden
          />
        </label>

        {image && (
          <button
            className="upload-button"
            onClick={handleUpload}
            disabled={loading}
          >
            {loading ? "Uploading..." : "Upload Image"}
          </button>
        )}

      </div>

      <div className="profile-details">

        <h2>{user?.name}</h2>

        <p>
          <strong>Email:</strong>{" "}
          {user?.email}
        </p>

        <p>
          <strong>Role:</strong>{" "}
          {user?.role}
        </p>

      </div>

      {message && (
        <div className="success-message">
          {message}
        </div>
      )}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

    </div>
  );
};

export default ProfileCard;