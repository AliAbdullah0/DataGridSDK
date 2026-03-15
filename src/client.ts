import { ClientOptions } from "./types"

export class DataGrid {
  private apiKey: string
  private baseUrl: string

  constructor(options: ClientOptions) {
    this.apiKey = options.apiKey
    this.baseUrl = options.baseUrl || "https://api.mydb.com"
  }

  async request(
    path: string,
    options: RequestInit = {}
  ): Promise<any> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
        ...(options.headers || {})
      }
    })

    const data = await res.json()

    if (!res.ok) {
      throw new Error(data?.message || "Request failed")
    }

    return data
  }
}