import React from "react";
import "../Inventory/Inventory.css"; // optional if this contains card styles

function User() {
  return (
    <section>
      <h2>User Profile</h2>
      <p>Manage your account information, preferences, and activity.</p>

      <div className="card-row">
        <div className="card">
          <h3>Account Details</h3>
          <p>
            Name: <strong>Admin User</strong><br />
            Role: <strong>Administrator</strong>
          </p>
        </div>

        <div className="card">
          <h3>Recent Activity</h3>
          <p>
            • Edited product inventory<br />
            • Viewed dashboard stats<br />
            • Logged in 1 hour ago
          </p>
        </div>

        <div className="card">
          <h3>Settings</h3>
          <p>
            Update your password, notification preferences, or theme options.
          </p>
        </div>
      </div>
    </section>
  );
}

export default User;
