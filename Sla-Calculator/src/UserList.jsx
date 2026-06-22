function UserList({ users, onEdit, onDelete }) {
  if (users.length === 0) {
    return <p>No users found.</p>;
  }

  return (
    <div>
      {users.map((user) => (
        <div key={user.id} className="card">
          <h3>{user.name}</h3>
          <p>{user.email}</p>

          <button onClick={() => onEdit(user)}>
            Edit
          </button>

          <button
            className="delete"
            onClick={() => onDelete(user.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default UserList;