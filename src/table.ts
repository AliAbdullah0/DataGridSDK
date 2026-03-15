import { DataGrid } from "./client"

export class TableClient<T> {
  constructor(
    private client: DataGrid,
    private tableName: string
  ) {}

  async create(data: T): Promise<T> {
    return this.client.request(`/tables/${this.tableName}/records`, {
      method: "POST",
      body: JSON.stringify(data)
    })
  }

  async getAll(): Promise<T[]> {
    return this.client.request(`/tables/${this.tableName}/records`, {
      method: "GET"
    })
  }

  async get(id: string): Promise<T> {
    return this.client.request(
      `/tables/${this.tableName}/records/${id}`,
      { method: "GET" }
    )
  }

  async update(id: string, data: Partial<T>): Promise<T> {
    return this.client.request(
      `/tables/${this.tableName}/records/${id}`,
      {
        method: "PATCH",
        body: JSON.stringify(data)
      }
    )
  }

  async delete(id: string) {
    return this.client.request(
      `/tables/${this.tableName}/records/${id}`,
      { method: "DELETE" }
    )
  }

  async query(options: any): Promise<T[]> {
    return this.client.request(
      `/tables/${this.tableName}/query`,
      {
        method: "POST",
        body: JSON.stringify(options)
      }
    )
  }
}