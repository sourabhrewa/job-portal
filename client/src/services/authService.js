import api from "./api";

export const getProfile = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const updateProfile = async (formData) => {
  const token = localStorage.getItem("token");

  const response = await api.put(
    "/auth/profile",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};