import axios from "axios";

// simple wrapper around axios so we don't repeat error handling everywhere
export class APIClient {
    private baseURL: string;

    constructor(baseURL: string = "") {
        this.baseURL = baseURL;
    }

    async get<T = any>(path: string): Promise<T> {
        try {
            let res = await axios.get(this.baseURL + path, {
                timeout: 10000,
                headers: { "User-Agent": "devtool-cli/1.0.0" },
            });
            return res.data;
        } catch (err: any) {
            if (err.response) {
                throw new Error(`API error: ${err.response.status} ${err.response.statusText}`);
            }
            throw new Error("Network error — check your internet connection");
        }
    }
}
