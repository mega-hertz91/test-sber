import type { User, SortOrder } from "@/types"
import { type ChangeEvent, type SyntheticEvent, useState, useEffect, useMemo } from "react"
import { api, debounce } from "@/lib/"
import { SortDesc, X } from "lucide-react"
import { cn } from "@/lib/utils"

import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, TableFooter } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { StatusBage } from "@/components/status-bage"

import { DEBOUNCE_DELAY } from "./consts"

export function App() {
  const [isPending, setIsPending] = useState<boolean>(true)
  const [users, setUsers] = useState<User[]>([])
  const [select, setSelect] = useState<User["id"][]>([])
  const [search, setSearch] = useState<string>("")
  const [sortOrder, setSortOrder] = useState<SortOrder>({field: 'id', direction: 'asc'})

  /*
   * Обработка событий поиска (фильтрация)
   */
  const handleSearchChange = debounce((event) => {
    const { target } = event as ChangeEvent<HTMLInputElement>
    setSearch(target.value)
  }, DEBOUNCE_DELAY)

  /**
   * Метод сортировки по ключу. Если ключ совпадает с текущим, то меняем направление сортировки
   * @param key
   */
  const handleSort = (key: keyof User) => {
    setSortOrder((prev) => {
      if (prev.field === key) {
        return {
          field: key,
          direction:
            prev.direction === "asc" ? "desc" : "asc",
        }
      }

      return { field: key, direction: "asc" }
    })
  }

  /**
   *  Имитация запроса данных
   */
  useEffect(() => {
    const fetchData = async () => {
      setIsPending(true)

      try {
        const { data, success } = await api<User[]>()

        if (!success) return

        if (search.length) {
          const filteredUsers = data.filter(
            (user) =>
              user.fullName.toLowerCase().includes(search.toLowerCase()) ||
              user.department.toLowerCase().includes(search.toLowerCase())
          )
          return setUsers(filteredUsers)
        }

        return setUsers(data)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setIsPending(false)
      }
    }

    fetchData()
  }, [search])

  /**
   * Извлекаем ключи для отрисовки шапки таблицы
   */
  const userKeys = useMemo(
    () => (users.length ? (Object.keys(users[0]) as (keyof User)[]) : []),
    [users]
  )

  /**
   * Создаем единый источник правды для сортировки и стандартного потока
   */
  const sortedUsers = useMemo(() => {
    if (!sortOrder.field) return users

    const sorted = [...users].sort((a, b) => {
      const fieldA = a[sortOrder.field!]
      const fieldB = b[sortOrder.field!]

      if (fieldA < fieldB) return sortOrder.direction === "asc" ? -1 : 1
      if (fieldA > fieldB) return sortOrder.direction === "asc" ? 1 : -1
      return 0
    })

    return sorted
  }, [users, sortOrder])

  return (
    <main className="pb-10">
      <section className="bgbg-white sticky top-0 z-50 mb-8 rounded-xl py-4 backdrop-blur-2xl dark:bg-black/70">
        <div className="container mx-auto">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-5xl">Users:</h1>
            <p>Selected items: {select?.length}</p>
          </div>
          <form
            className="relative py-4"
            onReset={(e: SyntheticEvent<HTMLFormElement>) => {
              e.currentTarget.reset()
              setSearch("")
            }}
          >
            <Field orientation="horizontal">
              <Input
                type="text"
                placeholder="Search by name or department"
                className="w-full"
                onChange={handleSearchChange}
              />
            </Field>
            {search.length !== 0 && (
              <Button
                variant="ghost"
                type="reset"
                aria-label="Сбросить"
                title="Сбросить"
                className="absolute top-[25%] right-0 cursor-pointer"
              >
                <X />
              </Button>
            )}
          </form>
        </div>
      </section>

      {/** Конпонент спиннера */}
      {isPending &&
        <p
          className="mx-auto my-40 size-12 animate-spin rounded-full border-3 border-primary border-t-transparent"
          role="status"
        >
          <span className="sr-only">Loading...</span>
        </p>
      }
      {/** Конпонент спиннера */}

      {/** Сообщение о пустом массиве */}
      {!isPending && !users.length && (
        <p className="mx-auto my-40 text-center text-2xl">
          No users found.
        </p>
      )}
      {/** Сообщение о пустом массиве */}

      {/** Основная таблица */}
      {!isPending && sortedUsers.length > 0 && (
        <Table className="overflow-hidden rounded-lg bg-primary/1.5 dark:bg-secondary container mx-auto ">
          <TableCaption>A list for users information</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Field orientation="horizontal" className="cursor-pointer">
                  <Checkbox
                    id="terms-checkbox-invalid"
                    name="terms-checkbox-invalid"
                    onCheckedChange={(checked) => {
                      if (checked) setSelect(users.map((user) => user.id))
                      else setSelect([])
                    }}
                  />
                  <FieldLabel htmlFor="terms-checkbox-invalid">
                    <p className="sr-only">Выбрать все</p>
                  </FieldLabel>
                </Field>
              </TableHead>
              {users.length &&
                userKeys.map((key) => (
                  <TableHead key={key} className={cn("font-bold uppercase", {
                    ["bg-primary/5"]: sortOrder.field === key,
                  })}>
                    <div className="flex items-center justify-between">
                      <p>{key}</p>
                      <Button
                        variant="ghost"
                        className="cursor-pointer"
                        aria-label={`Сортировать по ${key}`}
                        title={`Сортировать по ${key}`}
                        onClick={() => handleSort(key)}
                      >
                        <SortDesc className={cn("duration-150", {
                          "rotate-180": sortOrder.field === key && sortOrder.direction === "asc",
                        })} />
                      </Button>
                    </div>
                  </TableHead>
                ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedUsers.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <Field orientation="horizontal" className="cursor-pointer">
                    <Checkbox
                      id="terms-checkbox-invalid"
                      name="terms-checkbox-invalid"
                      checked={select.includes(item.id)}
                      onCheckedChange={(checked) => {
                        if (checked) setSelect((prev) => [...prev, item.id])
                        else
                          setSelect((prev) =>
                            prev.filter((id) => id !== item.id)
                          )
                      }}
                    />
                    <FieldLabel htmlFor="terms-checkbox-invalid">
                      <p className="sr-only">Выбрать</p>
                    </FieldLabel>
                  </Field>
                </TableCell>
                {/** Обходим по кючам, чтобы поля были динамичческие в случае добавления других */}
                {userKeys.map((key) => (
                  <TableCell key={key} className={cn({
                    ["bg-primary/5"]: sortOrder.field === key,
                  })}>
                    {key === "status" ? (
                      <StatusBage status={item[key]} />
                    ) : (
                      item[key]
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={userKeys.length}>Всего</TableCell>
              <TableCell className="text-right">{users.length}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      )}
      {/** Основная таблица */}
    </main>
  )
}

export default App
