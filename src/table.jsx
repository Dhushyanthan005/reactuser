import { useEffect, useRef, useState } from "react";

function Table() {
  const usernameInputRef = useRef(null);
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch("https://dummyjson.com/users");
        const data = await response.json();
        setUsers(data.users);
      } catch {
        setUsers([]);
      }
    }

    fetchUsers();
  }, []);

  function addUser() {
    if (!username.trim() || !name.trim()) {
      alert("Enter username and name");
      return;
    }

    if (editId === null) {
      const newUser = {
        id: users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1,
        username: username.trim(),
        firstName: name.trim(),
      };
      setUsers([...users, newUser]);
    } else {
      setUsers(
        users.map((user) =>
          user.id === editId
            ? { ...user, username: username.trim(), firstName: name.trim() }
            : user
        )
      );
      setEditId(null);
    }

    setUsername("");
    setName("");
  }

  function editUser(user) {
    setEditId(user.id);
    setUsername(user.username);
    setName(user.firstName);
    usernameInputRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    usernameInputRef.current?.focus({ preventScroll: true });
  }

  function deleteUser(id) {
    setUsers(users.filter((user) => user.id !== id));
  }

  return (
    <main className="app-shell">
      <section className="table-card">
        <header className="card-header">
          <div>
            <p className="eyebrow">Admin dashboard</p>
            <h1>User Management</h1>
          </div>
          <span className="user-count">{users.length} users</span>
        </header>

        <div className="form-panel">
          <input
            ref={usernameInputRef}
            type="text"
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && addUser()}
          />
          <button className="primary-button" onClick={addUser}>
            {editId === null ? "Add User" : "Update User"}
          </button>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Name</th>
                <th className="action-heading">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td data-label="ID" className="id-cell">#{user.id}</td>
                  <td data-label="Username">
                    <span className="username">@{user.username}</span>
                  </td>
                  <td data-label="Name">{user.firstName}</td>
                  <td data-label="Actions" className="actions">
                    <button
                      className="action-button edit-button"
                      onClick={() => editUser(user)}
                    >
                      Edit
                    </button>
                    <button
                      className="action-button delete-button"
                      onClick={() => deleteUser(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default Table;
