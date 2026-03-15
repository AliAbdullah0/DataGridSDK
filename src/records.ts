import { DataGrid } from "./client"
import { QueryOptions, RecordData, RecordResponse } from "./types"

export class Records {
  constructor(private client: DataGrid) {}

  async create<T>(data: T): Promise<T> {
    return this.client.request("/records", {
      method: "POST",
      body: JSON.stringify(data)
    })
  }

async getAll<T>(): Promise<T[]> {
  return this.client.request("/records", {
    method: "GET"
  })
}

async update<T>(id: string, data: Partial<T>): Promise<T> {
  return this.client.request(`/records/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data)
  })
}

  async delete(id: string): Promise<{ success: boolean }> {
    return this.client.request(`/records/${id}`, {
      method: "DELETE"
    })
  }

  async query<T>(options:QueryOptions):Promise<T[]>{
    return this.client.request("/records/query",{
        method:"POST",
        body:JSON.stringify(options)
    })
  }

  async createMany<T>(records:T[]):Promise<T[]>{
    return this.client.request("records/batch",{
        method:"POST",
        body:JSON.stringify(records)
    })
  }

  async deleteMany(ids: string[]) {
    return this.client.request("/records/batch-delete", {
      method: "POST",
      body: JSON.stringify({ ids })
    })
  }

}