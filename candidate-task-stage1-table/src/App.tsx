import { useState, useEffect, useTransition } from "react"
import { useDebounce } from "use-debounce"

import { api } from "@/lib/"
import type { User} from "@/types"
import { MainTable } from "@/components/table"
import { SearchBar } from "@/components/search-bar"

import { DEBOUNCE_DELAY } from "./consts"
import { Button } from "./components/ui/button"

export function App() {
  const [isPending, setIsPending] = useState<boolean>(true)
  const [search, setSearch] = useState<string>("")
  const [searchValue] = useDebounce(search, DEBOUNCE_DELAY)
  const [users, setUsers] = useState<User[]>([])
  const [_isPendingTransition, startTransition] = useTransition()

  /**
   *  Имитация запроса данных
   */
  useEffect(() => {
    const controller = new AbortController()

    const fetchData = async () => {
      setIsPending(true)

      try {
        const { data, success } = await api<User[]>({ controller })

        if (!success) return

        if (searchValue.length) {
          const filteredUsers = data.filter(
            (user) =>
              user.fullName.toLowerCase().includes(searchValue.toLowerCase()) ||
              user.department.toLowerCase().includes(searchValue.toLowerCase())
          )
          return setUsers(filteredUsers)
        }

        return setUsers(data)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        if (!controller.signal.aborted) {
          setIsPending(false)
        }
      }
    }

    startTransition(() => {
      fetchData()
    })

    return () => {
      controller.abort()
    }
  }, [searchValue])

  return (
    <main className="pb-10">
      <section className="bg-white/20 dark:bg-black/70 py-4 sticky top-0">
        <div className="container mx-auto">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-5xl">Users:</h1>
          </div>
          <SearchBar search={search} setSearch={setSearch} />
        </div>
      </section>
      {isPending && <p
        className="mx-auto my-40 size-12 animate-spin rounded-full border-3 border-primary border-t-transparent"
        role="status"
      >
        <span className="sr-only">Loading...</span>
      </p>}
      {!isPending && users.length > 0 && <MainTable users={users} />}
      {!isPending && users.length === 0 && <div className="mx-auto my-40 text-center">
        <p className="text-2xl mb-6">Нет пользователей</p>
        <p> <Button variant="ghost" className="cursor-pointer" onClick={() => setSearch("")}>Сбросить параметры поиска</Button></p>
      </div>}
    </main>
  )
}

export default App
