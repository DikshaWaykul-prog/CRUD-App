import { useState } from "react";
import UserForm from "./UserForm";
import UserList from "./UserList";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const addUser = (user) => {
  
    setUsers([...users, { ...user, id: Date.now() }]);
  };

  const updateUser = (updatedUser) => {
    setUsers(
      users.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      )
    );
    setEditUser(null);
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const saveUser = (user) => {
    if (user.id) {
      updateUser(user);
    } else {
      addUser(user);
    }
  };

  return (
    <div className="container">
      <h1>User CRUD App</h1>

      <UserForm
        saveUser={saveUser}
        editUser={editUser}
      />

      <UserList
        users={users}
        onEdit={setEditUser}
        onDelete={deleteUser}
      />
    </div>
  );
}

export default App;