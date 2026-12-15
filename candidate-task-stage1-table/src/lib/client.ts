import type { Response } from "@/types"
import data from "../../data-10000.json"
import { sleep } from "@/lib"

export const api = async<T>({ controller }: { controller: AbortController }): Promise<Response<T>> => {
  if (controller.signal.aborted) {
    return {
      success: false,
      data: null as unknown as T,
    }
  }

  await sleep(760)

  return {
    success: true,
    data: data as T,
  }
}
