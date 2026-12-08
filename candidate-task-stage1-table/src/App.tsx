import type { User } from "@/types"
import { useState, useEffect } from "react"
import { api } from "@/lib/client"
import { SortAsc } from "lucide-react"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { StatusBage } from "@/components/status-bage"

export function App() {
  const [isPending, setIsPending] = useState<boolean>(true)
  const [users, setUsers] = useState<User[]>([])
  const [select, setSelect] = useState<User['id'][]>([])

  useEffect(() => {
    const fetchData = async () => {
      setIsPending(true)

      try {
        const { data, success } = await api<User[]>()

        if (success) {
          setUsers(data)
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setIsPending(false)
      }
    }

    fetchData()
  }, [])

  return (
    <main className="container mx-auto p-4">
      <header className="mb-4 flex items-center justify-between">
        <h1 className="text-5xl">Users:</h1>
        <p>Selected items: { select?.length }</p>
      </header>
      <form className="py-4">
        <Field orientation="horizontal">
          <Input
            type="text"
            placeholder="Search by name or department"
            className="w-full"
          />
        </Field>
      </form>
      {isPending && <p>Loading...</p>}
      {!isPending && users.length === 0 && <p>No users found.</p>}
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
              Object.keys(users[0]).map((key) => {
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
              <TableCell><Field orientation="horizontal">
                <Checkbox
                  id="terms-checkbox-invalid"
                  name="terms-checkbox-invalid"
                  checked={select.includes(item.id)}
                  onCheckedChange={(checked) => {
                    if (checked) setSelect((prev) => [...prev, item.id])
                    else setSelect((prev) => prev.filter((id) => id !== item.id))
                  }}
                />
                <FieldLabel htmlFor="terms-checkbox-invalid">
                  <p className="sr-only">Выбрать</p>
                </FieldLabel>
              </Field></TableCell>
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
      </Table>
    </main>
  )
}

export default App
