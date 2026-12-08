import type { Response } from "@/types"
import data from "../../data.json"
import { sleep } from "@/lib"

export const api = async<T>(): Promise<Response<T>> => {
  await sleep(760)
  return {
    success: true,
    data: data as T,
  }
}
