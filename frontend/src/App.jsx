import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Header } from './component/Header';
import { useEffect, useState } from "react";
//Header component

//main component
function App() {
  const [users, setUsers] = useState([]);

   // fetch users data
  useEffect(() => {
    fetch("http://localhost:5000/users")   //  apni API URL
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.log(err));
  }, []);

  //Delete user
  const deleteUser = (id) => {
  fetch(`http://localhost:5000/users/${id}`, {
    method: "DELETE"
  })
    .then(res => res.text())
    .then(data => {
      console.log(data);

      // UI update (important)
      setUsers(users.filter(user => user.id !== id));
    })
    .catch(err => console.log(err));
};
  return (
    <div>
      <Header onUserAdded={(newUser) => setUsers(prev => [...prev, newUser])} />
    
    <div className="container mt-5">
     
      <table border="1" className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Address</th>
            <th colSpan="2"></th>
          </tr>
        </thead>

        <tbody>
          {users.map ((data) => (
          <tr key={data.id}>
            <td>{data.id}</td>
            <td>{data.name}</td>
            <td>{data.age}</td>
            <td>{data.email}</td>
            <td>{data.address}</td>
            <td><button className="btn btn-success">Update</button></td>
            <td><button className="btn btn-danger" onClick={() => deleteUser(data.id)}>Delete</button></td>
          </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}

export default App;
