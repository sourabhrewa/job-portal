import { useEffect, useState } from "react";
import {
  getProfile,
  updateProfile,
} from "../services/authService";
import { toast } from "react-toastify";
import "../assets/Profile.css";

function Profile() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    skills: "",
    education: "",
    experience: "",
  });

  const [profileImage, setProfileImage] = useState(null);

  const [preview, setPreview] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {

      const data = await getProfile();

      setFormData({
        name: data.name || "",
        email: data.email || "",
        phone: data.phone || "",
        bio: data.bio || "",
        skills: data.skills || "",
        education: data.education || "",
        experience: data.experience || "",
      });

      if (data.profileImage) {
        setPreview(
          `http://localhost:5000/uploads/${data.profileImage}`
        );
      }

    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    setProfileImage(e.target.files[0]);

    setPreview(
      URL.createObjectURL(e.target.files[0])
    );
  };

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const data = new FormData();

      data.append("name", formData.name);
      data.append("phone", formData.phone);
      data.append("bio", formData.bio);
      data.append("skills", formData.skills);
      data.append("education", formData.education);
      data.append("experience", formData.experience);

      if (profileImage) {
        data.append("profileImage", profileImage);
      }

      const response = await updateProfile(data);

      toast.success(response.message);

      fetchProfile();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to update profile"
      );

    }
  };

    return (
    <div className="profile-page">

      <div className="container py-5">

        <div className="profile-card">

          <h2 className="mb-4 text-center">
            My Profile
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="text-center mb-4">

              <img
                src={
                  preview ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="Profile"
                className="profile-image"
              />

              <input
                type="file"
                className="form-control mt-3"
                accept="image/*"
                onChange={handleImage}
              />

            </div>

            <div className="row">

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Email
                </label>

                <input
                  type="email"
                  className="form-control"
                  value={formData.email}
                  readOnly
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Phone
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />

              </div>

                            <div className="col-12 mb-3">

                <label className="form-label">
                  Bio
                </label>

                <textarea
                  rows="3"
                  className="form-control"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Skills
                </label>

                <textarea
                  rows="3"
                  className="form-control"
                  name="skills"
                  placeholder="React, Node.js, MongoDB..."
                  value={formData.skills}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Education
                </label>

                <textarea
                  rows="3"
                  className="form-control"
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                />

              </div>

              <div className="col-12 mb-4">

                <label className="form-label">
                  Experience
                </label>

                <textarea
                  rows="3"
                  className="form-control"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                />

              </div>

            </div>

            <div className="text-center">

              <button
                type="submit"
                className="btn btn-primary px-5"
              >
                Save Changes
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Profile;