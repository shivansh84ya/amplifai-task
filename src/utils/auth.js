// utils/auth.js

export const signup = (email, password) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.some((u) => u.email === email)) {
    return { success: false, message: "User already exists!" };
  }

  users.push({ email, password });
  localStorage.setItem("users", JSON.stringify(users));
  return { success: true };
};

export const login = (email, password) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    return { success: true };
  }
  return { success: false, message: "Invalid credentials" };
};

export const logout = () => {
  localStorage.removeItem("loggedInUser");
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("loggedInUser");
};
