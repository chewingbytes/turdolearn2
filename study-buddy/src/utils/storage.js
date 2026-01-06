import initialProfiles from '../data/initialProfiles.json';
import initialUsers from '../data/users.json';
import initialStudyGroups from '../data/studyGroups.json';

export const getProfiles = () => {
  let profiles = JSON.parse(localStorage.getItem("profiles"));
  if (!profiles || profiles.length === 0) {
    profiles = initialProfiles;
    localStorage.setItem("profiles", JSON.stringify(profiles));
  }
  return profiles || [];
};

export const saveProfiles = (profiles) => {
  localStorage.setItem("profiles", JSON.stringify(profiles));
};

export const getStudyGroups = () => {
  let groups = JSON.parse(localStorage.getItem("studyGroups"));
  if (!groups) {
    groups = initialStudyGroups;
    localStorage.setItem("studyGroups", JSON.stringify(groups));
  }
  return groups || [];
};

export const saveStudyGroups = (groups) => {
  localStorage.setItem("studyGroups", JSON.stringify(groups));
};

export const getUsers = () => {
  const localUsers = JSON.parse(localStorage.getItem("users")) || [];
  const allUsers = [...initialUsers];
  localUsers.forEach(u => {
    if (!allUsers.find(a => a.id === u.id)) allUsers.push(u);
  });
  return allUsers;
};

export const saveUsers = (users) => {
  // Save only the new users to localStorage
  const newUsers = users.filter(u => !initialUsers.find(i => i.id === u.id));
  localStorage.setItem("users", JSON.stringify(newUsers));
};

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("currentUser"));
};

export const setCurrentUser = (user) => {
  localStorage.setItem("currentUser", JSON.stringify(user));
};

export const logout = () => {
  localStorage.removeItem("currentUser");
};

export const exportProfilesToJSON = () => {
  const profiles = getProfiles();
  const dataStr = JSON.stringify(profiles, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
  const exportFileDefaultName = 'study-buddy-profiles.json';
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
};

export const importProfilesFromJSON = (jsonData) => {
  try {
    const profiles = JSON.parse(jsonData);
    if (Array.isArray(profiles)) {
      saveProfiles(profiles);
      return true;
    }
  } catch (error) {
    console.error('Invalid JSON data', error);
  }
  return false;
};

export const exportStudyGroupsToJSON = () => {
  const groups = getStudyGroups();
  const dataStr = JSON.stringify(groups, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
  const exportFileDefaultName = 'study-buddy-study-groups.json';
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
};

export const importStudyGroupsFromJSON = (jsonData) => {
  try {
    const groups = JSON.parse(jsonData);
    if (Array.isArray(groups)) {
      saveStudyGroups(groups);
      return true;
    }
  } catch (error) {
    console.error('Invalid JSON data', error);
  }
  return false;
};

export const exportUsersToJSON = () => {
  const users = getUsers();
  const dataStr = JSON.stringify(users, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
  const exportFileDefaultName = 'study-buddy-users.json';
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
};

export const importUsersFromJSON = (jsonData) => {
  try {
    const users = JSON.parse(jsonData);
    if (Array.isArray(users)) {
      saveUsers(users);
      return true;
    }
  } catch (error) {
    console.error('Invalid JSON data', error);
  }
  return false;
};