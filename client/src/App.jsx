// import { useState } from "react";
// function App() {
//   const [change, setChange] = useState(false);
//   return (
//     <>
//       <div
//         style={{
//           backgroundColor: change ? "black " : "white", height: "100px",
//           color: change ? "white" : "black"
//         }}>
//         <h1>Webpage </h1>
//       </div>
//       <button onClick={(() => setChange(!change))} >
//         Change Background Color
//       </button>
//     </>
//   );
// }
// export default App;



// function App()
// {
//   const arr=["Bhava","Thaddhi","Sachin","Hari"];
//    return (<>
//     <ul>
//       <li {arr.map((name) => (
//         <span>{name}</span>
//       ))}></li>
//     </ul>
//     </>
//    );
// }
// export default App;




// import { useState } from "react";
// function App() {
//   const student = ["Arun", "Bala", "Kumar", "Ravi", "Ajay"];
//   const [search, setSearch] = useState("");
//   return (
//     <> <h1>Search Element </h1>
//       <input type="text" placeholder="required" value={search}
//         onChange={(e) => setSearch(e.target.value)} />
//       <ul>
//         {
//           student.filter((name) => name.toLowerCase().includes(search.toLowerCase()))
//             .map((name) => (
//               <li key={name}>{name}</li>
//             ))}
//       </ul>
//     </>);
// }
// export default App;



// function App() {
//   const name = "Bhavadharani Sudhakaran";
//   const depart = "Information Technology";
//   const cgpa = 8.43;
//   return (
//     <>
//       <h1>Student Details: </h1>
//       <h2>Name: {name}</h2>
//       <h2>Department:{depart}</h2>
//       <h3>CGPA: {cgpa}</h3>
//       <h4 style={{ color: "blue" }}>{cgpa >= 7 ? "Eligible" : "Not eligible"}</h4>
//     </>
//   );
// }
// export default App;



// import Studentdetail from "./Studentdetail";
// function App() {
//   return (<>
//     <h1>Welcome to Dashboard..!</h1>
//     <Studentdetail />
//   </>);
// }
// export default App;




// import Profile from "./Profile.jsx";
// function App() {
//   return (<>
//     <Profile name="Bhava" depart="IT" age={20} />
//     <Profile name="Prem" depart="IT" age={15} />
//   </>);
// }
// export default App;




// import { useState } from "react";
// function App() {
//   const [count, setCount] = useState(0);

//   return (<>
//     <h1>Count:{count}</h1>
//     <button style={{ color: "blue" }} onClick={() => setCount(count + 1)}>Increment</button><br></br>
//     <br></br>
//     <button style={{ color: "red" }} onClick={() => setCount(count - 1)}>Decrement</button><br></br>
//     <br></br>
//     <button style={{ color: "green" }} onClick={() => setCount(0)}>Reset</button><br></br>
//     <br></br>
//   </>);
// }
// export default App;



// import { useState } from "react";
// function App() {
//     const [name, setName] = useState("");
//     return (<>
//         <h1>Hello, {name}!</h1>
//         <input type="text" value={name} onChange={(e) => { setName(e.target.value) }}></input>
//     </>);
// }
// export default App;



// import { useState } from "react";
// function App() {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     function handleSubmit(e) {
//         e.preventDefault();
//         console.log(name);
//         console.log(email);
//         console.log(password);
//     }
//     return (<>
//         <form onSubmit={handleSubmit}>
//             <label>Name:</label>
//             <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
//             <br></br>
//             <br></br>
//             <label>Email id:</label>
//             <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
//             <br></br>
//             <br></br>
//             <label>Password:</label>
//             <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
//             <br></br>
//             <br></br>
//             <button type="submit">Register</button>
//         </form>
//     </>);
// }

// export default App;



// import { useState } from "react";
// function App() {
//     const [name, setName] = useState("");
//     return (<>
//         <input type="text" placeholder="text" value={name} onChange={(e) => setName(e.target.value)} />
//         <h1>Hello</h1>
//         <h2>{name.length === 0 ? "Please enter ur name " : name}</h2>
//     </>);
// }
// export default App;





// import { useState } from "react";
// function App() {
//     const [isLogout, setIslogout] = useState(false);
//     return (<>
//         {
//             isLogout ? (<h1>Welcome Bhava..</h1>) : (<h1>Login please</h1>)
//         }
//         <button onClick={() => setIslogout(!isLogout)}>
//             {isLogout ? "LOUGOUT" : "LOGIN"}
//         </button>
//     </>);
// }
// export default App;




// import { useState } from "react";
// function App() {
//     const [isLogout, setIsLogout] = useState(false);
//     return (<>
//         <h1>Login status demo</h1>
//         {
//             isLogout ? (<div><button style={{ backgroundColor: "darkgreen", color: "white" }}>Logged in</button><br></br><h2>Welcome Bhava..!</h2></div>)
//                 : (<div><button style={{ backgroundColor: "darkred", color: "white" }}>Logged out</button><br></br><h2>Login please</h2> </div>)
//         }
//         <button onClick={() => setIsLogout(!isLogout)}>
//             {isLogout ? "Logout" : "Login"}
//         </button>
//     </>);
// }
// export default App;




// function App() {
//     const result = [{ id: 1, name: "Bhava", role: "IT", salary: 45000 },
//     { id: 2, name: "Bhuvana", role: "IT", salary: 40000 },
//     { id: 3, name: "Prem", role: "IT", salary: 30000 }];
//     return (<>
//         {
//             result.map((res) => (
//                 <div key={res.id}>
//                     <h2>Id:{res.id}</h2>
//                     <h2>Name:{res.name}</h2>
//                     <h2>Role:{res.role}</h2>
//                     {
//                         res.salary > 40000 ? (<div style={{ backgroundColor: "lightgray", width: "100px" }}>Highest Salary</div>) : (<div style={{ backgroundColor: "lightgreen", width: "100px" }}>Normal Salary</div>)
//                     }
//                 </div>
//             ))
//         }
//     </>);
// }
// export default App;




// import { useState } from "react";
// function App() {
//     const [employee, setEmployee] = useState({ name: "", depart: "", cgpa: "" });
//     function handleChange(e) {
//         const { name, value } = e.target;
//         setEmployee({ ...employee, [name]: value });
//     }
//     function handleSubmit(e) {
//         e.preventDefault();
//         setSubmitted(employee);
//     }
//     const [submitted, setSubmitted] = useState(null);
//     return (<>
//         <h1>Student Information</h1>
//         <form onSubmit={handleSubmit}>
//             <input type="text"
//                 placeholder="Enter ur name"
//                 name="name"
//                 value={employee.name}
//                 onChange={handleChange} />
//             <br></br>
//             <input type="text"
//                 placeholder="Enter ur depart"
//                 name="depart"
//                 value={employee.depart}
//                 onChange={handleChange} />
//             <br></br>
//             <input type="text"
//                 placeholder="Enter ur cgpa"
//                 name="cgpa"
//                 value={employee.cgpa}
//                 onChange={handleChange} />
//             <br></br>
//             <button type="submit">submit</button>
//         </form>
//         {submitted && (
//             <div>
//                 <h2>Student Details</h2>
//                 <p>Name: {submitted.name}</p>
//                 <p>Department: {submitted.depart}</p>
//                 <p>CGPA: {submitted.cgpa}</p>
//             </div>
//         )}
//     </>);
// }
// export default App;



// import { useState, useEffect } from "react";
// function App() {
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");
//     useEffect(() => {
//         async function fetchUsers() {
//             try {
//                 const response = await fetch(
//                     "https://jsonplaceholder.typicode.com/users"
//                 );
//                 if (!response.ok) {
//                     throw new Error("Failed to fetch users");
//                 }
//                 const data = await response.json();
//                 setUsers(data);
//             } catch (err) {
//                 setError(err.message);
//             } finally {
//                 setLoading(false);
//             }
//         }
//         fetchUsers();
//     }, []);
//     if (loading) return <h2>Loading...</h2>;
//     if (error) return <h2>Error: {error}</h2>;
//     return (
//         <>
//             <h1>Users</h1>
//             {users.map(user => (
//                 <div key={user.id}>
//                     <h3>{user.name}</h3>
//                     <p>{user.email}</p>
//                 </div>
//             ))}
//         </>
//     );
// }
// export default App;



// import { useState, useEffect } from "react";
// function App() {
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");
//     useEffect(() => {
//         async function fetchUser() {
//             try {
//                 const response = await fetch("https://jsonplaceholder.typicode.com/users");
//                 if (!response.ok) {
//                     throw new Error("Failed to fetch data");
//                 }
//                 const data = await response.json();
//                 setUsers(data);
//             } catch (err) {
//                 setError(err.message);
//             } finally {
//                 setLoading(false);
//             }
//         }
//         fetchUser();
//     }, []);
//     return (
//         <>
//             <h1>User Dashboard</h1>
//             {loading && <h2>Loading...</h2>}
//             {error && <h2>Error: {error}</h2>}
//             {
//                 users.map((user) => {
//                     return (
//                         <div key={user.id}>
//                             <h2>{user.name}</h2>
//                             <h2>{user.email}</h2>
//                         </div>);
//                 })
//             }
//         </>
//     );
// }
// export default App;



// import { useState, useEffect } from "react";
// import axios from "axios";
// function App() {
//     const [users, setUser] = useState([]);
//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(true);
//     useEffect(() => {
//         async function userHandle() {
//             try {
//                 const response = await axios.get("https://jsonplaceholder.typicode.com/users");
//                 setUser(response.data);
//             } catch (error) {
//                 setError(error.message);
//             } finally {
//                 setLoading(false);
//             }
//         }
//         userHandle();
//     }, []);
//     if (loading) {
//         return <h1>Loading....</h1>
//     }
//     if (error) {
//         return <h1>"Error: {error}"</h1>
//     }
//     return (<>
//         {users.map(user =>
//         (
//             <div key={user.id}>
//                 <h2>{user.name}</h2>
//                 <h2>{user.email}</h2>
//             </div>
//         )
//         )}
//     </>);
// }
// export default App;




// import { useState } from "react";
// function Register() {
//     const [student, setStudent] = useState({
//         name: "",
//         dept: "",
//         cgpa: ""
//     })
//     function handleSubmit(e) {
//         e.preventDefault()
//         console.log(student)
//     }
//     function handleChange(e) {
//         const { name, value } = e.target
//         setStudent(prev => ({
//             ...prev,
//             [name]: value
//         }))
//     }
//     return (
//         <>
//             <h2>Student Registration</h2>
//             <br />
//             <form onSubmit={handleSubmit}>
//                 <label>Name:</label>
//                 <br />
//                 <input type="text"
//                     name="name"
//                     placeholder="Enter name"
//                     value={student.name}
//                     onChange={handleChange} />
//                 <br />
//                 <label>Department:</label>
//                 <br />
//                 <input type="text"
//                     placeholder="Enter Dept"
//                     name="dept"
//                     value={student.dept}
//                     onChange={handleChange} />
//                 <br />
//                 <label>CGPA:</label>
//                 <br />
//                 <input type="text"
//                     name="cgpa"
//                     placeholder="Enter CGPA"
//                     value={student.cgpa}
//                     onChange={handleChange} />
//                 <br />
//                 <button type="submit">Add student</button>
//             </form>
//         </>
//     )
// }
// export default Register;





// import axios from "axios";
// import { useState } from "react";
// function App() {
//     const [name, setName] = useState("")
//     const [email, setEmail] = useState("")
//     const [newUser, setNewUser] = useState(null)
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");
//     async function handleSubmit(e) {
//         e.preventDefault();
//         setLoading(true);
//         setError("");
//         setNewUser(null);
//         try {
//             const response = await axios.post("https://jsonplaceholder.typicode.com/users", {
//                 name: name,
//                 email: email
//             })
//             console.log(response.data);
//             setNewUser(response.data);
//             setEmail("");
//             setName("")
//         } catch (err) {
//             setError(err.message);
//         } finally {
//             setLoading(false)
//         }
//     }
//     return (
//         <div>
//             <h1>Add New User</h1>
//             <form onSubmit={handleSubmit}>
//                 <div>
//                     <label>Name:</label>
//                     <input
//                         type="text"
//                         placeholder="Enter your name"
//                         value={name}
//                         onChange={(e) => setName(e.target.value)}
//                         required
//                     />
//                 </div>
//                 <br />
//                 <div>
//                     <label>Email:</label>
//                     <input
//                         type="email"
//                         placeholder="Enter your email"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         required
//                     />
//                 </div>
//                 <br />
//                 <button type="submit" disabled={loading}>
//                     {loading ? "Adding..." : "Add User"}
//                 </button>
//                 {error && <p style={{ color: "red" }}>Error: {error}</p>}
//                 {newUser && (
//                     <div>
//                         <h2>User Added Successfully!</h2>
//                         <p>ID: {newUser.id}</p>
//                         <p>Name: {newUser.name}</p>
//                         <p>Email: {newUser.email}</p>
//                     </div>
//                 )}
//             </form>
//         </div>
//     );
// }
// export default App;






// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Student from "./pages/Student";
// import Register from "./pages/Register";
// function App() {
//     return (<>
//         <Navbar />
//         <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/student" element={<Student />} />
//             <Route path="/register" element={<Register />} />
//         </Routes>
//     </>);
// }
// export default App;




//date 13.12.2026
// import { Routes, Route } from "react-router-dom";
// import Student from "./Student";
// import Studentdetail from "./Studentdetail";

// function App() {
//     return (
//         <>
//             <Routes>
//                 <Route path="/student" element={<Student />} />
//                 <Route path="/student/:id" element={<Studentdetail />} />
//             </Routes>
//         </>
//     );
// }

// export default App;



//date 14.12.2026
// import UserContext from "./UserContext";
// import Profile from "./Profile";
// function App() {
//     const name = "Bhavadharani ";
//     const depart = "Information technology";
//     return (<>
//         <UserContext.Provider value={{ name, depart }}>
//             <Profile />
//         </UserContext.Provider>
//     </>);

// }
// export default App;


//date 14.12.26 (11.56)
// import Usetoggle from "./Usetoggle";
// function App() {
//     const { toggle, change } = Usetoggle();
//     return (
//         <>
//             <h1>{toggle ? "ON" : "OFF"}</h1>
//             <button onClick={change}>Change</button>
//         </>
//     );
// }
// export default App;




//useref
// import { useRef } from "react";
// function App() {
//     const inputRef = useRef(null);
//     function handleButton() {
//         inputRef.current.focus();
//         alert(inputRef.current.value);
//     }
//     return (
//         <>
//             <lable>Name:</lable>
//             <input type="text" ref={inputRef} placeholder="enter ur name" />
//             <button onClick={handleButton}>Click</button>
//         </>
//     );
// }
// export default App;



// import { useRef } from "react";
// function App() {
//     const inputRef = useRef(null);
//     function handleButton() {
//         inputRef.current.focus();
//         console.log(inputRef.current.value);
//     }
//     function clear() {
//         inputRef.current.value = " ";
//         console.log(inputRef.current.value);
//     }
//     return (
//         <>
//             <lable>Name:</lable>
//             <input type="text" ref={inputRef} placeholder="enter ur name" />
//             <button onClick={handleButton}>Click</button>
//             <button onClick={clear}>Clear</button>
//         </>
//     );
// }
// export default App;



//useMemo
// import { useState, useMemo } from "react";
// function App() {
//     const [marks, setMarks] = useState(50);
//     const [count, setCount] = useState(0);
//     const result = useMemo(() => {
//         console.log("Calculating square...");
//         let result = marks * marks;
//         return result;
//     }, [marks]);
//     return (<>
//         <h2>Count: {count}</h2>
//         <h2>Marks: {marks}</h2>
//         <h2>Square: {result}</h2>
//         <button onClick={() => setCount(prev => prev + 1)}>Count++</button>
//         <button onClick={() => setMarks(prev => prev + 10)}>Marks+10</button>
//     </>);
// }
// export default App;



//useCallback

// import { useState, useCallback } from "react";
// function App() {
//     const [count, setCount] = useState(0);

//     const handleClick = useCallback(() => {
//         console.log("Button clicked");
//     }, []);
// return (
//     <>
//         <h2>Count: {count}</h2>
//         <button onClick={() => setCount(prev => prev + 1)}>
//             Increase
//         </button>
{/* <button onClick={handleClick}>
                Click Me
            </button>
        </>
    );
}

export default App; */}



import { useState } from "react";

function App() {
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState([]);

    function addTask() {
        if (task.trim() === "") return;

        setTodos([...todos, { text: task, completed: false }]);
        setTask("");
    }

    function deleteTask(index) {
        setTodos(todos.filter((_, i) => i !== index));
    }

    function completeTask(index) {
        setTodos(
            todos.map((todo, i) =>
                i === index
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    }

    return (
        <>
            <h1>Todo List</h1>

            <input
                type="text"
                placeholder="Enter task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />

            <button onClick={addTask}>Add</button>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>
                        <span
                            style={{
                                textDecoration: todo.completed ? "line-through" : "none"
                            }}
                        >
                            {todo.text}
                        </span>

                        <button onClick={() => completeTask(index)}>
                            {todo.completed ? "Undo" : "Complete"}
                        </button>

                        <button onClick={() => deleteTask(index)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default App;
