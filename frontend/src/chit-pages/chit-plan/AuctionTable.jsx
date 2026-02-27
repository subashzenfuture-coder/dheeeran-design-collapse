import React from "react";

const AuctionDta = [
  {
    id: "CH-2026-001",
    batch: "Monthly",
    amount: "₹50,000",
    date_time: "May 15, 12.00 PM",
    action: "start",
  },
  {
    id: "CH-2026-002",
    batch: "Weekly",
    amount: "₹40,000",
    date_time: "May 17, 2.00 PM",
    action: "notify",
  },
  {
    id: "CH-2026-003",
    batch: "Monthly",
    amount: "₹50,000",
    date_time: "May 15, 12.00 PM",
    action: "start",
  },
  {
    id: "CH-2026-004",
    batch: "Monthly",
    amount: "₹50,000",
    date_time: "May 15, 12.00 PM",
    action: "start",
  },
];

export const AuctionTable = () => {
  return (
    <>
      <div className="common-table-wrapper mt-4">
        <table className="common-table table-striped">
          <thead>
            <tr>
              <th>Chit ID</th>
              <th>Batch</th>
              <th>Amount</th>
              <th>Date & Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {AuctionDta.map((auction, index) => (
              <tr key={index}>
                <td className="time-cell">{auction.id}</td>
                <td className="time-cell">{auction.batch}</td>
                <td className="time-cell">{auction.amount}</td>
                <td className="time-cell">{auction.date_time}</td>
                <td className="hours-cell">{auction.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};
