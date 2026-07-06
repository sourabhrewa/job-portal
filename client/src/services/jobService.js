import api from "./api";

export const getAllJobs = async () => {
  const response = await api.get("/jobs");
  return response.data;
};

export const getJobById = async (id) => {
  const response = await api.get(`/jobs/${id}`);
  return response.data;
};

export const applyJob = async (jobId, formData) => {
  const token = localStorage.getItem("token");

  const response = await api.post(
    `/applications/${jobId}`,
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

export const getMyJobs = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/jobs/my", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const deleteJob = async (id) => {
  const token = localStorage.getItem("token");

  const response = await api.delete(`/jobs/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const updateJob = async (id, formData) => {
  const token = localStorage.getItem("token");

  const response = await api.put(
    `/jobs/${id}`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const createJob = async (formData) => {
  const token = localStorage.getItem("token");

  const response = await api.post(
    "/jobs",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const getDashboardStats = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/jobs/dashboard-stats",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};