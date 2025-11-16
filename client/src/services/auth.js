import axiosInstance from "./axiosInstance";

const login = async (data) => {
  const res = await axiosInstance.post("/auth/login", data, {
    withCredentials: true,
  });
  return res;
};

const register = async (data) => {
  // ensure role is set and do NOT transform hasPassword here — expect the form to send `password`
  data.role = data.role || "user";
  const res = await axiosInstance.post("/auth/register", data);
  return res;
};

const checkLogin = async () => {
  try {
    const res = await axiosInstance.get("/auth/check", {
      withCredentials: true,
    });
    if (res.data.loggedIn) return true;
  } catch {
    localStorage.setItem("isAdmin", false);
    return false;
  }
};

const logOut = async () => {
  try {
    localStorage.setItem("isAdmin", false);
    const res = await axiosInstance.post(
      "/auth/logout",
      {},
      { withCredentials: true }
    );
    return res;
  } catch {
    return false;
  }
};

export { login, register, checkLogin, logOut };







