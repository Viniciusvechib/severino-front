import axios from "axios";
import { QueryClient } from "@tanstack/react-query";

// export const URL = "http://localhost:8000";
export const URL = "https://severino-back.onrender.com";

export const AXIOS = axios.create({
    baseURL: URL
})

export const QUERYCLIENT = new QueryClient()