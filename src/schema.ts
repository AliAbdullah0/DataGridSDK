import { DataGrid } from "./client"
import { Field } from "./types"

export class Schema {
  constructor(private client: DataGrid) {}

  async get(): Promise<Field[]> {
    return this.client.request("/schema", {
      method: "GET"
    })
  }

  async update(fields: Field[]): Promise<{ success: boolean }> {
    return this.client.request("/schema", {
      method: "PUT",
      body: JSON.stringify({ fields })
    })
  }
}