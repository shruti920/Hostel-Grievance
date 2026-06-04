"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { HallComplaintCard } from "@/components/HallComplaintCard"
import * as XLSX from "xlsx"

interface fetchedComplaint {
  $id: string
  category: string
  explaination: string
  image: string
  status: string
  type: string
  studentName: string
  rollNumber: string
  roomNumber: string
  hostel: string
  query?: string
}

const AUTHORIZED_HOSTEL = "Sangam"

export default function SangamComplaints() {
  const [complaints, setComplaints] = useState<fetchedComplaint[]>([])
  const { data: session } = useSession()
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const [authorized, setAuthorized] = useState(false)

  // Security check - verify user has access to this hall
  useEffect(() => {
    if (!session) return

    const hasAccess = session.user.hostel === AUTHORIZED_HOSTEL || session.user.role === "Chief-warden"
    
    if (!hasAccess) {
      router.push("/track")
      return
    }
    
    setAuthorized(true)
  }, [session, router])

  useEffect(() => {
    async function fetchComplaintsData() {
      if (!session?.user.email || !authorized) return

      try {
        const response = await fetch("/api/actions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "fetchComplaintsByHostel",
            data: "Sangam",
          }),
        })

        const data = await response.json()
        setComplaints(Array.isArray(data) ? data : data?.documents || [])
      } catch (error) {
        console.error("Error fetching complaints:", error)
        setComplaints([])
      } finally {
        setLoading(false)
      }
    }

    fetchComplaintsData()
  }, [session, authorized])

  if (!session || !authorized) {
    return <p className="mt-20">Redirecting...</p>
  }

  if (loading) {
    return <p className="mt-20">Loading complaints...</p>
  }

  if (!complaints || complaints.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] mt-20">
        <main className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-[#192438] mb-6">Sangam Complaints</h1>
          <p>No Complaints Registered</p>
        </main>
      </div>
    )
  }

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(complaints)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sangam_Complaints")
    XLSX.writeFile(workbook, "Sangam_Complaints.xlsx")
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] mt-20">
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-[#192438]">Sangam Complaints</h1>
          <button
            onClick={downloadExcel}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            Download Excel
          </button>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {complaints.map((complaint) => (
            <HallComplaintCard
              key={complaint.$id}
              category={complaint.category}
              type={complaint.type}
              description={complaint.explaination}
              status={complaint.status}
              studentName={complaint.studentName}
              rollNumber={complaint.rollNumber}
              roomNumber={complaint.roomNumber}
              complaintId={complaint.$id}
              query={complaint.query}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
