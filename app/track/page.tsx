"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { ComplaintCard } from "@/components/Complaint Card"

// Sample data for complaints

export default function MyComplaints() {
  const [complaints, setComplaints] = useState<fetchedComplaint[]>([]);
  const {data: sesssion} = useSession();
  const router = useRouter();

  // Redirect secretaries and wardens to their respective pages
  useEffect(() => {
    if (!sesssion) return;

    // Redirect chief-warden to their page
    if (sesssion.user.role === "Chief-warden") {
      router.push("/chief-warden-track");
      return;
    }

    // Redirect hall secretaries to their hall track page
    if (sesssion.user.hostel) {
      const hostelMap: { [key: string]: string } = {
        "GHR": "/hall-track/hall-track-GHR",
        "BHR": "/hall-track/hall-track-BHR",
        "MHR": "/hall-track/hall-track-MHR",
        "RHR": "/hall-track/hall-track-RHR",
        "SHR": "/hall-track/hall-track-SHR",
        "Sangam": "/hall-track/hall-track-Sangam",
      };
      
      if (hostelMap[sesssion.user.hostel]) {
        router.push(hostelMap[sesssion.user.hostel]);
        return;
      }
    }
  }, [sesssion, router]);

  useEffect(()=>{
    async function fetchComplaintsData(){
      if(!sesssion?.user.email) return;
      try {
        const response = await fetch('/api/actions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: "fetchComplaints", data:sesssion?.user.email }),
        }); 

        const data = await response.json();
        console.log("Data fetched : ", data);
        
        // Handle both direct array response and wrapped response
        if(Array.isArray(data)) {
          setComplaints(data);
        } else if(data?.documents && Array.isArray(data.documents)) {
          setComplaints(data.documents);
        } else {
          setComplaints([]);
        }
      } catch(error) {
        console.error("Error fetching complaints:", error);
        setComplaints([]);
      }
    }

    fetchComplaintsData();
  }, [sesssion]);

  if(!sesssion){
    return (
      <p className="mt-20">Redirecting...</p>
    )
  }

  if(!complaints || complaints.length === 0)
    return(
      <div className="min-h-screen bg-[#FFFFFF] mt-20">
        <main className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-[#192438] mb-6">My Complaints</h1>
          <p>No Complaints Registered</p>
        </main>
      </div>
    )

  return (
    <div className="min-h-screen bg-[#FFFFFF] mt-20">
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#192438] mb-6">My Complaints</h1>
        <div className="grid gap-6 md:grid-cols-2">
          {complaints.map((complaint) => (
            <ComplaintCard
              key={complaint.$id}
              category={complaint.category}
              type={complaint.type}
              description={complaint.explaination}
              status={complaint.status}
              studentName={complaint.studentName}
              rollNumber={complaint.rollNumber}
              roomNumber={complaint.roomNumber}
              complaintId={complaint.$id}
            />
          ))}
        </div>
      </main>
    </div>
  )
}

