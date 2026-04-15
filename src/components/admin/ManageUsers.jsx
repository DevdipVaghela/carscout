import axios from "axios";
import React, { useEffect, useState } from "react";

export const ManageUsers = () => {

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/user/all");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h2>Users</h2>
      {users.map(user => (
        <div key={user._id}>
          {user.name} - {user.email}
        </div>
      ))}
    </div>
  );
};