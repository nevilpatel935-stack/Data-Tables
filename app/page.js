'use client'
import React, { useState, useEffect } from 'react'

const Page = () => {

  const [user, setUser] = useState({});
  const [list, setList] = useState([]);
  const [error, setError] = useState({});

  const [page, setPage] = useState(1);
  const limit = 5;

  const validation = () => {
    let newError = {};

    if (!user.username) {
      newError.username = "Username is required";
    }

    if (!user.email) {
      newError.email = "Email is required";
    }

    if (!user.password) {
      newError.password = "Password is required";
    }

    if (!user.gender) {
      newError.gender = "Please select gender";
    }

    if (!user.hobbies || user.hobbies.length === 0) {
      newError.hobbies = "Please select hobbies";
    }

    if (!user.role) {
      newError.role = "Please select role";
    }

    setError(newError);

    return Object.keys(newError).length === 0;
  };

  const handelChange = (e) => {
    const { name, value } = e.target;

    setUser({ ...user, [name]: value });

    setError({ ...error, [name]: '' });
  }

  const handleCheckbox = (e) => {
    const { value, checked } = e.target;

    setUser({
      ...user,
      hobbies: checked
        ? [...(user.hobbies || []), value]
        : (user.hobbies || []).filter((item) => item !== value)
    });

    setError({ ...error, hobbies: '' });
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validation()) {
      return;
    }

    let newList = [];

    if (!user.id) {
      newList = [...list, { ...user, id: Date.now() }];
    } else {
      newList = list.map((value) =>
        value.id == user.id ? user : value
      );
    }

    setList(newList);
    localStorage.setItem("users", JSON.stringify(newList));

    setUser({});
    setError({});
  }

  const handelDelete = (id) => {
    const newList = list.filter((user) => user.id != id);

    setList(newList);

    localStorage.setItem("users", JSON.stringify(newList));

    const totalPages = Math.ceil(newList.length / limit);

    if (page > totalPages) {
      setPage(Math.max(1, totalPages));
    }
  }

  const handelEdit = (id) => {
    const editData = list.find((user) => user.id == id);

    setUser(editData);
    setError({});
  }

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("users")) || [];

    setList(data);
  }, []);

  const lastIndex = page * limit;

  const firstIndex = lastIndex - limit;

  const data = list.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(list.length / limit);

  return (
    <div>

      <form onSubmit={handleSubmit}>
        <h2>Register</h2>

        <label htmlFor="username">Username</label>
        <input
          type="text"
          onChange={handelChange}
          value={user.username || ''}
          name="username"
          id="username"
        />
        <p style={{ color: 'red' }}>{error.username}</p>

        <br />

        <label htmlFor="email">Email</label>
        <input
          type="text"
          onChange={handelChange}
          value={user.email || ''}
          name="email"
          id="email"
        />
        <p style={{ color: 'red' }}>{error.email}</p>

        <br />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          onChange={handelChange}
          value={user.password || ''}
          name="password"
          id="password"
        />
        <p style={{ color: 'red' }}>{error.password}</p>

        <br />

        <label>Gender: </label>

        <input
          type="radio"
          name="gender"
          id="male"
          value="Male"
          checked={user.gender === "Male"}
          onChange={handelChange}
        />
        <label htmlFor="male"> Male</label>

        <input
          type="radio"
          name="gender"
          id="female"
          value="Female"
          checked={user.gender === "Female"}
          onChange={handelChange}
        />
        <label htmlFor="female"> Female</label>

        <p style={{ color: 'red' }}>{error.gender}</p>

        <br />

        <label>Hobbies: </label>

        <input
          type="checkbox"
          value="Gaming"
          checked={user.hobbies?.includes("Gaming") || false}
          onChange={handleCheckbox}
        />
        Gaming

        <input
          type="checkbox"
          value="Riding"
          checked={user.hobbies?.includes("Riding") || false}
          onChange={handleCheckbox}
        />
        Riding

        <input
          type="checkbox"
          value="Editing"
          checked={user.hobbies?.includes("Editing") || false}
          onChange={handleCheckbox}
        />
        Editing

        <p style={{ color: 'red' }}>{error.hobbies}</p>

        <br />

        <label htmlFor="role">Role: </label>

        <select
          name="role"
          id="role"
          value={user.role || ''}
          onChange={handelChange}
        >
          <option value="" disabled>-- Select Role --</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
          <option value="Guest">Guest</option>
        </select>

        <p style={{ color: 'red' }}>{error.role}</p>

        <br />

        <button type="submit">Submit</button>
      </form>

      <h2>User Data</h2>

      <table border={2}>
        <thead>
          <tr>
            <th>Sr. No</th>
            <th>Username</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Hobbies</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {data.map((user, index) => (
            <tr key={user.id}>

              <td>{firstIndex + index + 1}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.gender}</td>
              <td>{(user.hobbies || []).join(', ')}</td>
              <td>{user.role}</td>

              <td>
                <button
                  type="button"
                  onClick={() => handelDelete(user.id)}
                >
                  Delete
                </button>

                <button
                  type="button"
                  onClick={() => handelEdit(user.id)}
                >
                  Edit
                </button>
              </td>

            </tr>
          ))}

        </tbody>
      </table>

      <br />

      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
      >
        Previous
      </button>

      {[...Array(totalPages)].map((_, index) => (
        <button
          key={index}
          onClick={() => setPage(index + 1)}
        >
          {index + 1}
        </button>
      ))}

      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages || totalPages === 0}
      >
        Next
      </button>

    </div>
  )
}

export default Page;