import type { User } from "@/types"
import { useState, useEffect } from "react"
import { api } from "@/lib/client"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function App() {
  const [isPending, setIsPending] = useState<boolean>(true)
  const [users, setUsers] = useState<User[]>([])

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
    <div className="container mx-auto p-4">
      <Table>
        <TableCaption>A list for users information</TableCaption>
        <TableHeader>
          <TableRow>
            {users.at(0) && Object.keys(users[0]).map((key) => (
              <TableHead key={key} className="font-bold">{key}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.id}</TableCell>
              <TableCell className="font-medium">{item.fullName}</TableCell>
              <TableCell>{item.department}</TableCell>
              <TableCell>{new Date(item.hireDate).toLocaleDateString()}</TableCell>
              <TableCell className="text-right">{item.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
   </div>
  )
}

export default App
