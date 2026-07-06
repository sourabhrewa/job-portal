import api from "./api";

export const scheduleInterview = async (formData) => {
  const token = localStorage.getItem("token");

  const response = await api.post(
    "/interviews/schedule",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const getCandidateInterviews = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/interviews/candidate",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const getRecruiterInterviews = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/interviews/recruiter",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};