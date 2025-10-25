"use client"

import { ColumnDef } from "@tanstack/react-table"
import { BadgeCheck, MoreHorizontal, X, ArrowUpDown, Check, Trash } from "lucide-react"


import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Jadwal = {
  id: string
  title: string
  description: string
  timefinish: string
  finish: string
  isfinish: true | false
}

export const columns: ColumnDef<Jadwal>[] = [
  {
    accessorKey: "title",
    size:100,
    header: "Title",
  },
  {
    accessorKey: "description",
    header: "Description",
    size: 400
  },
  {
    accessorKey: "finish",
    header: "Finish At"
  },
  {
    accessorKey: "timefinish",
    header: "Time"
  },
  {
    accessorKey: "isfinish",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Status
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({row}) =>{
      const stats = row.original
      return <div>
        {stats.isfinish ? <Badge className="bg-green-600 text-white">
          <BadgeCheck></BadgeCheck>
        </Badge>:<Badge className="bg-red-700 text-white">
          <X></X>
        </Badge>}
      </div>
    },
    size:100
  },
  {
    id: "actions",
    size:20,
    cell: ({ row }) => {
      const payment = row.original
 
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem className="flex justify-between">
              Set To finish <Check className="text-white"></Check>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex justify-between">
              Delete  <Trash className="text-white"></Trash>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]