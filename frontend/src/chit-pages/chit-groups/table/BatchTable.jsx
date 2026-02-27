import React from "react";
import { Link } from "react-router-dom";

const Batch = [
  {
    name: "100-Days-Btach",
    id: "CH-2023-001",
    enrolled: 0,
    total: 0,
    amount: "₹5,00,000",
    start_date: "-",
    end_date: "-",
    status: "Waiting",
    color: "secondary",
  },
  {
    name: "90Days-Batch",
    id: "CH-2023-042",
    enrolled: 12,
    total: 30,
    amount: "₹15,00,000",
    start_date: "28 Oct 2025",
    end_date: "5 Nov 2025",
    status: "Forming",
    color: "warning",
  },
  {
    name: "Monthly-Sept-Gold",
    id: "CH-2023-015",
    enrolled: 50,
    total: 50,
    amount: "₹25,00,000",
    start_date: "7 Nov 2025",
    end_date: "14 Nov 2025",
    status: "Completed",
    color: "danger",
  },
  {
    name: "Weekly-Batch",
    id: "CH-2023-055",
    enrolled: 22,
    total: 24,
    amount: "₹5,00,000",
    start_date: "2 Dec 2025",
    end_date: "9 Dec 2025",
    status: "Active",
    color: "success",
  },
];

export const BatchTable = () => {
  return (
    <>
      <div className="common-table-wrapper mt-4">
        <table className="common-table table-striped">
          <thead>
            <tr>
              <th>Batch Name</th>
              <th>Enrollment</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {Batch.map((batch, index) => {
              const percent = (batch.enrolled / batch.total) * 100;
              return (
                <tr key={index}>
                  <td className="time-cell">
                    <strong> {batch.name}</strong> <small className="d-block w-100">{batch.id}</small>
                  </td>
                  <td className="time-cell">
                    <div className="">
                      <small className="d-block">
                        {batch.enrolled}/{batch.total}
                      </small>
                      <div className="progress flex-grow-1" style={{ height: "8px" }}>
                        <div className={`progress-bar text-bg-${batch.color} `} style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="hours-cell">{batch.start_date}</td>
                  <td className="hours-cell">{batch.end_date}</td>
                  <td className="hours-cell">
                    <span className={`badge rounded-pill bg-${batch.color} bg-opacity-25 text-${batch.color}`}>{batch.status}</span>
                  </td>

                  <td className="action-buttons d-flex ">
                    <Link to="chit-group-detail" className="btn main-btn">
                      Booking Days
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};
