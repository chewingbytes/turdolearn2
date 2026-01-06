import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { profilesAPI } from "../services/api";

export default function ProfileForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [subjects, setSubjects] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      loadProfile();
    }
  }, [id]);

  const loadProfile = async () => {
    try {
      const profile = await profilesAPI.getById(id);
      setName(profile.name);
      setSubjects(profile.subjects.join(", "));
    } catch (err) {
      console.error('Error loading profile:', err);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!subjects.trim()) newErrors.subjects = "At least one subject is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const profileData = {
        name: name.trim(),
        subjects: subjects.split(",").map((s) => s.trim()).filter(s => s),
      };

      if (id) {
        await profilesAPI.update(id, profileData);
      } else {
        await profilesAPI.create(profileData);
      }
      navigate("/profiles");
    } catch (err) {
      console.error('Error saving profile:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {id ? "Edit Profile" : "Create New Profile"}
          </h2>
          <p className="text-gray-600 mt-2">
            {id ? "Update your study information" : "Share your academic interests"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subjects (comma separated)
            </label>
            <textarea
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none ${
                errors.subjects ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="e.g., Mathematics, Physics, Computer Science"
              rows="3"
              value={subjects}
              onChange={(e) => setSubjects(e.target.value)}
            />
            {errors.subjects && <p className="text-red-500 text-sm mt-1">{errors.subjects}</p>}
            <p className="text-gray-500 text-sm mt-1">
              Separate multiple subjects with commas
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
          >
            {loading ? 'Saving...' : (id ? "Update Profile" : "Create Profile")}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate("/profiles")}
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            ← Back to Profiles
          </button>
        </div>
      </div>
    </div>
  );
}