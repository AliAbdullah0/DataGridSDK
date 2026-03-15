import { DataGrid } from "./client"
import { TableClient } from "./table"
import { ClientOptions } from "./types"

export class MyDB {
  private client: DataGrid

  constructor(options: ClientOptions) {
    this.client = new DataGrid(options)
  }

  table<T>(name: string) {
    return new TableClient<T>(this.client, name)
  }
}

export * from "./types"