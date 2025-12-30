import axios from "axios";

const api = axios.create({
    baseURL: "https://vaultmind-backend-production-df28.up.railway.app/"
   
});



export default api;
