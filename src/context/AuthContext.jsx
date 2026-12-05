import { useEffect, useState } from "react";
import AuthContextValue from "./AuthContextValue.js";
const CURRENT_USER_KEY = "bidzone-current-user";
const REGISTERED_USERS_KEY = "bidzone-registered-users";

function toSafeUser(userInformation) {
  return {
    id: userInformation.email.toLowerCase(),
    fullName: userInformation.fullName,
    email: userInformation.email,
  };
}

function toStoredUser(userInformation) {
  return {
    fullName: userInformation.fullName,
    email: userInformation.email,
  };
}

function isValidStoredUser(userInformation) {
  return (
    userInformation &&
    typeof userInformation === "object" &&
    !Array.isArray(userInformation) &&
    typeof userInformation.fullName === "string" &&
    userInformation.fullName.trim() &&
    typeof userInformation.email === "string" &&
    userInformation.email.trim()
  );
}

function getStoredRegisteredUsers() {
  try {
    const savedUsers = localStorage.getItem(REGISTERED_USERS_KEY);

    if (!savedUsers) {
      return [];
    }

    const parsedUsers = JSON.parse(savedUsers);
    if (!Array.isArray(parsedUsers)) {
      return [];
    }

    return parsedUsers.filter(isValidStoredUser).map(toSafeUser);
  } catch {
    return [];
  }
}

function getStoredCurrentUser() {
  try {
    const savedUser = localStorage.getItem(CURRENT_USER_KEY);

    if (!savedUser) {
      return null;
    }

    const parsedUser = JSON.parse(savedUser);
    if (!isValidStoredUser(parsedUser)) {
      return null;
    }

    return toSafeUser(parsedUser);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(getStoredCurrentUser);
  const [registeredUsers, setRegisteredUsers] = useState(getStoredRegisteredUsers);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(toStoredUser(currentUser)));
      } else {
        localStorage.removeItem(CURRENT_USER_KEY);
      }
    } catch {
      // The app can still work if storage is unavailable or full.
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(
        REGISTERED_USERS_KEY,
        JSON.stringify(registeredUsers.map(toStoredUser)),
      );
    } catch {
      // The app can still work if storage is unavailable or full.
    }
  }, [registeredUsers]);

  function login(userInformation) {
    setCurrentUser(toSafeUser(userInformation));
  }

  function logout() {
    try {
      localStorage.removeItem(CURRENT_USER_KEY);
    } catch {
      // The app can still log out if storage is unavailable.
    }
    setCurrentUser(null);
  }

  function signup(userInformation) {
    const email = userInformation.email.trim();
    const alreadyRegistered = registeredUsers.some(
      (user) => user.email.toLowerCase() === email.toLowerCase(),
    );

    if (alreadyRegistered) {
      return { success: false, reason: "duplicate-email" };
    }

    const newUser = {
      id: email.toLowerCase(),
      fullName: userInformation.fullName.trim(),
      email,
    };

    setRegisteredUsers((users) => [...users, newUser]);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  }

  const authValue = {
    currentUser,
    registeredUsers,
    login,
    logout,
    signup,
  };

  return (
    <AuthContextValue.Provider value={authValue}>
      {children}
    </AuthContextValue.Provider>
  );
}

