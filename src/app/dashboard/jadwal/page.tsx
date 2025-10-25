import prisma from "@/event/prisma"
import { columns, Jadwal } from "./columns"
import { DataTable } from "./data-table"
import { encryptData } from "@/event/secretId";



async function getData(): Promise<Jadwal[]> {
  // Fetch data from your API here.
  const newData:Jadwal[] = await prisma.$queryRaw`SELECT id,title,description,TO_CHAR(timefinish, 'dd - Month - YYYY') AS "finish", 
TO_CHAR(timefinish, 'hh:mm') as "timefinish", isfinish FROM pengingat`;
  return newData
}

export default async function DemoPage() {


  const data = await getData()

  return (
    <div className="p-10 flex flex-wrap">
      <div className="container mx-auto py-10">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  )
}