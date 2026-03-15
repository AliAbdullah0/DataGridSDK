export type FieldType =
  | "string"
  | "number"
  | "boolean"
  | "array"
  | "object"
  | "json"

export interface Field {
  name: string
  type: FieldType
  required: boolean
}

export interface RecordData {
  [key: string]: any
}

export interface RecordResponse {
  id: string
  data: RecordData
  createdAt: string
  updatedAt: string
}

export interface ClientOptions {
  apiKey: string
  baseUrl?: string
}

export interface QueryOptions {
    where?:Record<string,any>
    limit?:number
    offset?:number
    sort?:string
}