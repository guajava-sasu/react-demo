import axios from "axios"


const myaxios = axios.create({
  baseURL: "http://localhost:5004"
});

export default myaxios