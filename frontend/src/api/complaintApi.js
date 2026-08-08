import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

export const analyzeComplaint = async (file) => {
  const formData = new FormData();

  formData.append("file", file);



  const response = await API.post("/analyze", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const saveComplaint = async (complaint) => {
  const response = await API.post("/complaints", complaint);
  return response.data;
};