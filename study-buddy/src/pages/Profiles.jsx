import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { profilesAPI, authAPI } from "../services/api";

export default function Profiles() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const profileFileInputRef = useRef(null);
  const groupsFileInputRef = useRef(null);
  const usersFileInputRef = useRef(null);

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    try {
      const data = await profilesAPI.getAll();
      setProfiles(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error loading profiles:', err);
      setProfiles([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteProfile = async (id) => {
    if (!confirm("Are you sure you want to delete this profile?")) return;
    try {
      await profilesAPI.delete(id);
      setProfiles(profiles.filter((p) => p._id !== id));
    } catch (err) {
      console.error('Error deleting profile:', err);
    }
  };

  const handleExportProfiles = async () => {
    try {
      const data = await profilesAPI.getAll();
      const dataStr = JSON.stringify(data, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      
      const exportFileDefaultName = 'profiles.json';
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    } catch (error) {
      console.error('Error exporting profiles:', error);
      alert('Failed to export profiles');
    }
  };

  const handleImportProfilesClick = () => {
    profileFileInputRef.current.click();
  };

  const handleFileImportProfiles = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const importedProfiles = JSON.parse(e.target.result);
          // Import each profile via API
          for (const profile of importedProfiles) {
            await profilesAPI.create(profile);
          }
          await loadProfiles(); // Reload profiles
          alert('Profiles imported successfully!');
        } catch (error) {
          console.error('Error importing profiles:', error);
          alert('Failed to import profiles. Please check the JSON file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleExportGroups = () => {
    // For now, just show that groups export is not implemented
    alert('Groups export not yet implemented');
  };

  const handleImportGroupsClick = () => {
    groupsFileInputRef.current.click();
  };

  const handleFileImportGroups = (event) => {
    // For now, just show that groups import is not implemented
    alert('Groups import not yet implemented');
  };

  const handleExportUsers = () => {
    // For now, just show that users export is not implemented
    alert('Users export not yet implemented');
  };

  const handleImportUsersClick = () => {
    usersFileInputRef.current.click();
  };

  const handleFileImportUsers = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const importedUsers = JSON.parse(e.target.result);
          // Note: User import is complex as it involves passwords
          // For now, just show a message
          alert('User import requires special handling due to password security. Please use the signup form instead.');
        } catch (error) {
          console.error('Error importing users:', error);
          alert('Failed to import users. Please check the JSON file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  if (profiles.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Profiles Yet</h2>
          <p className="text-gray-600 mb-6">Create your first profile to get started!</p>
          <Link
            to="/profiles/new"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
          >
            Create Profile
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 grid md:grid-cols-2 gap-4">
      {profiles.map((p) => (
        <div key={p._id} className="bg-white p-4 rounded shadow">
          <h2 className="font-bold text-xl">{p.name}</h2>
          <p className="text-sm">Subjects: {p.subjects.join(", ")}</p>
          <div className="mt-3 flex gap-3">
<Link to={`/profiles/edit/${p._id}`} className="text-blue-600">Edit</Link>
<button onClick={() => deleteProfile(p._id)} className="text-red-600">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}