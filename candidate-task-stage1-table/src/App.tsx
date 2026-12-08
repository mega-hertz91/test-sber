import type { User } from "@/types"
import { type ChangeEvent, useState, useEffect, useMemo, type SyntheticEvent } from "react"
import { api, debounce } from "@/lib/"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { StatusBage } from "@/components/status-bage"
import { SortAsc, X } from "lucide-react"
import { DEBOUNCE_DELAY } from "./consts"

export function App() {
  const [isPending, setIsPending] = useState<boolean>(true)
  const [users, setUsers] = useState<User[]>([])
  const [select, setSelect] = useState<User["id"][]>([])
  const [search, setSearch] = useState<string>("")
  const handleSearchChange = debounce((event) => {
    const { target } = event as ChangeEvent<HTMLInputElement>
    setSearch(target.value)
  }, DEBOUNCE_DELAY)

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

  const userKeys = useMemo(() => (users.length ? Object.keys(users[0]) : []), [users])

  return (
    <main className="container mx-auto p-4">
      <header className="mb-4 flex items-center justify-between">
        <h1 className="text-5xl">Users:</h1>
        <p>Selected items: {select?.length}</p>
      </header>
      <form className="py-4 relative" onReset={(e: SyntheticEvent<HTMLFormElement>) => {
        e.currentTarget.reset()
        setSearch("")
      }}>
        <Field orientation="horizontal">
          <Input
            type="text"
            placeholder="Search by name or department"
            className="w-full"
            onChange={handleSearchChange}
          />
        </Field>
        {search.length !== 0 &&
        <Button variant="ghost" type="reset" aria-label="Сбросить" title="Сбросить" className="absolute right-0 top-[25%] cursor-pointer">
          <X />
        </Button>}
      </form>
      {isPending ? (
        <p
          className="mx-auto my-40 size-12 animate-spin rounded-full border-3 border-primary border-t-transparent"
          role="status"
        >
          <span className="sr-only">Loading...</span>
        </p>
      ) : (
        <Table>
          <TableCaption>A list for users information</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Field orientation="horizontal">
                  <Checkbox
                    onCheckedChange={(checked) => {
                      if (checked) setSelect(users.map((user) => user.id))
                      else setSelect([])
                    }}
                    id="terms-checkbox-invalid"
                    name="terms-checkbox-invalid"
                  />
                  <FieldLabel htmlFor="terms-checkbox-invalid">
                    <p className="sr-only">Выбрать все</p>
                  </FieldLabel>
                </Field>
              </TableHead>
              {users.at(0) &&
                userKeys.map((key) => {
                  if (key === "fullName" || key === "department") {
                    return (
                      <TableHead key={key} className="font-bold uppercase">
                        {key}
                        <Button variant="ghost" className="cursor-pointer">
                          <SortAsc />
                        </Button>
                      </TableHead>
                    )
                  }

                  return (
                    <TableHead key={key} className="font-bold uppercase">
                      {key}
                    </TableHead>
                  )
                })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <Field orientation="horizontal">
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
                <TableCell>{item.id}</TableCell>
                <TableCell className="font-medium">{item.fullName}</TableCell>
                <TableCell>{item.department}</TableCell>
                <TableCell>
                  {new Date(item.hireDate).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">
                  <StatusBage status={item.status} />
                </TableCell>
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
    </main>
  )
}

export default App
