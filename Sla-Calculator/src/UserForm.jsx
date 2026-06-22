import { useEffect, useState } from "react";
function UserForm({ saveUser, editUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  

  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
    }
  }, [editUser]);

  const handleSubmit = (e) => {

    e.preventDefault();
    setError("")

    if (!name || !email){
        setError("Name and Email required")
        return;
    }

    saveUser({
      id: editUser?.id,
      name,
      email,
    });

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => {
            setError("")
            setName(e.target.value)}}
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => {
            setError("")
            setEmail(e.target.value)}}
      />
        <span id="error">{error}
        </span>
    
      <button type="submit">
        {editUser ? "Update User" : "Add User"}
      </button>
    </form>
  );
}

export default UserForm;