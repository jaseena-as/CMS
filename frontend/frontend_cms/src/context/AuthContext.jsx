import { createContext, useContext, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// Create context
const AuthContext = createContext();


// Hook to use auth
export const useAuth = () => useContext(AuthContext);


export const AuthProvider = ({ children }) => {
  

  // const [auth, setAuth] = useState({
  //   isAuthenticated: false,
  //   access: null,
  //   refresh: null,
  //   role: null,
  //   email: null,
  // });

  const [auth, setAuth] = useState({
  isAuthenticated: false,
  access: null,
  refresh: null,
  role: null,
  email: null,
});

const [loading, setLoading] = useState(true);

  
  // Load tokens from localStorage on mount
  // useEffect(() => {
  //   const storedAuth = localStorage.getItem("auth");
  //   if (storedAuth) {
  //     const parsed = JSON.parse(storedAuth);
  //     setAuth({ ...parsed, isAuthenticated: true });
  //   }
  // }, []);

  useEffect(() => {
  const storedAuth = localStorage.getItem("auth");
  if (storedAuth) {
    const parsed = JSON.parse(storedAuth);
    setAuth({ ...parsed, isAuthenticated: true });
  }
  setLoading(false); // ✅ important
}, []);

 
  // Login function
  const login = (data) => {
    // data: { success, access, refresh, role, email }
    if (data.success) {
      const authData = {
        access: data.access,
        refresh: data.refresh,
        role: data.role,
        email: data.email,
      };
      localStorage.setItem("auth", JSON.stringify(authData));
      setAuth({ ...authData, isAuthenticated: true });

    
      
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("auth");
    setAuth({
      isAuthenticated: false,
      access: null,
      refresh: null,
      role: null,
      email: null,
    });
  

   
  };

  const refreshAccessToken = async () => {
    const storedAuth = localStorage.getItem("auth");
    if (!storedAuth) return;

    const { refresh } = JSON.parse(storedAuth);
    try {
      const response = await api.post("/auth/refresh/", { refresh });
      const newAccess = response.data.access;
      const authData = JSON.parse(storedAuth);
      authData.access = newAccess;
      localStorage.setItem("auth", JSON.stringify(authData));
      setAuth((prev) => ({ ...prev, access: newAccess }));
    } catch (err) {
      logout(); // refresh token invalid → force logout
    }
  };

  // const value = { auth, login, logout };
  const value = { auth, login, logout, loading };


  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
