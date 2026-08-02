import axios from "axios";

const userAPI = axios.create({
  baseURL: "http://localhost:5000/api/users",
});

export default userAPI;