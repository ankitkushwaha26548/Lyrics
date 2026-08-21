// src/utils/auth.js

export const isLoggedIn = () => {
    return !!sessionStorage.getItem("userId");
  };
  
  export const getUsername = () => {
    return sessionStorage.getItem("username");
  };
  
  export const setAuth = ({ userId, username }) => {
    sessionStorage.setItem("userId", userId);
    sessionStorage.setItem("username", username);
  
    // trigger reactive updates
    window.dispatchEvent(new Event("authChange"));
  };
  
  export const logout = () => {
    sessionStorage.removeItem("userId");
    sessionStorage.removeItem("username");
    localStorage.removeItem("token");
  
    // trigger reactive updates
    window.dispatchEvent(new Event("authChange"));
  };
  