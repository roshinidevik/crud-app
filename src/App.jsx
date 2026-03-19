import { useState } from "react";
import "./App.css";
import { v4 as uuid } from "uuid";

function App() {
  const [users, setUsers] = useState([]);
  const [buttonState, setButtonState] = useState("Add");
  const [userInfo, setUserInfo] = useState({
    id: uuid(),
    name: "",
    age: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo((currentInfo) => {
      return { ...currentInfo, [name]: value };
    });
  };

  const addData = () => {
    setUsers((currentInfo) => [...currentInfo, userInfo]);
    setUserInfo({
      id: uuid(),
      name: "",
      age: "",
      email: "",
      phone: ""
    });
  };

  const deleteData = (id) => {
    setUsers((currUsers) => {
      return currUsers.filter((user) => {
        return user.id !== id;
      });
    });
  };

  const handleEditing = (user) => {
    setUserInfo(user);
    setButtonState("Edit")
  };

  const cancelEditing = ()=>{
    setUserInfo({
      id: uuid(),
      name: "",
      age: "",
      email: "",
      phone: "",
    });
    setButtonState("Add")
  }

  return (
    <div className="container">
      <div className="form">
        <input
          type="text"
          placeholder="Enter your Name"
          name="name"
          value={userInfo.name}
          onChange={handleChange}
        />
        <br />
        <input
          type="number"
          placeholder="Enter your Age"
          name="age"
          value={userInfo.age}
          onChange={handleChange}
        />
        <br />
        <input
          type="email"
          placeholder="Enter your Email"
          name="email"
          value={userInfo.email}
          onChange={handleChange}
        />
        <br />
        <input
          type="number"
          placeholder="Enter your Phone"
          name="phone"
          value={userInfo.phone}
          onChange={handleChange}
        />
        <br />
        {buttonState === "Add" ? (
          <button onClick={addData}>Add</button>
        ) : (
          <div className="buttonContainer">
            <button onClick={addData}>Update</button>
            <button onClick={cancelEditing}>Cancel</button>
          </div>
        )}
      </div>
      <div className="dataTable">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              return (
                <tr key={index}>
                  <td>{user.name}</td>
                  <td>{user.age}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>
                    <button onClick={() => handleEditing(user)}>Edit</button>
                    <button onClick={() => deleteData(user.id)}>Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
