import axios, { AxiosInstance, AxiosResponse } from "axios";

export class APIClient {
    private client: AxiosInstance;

    constructor(baseURL: string = "", timeout: number = 10000) {
        this.client = axios.create({
            baseURL,
            timeout,
            headers: {
                "User-Agent": "devtool-cli/1.0.0",
                Accept: "application/json",
            },
        });
    }

    async get<T = any>(url: string): Promise<T> {
        try {
            const response: AxiosResponse<T> = await this.client.get(url);
            return response.data;
        } catch (error: any) {
            if (error.response) {
                throw new Error(
                    `API Error ${error.response.status}: ${error.response.statusText}`
                );
            } else if (error.request) {
                throw new Error("No response from server. Check your internet connection.");
            } else {
                throw new Error(`Request failed: ${error.message}`);
            }
        }
    }

    async getText(url: string): Promise<string> {
        try {
            const response = await this.client.get(url, {
                headers: { Accept: "text/plain" },
            });
            return response.data;
        } catch (error: any) {
            if (error.response) {
                throw new Error(
                    `API Error ${error.response.status}: ${error.response.statusText}`
                );
            }
            throw new Error(`Request failed: ${error.message}`);
        }
    }
}
