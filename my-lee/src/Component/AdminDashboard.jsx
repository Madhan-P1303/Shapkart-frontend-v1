import React from "react";


export default function AdminDashboard() {
  return (
    <>
      <h2>Admin Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p>24,500</p>
        </div>
        <div className="stat-card">
          <h3>Total Sellers</h3>
          <p>1,200</p>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>154,320</p>
        </div>
        <div className="stat-card">
          <h3>Platform Revenue</h3>
          <p>₹28,50,000</p>
        </div>
      </div>

      <div className="admin-table">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>User</th>
              <th>Seller</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#ORD1023</td>
              <td>Rahul</td>
              <td>TechStore</td>
              <td>₹1,299</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>#ORD1024</td>
              <td>Anu</td>
              <td>MobileHub</td>
              <td>₹899</td>
              <td>Delivered</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
