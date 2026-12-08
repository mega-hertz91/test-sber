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
import { StatusBage } from "@/components/status-bage"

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

  if (isPending) {
    return (
      <div className="flex items-center justify-center h-screen">
        <span className="text-gray-500 text-lg">Loading...</span>
      </div>
    )
  }

  if (!users.length) {
    return (
      <div className="flex items-center justify-center h-screen">
        <span className="text-gray-500 text-lg">No users found.</span>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4">
      <Table>
        <TableCaption>A list for users information</TableCaption>
        <TableHeader>
          <TableRow>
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
    </div>
  )
}

export default App
