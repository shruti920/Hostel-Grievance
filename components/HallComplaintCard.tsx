'use client'
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ComplaintCardProps {
  category: string;
  type: string;
  description: string;
  status: string;
  studentName: string;
  rollNumber: string;
  roomNumber: string;
  complaintId: string;
  query?:string;
}

export function HallComplaintCard({
  category,
  type,
  description,
  status: initialStatus,
  studentName,
  rollNumber,
  roomNumber,
  complaintId,
  query
}: ComplaintCardProps) {
  // Default to "Pending" if status is missing (for old complaints)
  const [status, setStatus] = useState(initialStatus || "Pending");

  const handleResolve = () => {

    setStatus("Solved-by-Hostel");
    const response = fetch('/api/actions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: "resolvebyhostel", data: complaintId }),
      }); 
  };

  const handleUnresolve = () => {

    setStatus("Pending");
    const response = fetch('/api/actions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: "unresolvebyhostel", data: complaintId }),
      }); 

  };

  return (
    <Card className="bg-[#FFFFFF] border-2 border-[#192438] rounded-[20px] overflow-hidden">
      {/* Top Section */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-4xl font-bold text-[#192438]">{category}</h3>
          <Badge
            className={`px-4 py-2 text-sm font-medium rounded-full border-2 ${
              status === "Pending" ? "bg-[#F5D0A9] border-[#D4A76A] text-[#8B6F47]" : 
              status === "Solved-by-Hostel" ? "bg-[#0093DD] border-[#0093DD] text-white" : 
              status === "Resolved" ? "bg-green-500 border-green-500 text-white" : 
              status === "Not-Resolved" ? "bg-red-500 border-red-500 text-white" : 
              "bg-gray-300 border-gray-300 text-gray-700"
            }`}
          >
            {status}
          </Badge>
        </div>
        <p className="text-xl text-[#192438] mb-2">{type}</p>
        <p className="text-[#192438]">{description}</p>
        {query && (
          <div className="mt-4 p-4 bg-gray-100 rounded-lg border border-gray-300">
            <h4 className="text-lg font-semibold text-[#192438]">Query:</h4>
            <p className="text-[#192438]">{query}</p>
          </div>
        )}
      </div>

      {/* Dashed Separator */}
      <div className="border-t-2 border-dashed border-[#192438]"></div>

      {/* Bottom Section */}
      <div className="p-4 flex justify-between items-center bg-[#FFFFFF]">
        <span className="font-mono text-[#192438]">{studentName}</span>
        <span className="font-mono text-[#192438]">{rollNumber}</span>
        <span className="font-mono text-[#192438]">{roomNumber}</span>
      </div>

      {/* Resolve/Unresolve Button */}
      <div className="p-4 flex justify-end gap-2 bg-[#FFFFFF]">
        {status === "Pending" && (
          <Button onClick={handleResolve} className="bg-green-600 text-white hover:bg-green-700 px-6 py-2">
            Mark Resolved
          </Button>
        )}
        {status === "Solved-by-Hostel" && (
          <Button onClick={handleUnresolve} className="bg-orange-600 text-white hover:bg-orange-700 px-6 py-2">
            Mark Pending
          </Button>
        )}
      </div>
    </Card>
  );
}
