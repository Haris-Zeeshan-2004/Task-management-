import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const AppContent = createContext();

export const AppProvider = ({ children }) => {
  const backendurl = import.meta.env.VITE_BACKEND_URL;

  const [isloggedin, setIsloggedin] = useState(false);
  const [userdata, setUserdata] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch user profile
  const fetchUserProfile = async () => {
    try {
      const { data } = await axios.get(`${backendurl}/api/auth/userprofile`, {
        withCredentials: true,
      });

      if (data.success && data.userprofile) {
        setUserdata(data.userprofile);
      } else {
        setUserdata(null);
      }
    } catch (err) {
      console.error(
        "Error fetching user profile:",
        err.response?.data || err.message
      );
      setUserdata(null);
    }
  };

  // 🔹 Check if user is authenticated
  const isauth = async () => {
    try {
      const { data } = await axios.get(`${backendurl}/api/auth/is-auth`, {
        withCredentials: true,
      });
      if (data.success) {
        setIsloggedin(true);
        await fetchUserProfile();
      } else {
        setIsloggedin(false);
        setUserdata(null);
      }
    } catch (error) {
      if (error.response?.status !== 401) {
        toast.error(error.response?.data?.message || error.message);
      }
      setIsloggedin(false);
      setUserdata(null);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Logout
  const logout = async () => {
    try {
      await axios.post(
        `${backendurl}/api/auth/logout`,
        {},
        { withCredentials: true }
      );
      setIsloggedin(false);
      setUserdata(null);
      toast.success("Logged out successfully");
      // ⚠️ Do NOT navigate here (context should not depend on Router)
      // Let your component handle redirection after calling logout()
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  // 🔹 Run auth check on mount
  useEffect(() => {
    isauth();
  }, []);

  // 🔹 Context value
  const value = {
    backendurl,
    isloggedin,
    setIsloggedin,
    userdata,
    setUserdata,
    fetchUserProfile,
    isauth,
    logout,
    loading,
  };

  return <AppContent.Provider value={value}>{children}</AppContent.Provider>;
};
