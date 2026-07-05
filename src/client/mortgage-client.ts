import axios from "axios";

const mortgageClient = axios.create({
  baseURL: "http://localhost:5173",
  timeout: 5000,
});

export default mortgageClient;
