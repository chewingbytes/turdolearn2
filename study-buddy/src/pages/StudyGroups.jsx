import { useEffect, useState } from "react";
import { studyGroupsAPI, matchesAPI } from "../services/api";

export default function StudyGroups() {
  const [groups, setGroups] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [groupsData, matchesData] = await Promise.all([
        studyGroupsAPI.getAll(),
        matchesAPI.getAll(),
      ]);
      setGroups(groupsData);
      setMatches(matchesData);
    } catch (err) {
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  const createGroup = async (match) => {
    try {
      await studyGroupsAPI.create({ matchId: match._id });
      loadData(); // Reload to show new group
    } catch (err) {
      console.error('Error creating group:', err);
    }
  };

  const deleteGroup = async (id) => {
    if (!confirm("Delete this study group?")) return;
    try {
      await studyGroupsAPI.delete(id);
      setGroups(groups.filter((g) => g._id !== id));
    } catch (err) {
      console.error('Error deleting group:', err);
    }
  };

  // Generate potential matches
  const potentialMatches = matches;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Study Groups</h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Existing Groups */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Study Groups</h2>
            {groups.length === 0 ? (
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-4xl mb-4">👥</div>
                <p className="text-gray-600">No study groups yet. Create one from matches!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {groups.map((group) => (
                  <div key={group._id} className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{group.name}</h3>
                    <p className="text-gray-600 mb-3">
                      Created: {new Date(group.createdAt).toLocaleDateString()}
                    </p>
                    <div className="mb-3">
                      <h4 className="font-semibold text-gray-700 mb-1">Members:</h4>
                      <p className="text-sm text-gray-600">
                        {group.members.map(m => m.name).join(', ')}
                      </p>
                    </div>
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-700 mb-1">Subjects:</h4>
                      <div className="flex flex-wrap gap-1">
                        {group.subjects.map((subject, index) => (
                          <span
                            key={index}
                            className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs"
                          >
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => deleteGroup(group._id)}
                      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
                    >
                      Delete Group
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Potential Matches */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Potential Study Partners</h2>
            {potentialMatches.length === 0 ? (
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-4xl mb-4">🔍</div>
                <p className="text-gray-600">Create more profiles to find matches!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {potentialMatches.map((match) => {
                  const isAlreadyGrouped = groups.some(g =>
                    g.members.some(m => m.profileId === match.profileA.id) &&
                    g.members.some(m => m.profileId === match.profileB.id)
                  );
                  return (
                    <div key={match._id} className="bg-white p-6 rounded-lg shadow-md">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-bold text-gray-800">
                          {match.profileA.name} & {match.profileB.name}
                        </h3>
                        {!isAlreadyGrouped && (
                          <button
                            onClick={() => createGroup(match)}
                            className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                          >
                            Create Group
                          </button>
                        )}
                      </div>
                      <p className="text-gray-600 mb-2">
                        {match.commonSubjects.length} common subject{match.commonSubjects.length !== 1 ? 's' : ''}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {match.commonSubjects.map((subject, index) => (
                          <span
                            key={index}
                            className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs"
                          >
                            {subject}
                          </span>
                        ))}
                      </div>
                      {isAlreadyGrouped && (
                        <p className="text-green-600 text-sm mt-2">Already in a study group</p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}