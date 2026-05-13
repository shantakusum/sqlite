import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useState } from "react";



function Header({ onUserAdded }) {   //Header = componet name always in capitalcase

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    address: ""
  });

  // input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // submit
  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"  //server ko batata hai json aa raha hai step 2
        },
        body: JSON.stringify(formData)  //convert js object into json string format step 1 coz object k andar function pehle execute hota hai
      });

      const data = await res.json();

      // App ko update bhejo
      onUserAdded(data);

      alert("User added successfully");

      // modal close
      const modal = window.bootstrap.Modal.getInstance(
        document.getElementById("addUserModal")
      );
      modal.hide();

      // reset form
      setFormData({
        name: "",
        age: "",
        email: "",
        address: ""
      });

    } catch (err) {
      console.log(err);
    }
  };
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-light" style={{ backgroundColor:  '#a174fb', height: '50px' }}>
      <div className="container">


        {/* Mobile Toggle Button
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button> */}

        {/* Menu Items */}
         <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <button className="btn btn-success"
               style={{ backgroundColor:  '#bbf4c0', marginTop: '-50px' }}
                data-bs-toggle="modal" 
                data-bs-target="#addUserModal">Add user</button>
            </li>

            {/* <li className="nav-item">
              <a className="nav-link" href="#">About</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Contact</a>
            </li> */}
          </ul>
        </div> 

      </div>
    </nav>
      <div 
        className="modal fade" 
        id="addUserModal" 
        tabIndex="-1" 
        aria-hidden="true"
      >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header" style={{ backgroundColor:  '#a174fb', height: '50px' }} >
            <h5 className="modal-title">Add User</h5>
            <button 
              type="button" 
              className="btn-close" 
              data-bs-dismiss="modal"
            ></button>
          </div>

          <div className="modal-body">
            <form>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input name="name" value={formData.name} onChange={handleChange} className="form-control" placeholder="Name" />
              </div>
              <div className="mb-3">
                <label className="form-label">Age</label>
                <input name="age" value={formData.age} onChange={handleChange} className="form-control" placeholder="Age" />
              </div>
              
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input name="email" value={formData.email} onChange={handleChange} className="form-control" placeholder="Email" />
              </div>

              <div className="mb-3">
                <label className="form-label">Address</label>
               <input name="address" value={formData.address} onChange={handleChange} className="form-control" placeholder="Address" />
              </div>
            </form>
          </div>

          <div className="modal-footer">
            <button 
              type="button" 
              className="btn btn-secondary" 
              data-bs-dismiss="modal"
            >
              Close
            </button>

            <button type="button" className="btn btn-success" style={{ backgroundColor:  '#bbf4c0' }} onClick={handleSubmit}>
              Save User
            </button>
          </div>

        </div>
      </div>
    </div>
</>
  );

}

export { Header };//function name vala Header aur default k baad vala Header same hai
