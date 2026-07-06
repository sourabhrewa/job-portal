import api from "./api";

export const getApplicantsByJob = async (jobId) => {
  const token = localStorage.getItem("token");

  const response = await api.get(`/applications/job/${jobId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const getMyApplications = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/applications/my", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};


export const updateApplicationStatus = async (id, status) => {
  const token = localStorage.getItem("token");

  const response = await api.put(
    `/applications/status/${id}`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};