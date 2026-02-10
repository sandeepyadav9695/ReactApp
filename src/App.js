// import React from "react";

// function App() {
//   const containerStyle = {
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     height: "100vh",
//     backgroundColor: "#eef2f5"
//   };

//   const cardStyle = {
//     display: "flex",
//     width: "720px",
//     backgroundColor: "#fff",
//     borderRadius: "10px",
//     boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
//     overflow: "hidden"
//   };

//   const formStyle = {
//     width: "50%",
//     padding: "25px",
//     textAlign: "center"
//   };

//   const rightStyle = {
//     width: "50%",
//     padding: "25px",
//     borderLeft: "1px solid #ddd",
//     textAlign: "center",
//     backgroundColor: "#f9fafb"
//   };

//   const inputStyle = {
//     width: "100%",
//     padding: "10px",
//     marginBottom: "12px",
//     borderRadius: "4px",
//     border: "1px solid #ccc"
//   };

//   const buttonStyle = {
//     width: "100%",
//     padding: "10px",
//     backgroundColor: "#1976d2",
//     color: "#fff",
//     border: "none",
//     borderRadius: "4px",
//     cursor: "pointer",
//     marginBottom: "15px"
//   };

//   const radioContainer = {
//     display: "flex",
//     justifyContent: "space-around",
//     marginBottom: "15px"
//   };

//   const radioLabel = {
//     display: "flex",
//     alignItems: "center",
//     gap: "5px",
//     cursor: "pointer"
//   };

//   const socialBtnStyle = {
//     width: "100%",
//     padding: "10px",
//     marginBottom: "12px",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     gap: "10px",
//     border: "1px solid #ccc",
//     borderRadius: "5px",
//     backgroundColor: "#fff",
//     cursor: "pointer",
//     fontSize: "15px"
//   };

//   const iconStyle = {
//     width: "20px",
//     height: "20px"
//   };

//   return (
//     <div style={containerStyle}>
//       <div style={cardStyle}>

//         {/* LEFT SIDE - FORM */}
//         <form style={formStyle}>
//           <h1 style={{ marginBottom: "15px" }}>Login</h1>

//           {/* Radio Buttons */}
//           <div style={radioContainer}>
//             <label style={radioLabel}>
//               <input type="radio" name="role" value="user" defaultChecked />
//               User
//             </label>

//             <label style={radioLabel}>
//               <input type="radio" name="role" value="admin" />
//               Admin
//             </label>
//           </div>

//           <input type="text" placeholder="Enter your name" style={inputStyle} />
//           <input type="email" placeholder="Enter your email" style={inputStyle} />
//           <input
//             type="password"
//             placeholder="Enter your password"
//             style={inputStyle}
//           />

//           <button type="submit" style={buttonStyle}>
//             Login
//           </button>
//         </form>

//         {/* RIGHT SIDE - SOCIAL LOGIN */}
//         <div style={rightStyle}>
//           <h2 style={{ marginBottom: "20px" }}>Login with</h2>

//           <button type="button" style={socialBtnStyle}>
//             <img
//               src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
//               alt="Instagram"
//               style={iconStyle}
//             />
//             Instagram
//           </button>

//           <button type="button" style={socialBtnStyle}>
//             <img
//               src="https://upload.wikimedia.org/wikipedia/commons/1/1b/Facebook_icon.svg"
//               alt="Facebook"
//               style={iconStyle}
//             />
//             Facebook
//           </button>

//           <button type="button" style={socialBtnStyle}>
//             <img
//               src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
//               alt="Google"
//               style={iconStyle}
//             />
//             Google
//           </button>

//           <button type="button" style={socialBtnStyle}>
//             <img
//               src="https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg"
//               alt="GitHub"
//               style={iconStyle}
//             />
//             GitHub
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default App;

import React from "react";
// import MyImage from './a.jpg';
import MyImage from './ee.png';
import { useState } from "react";

function App() {

  const [color, setColor] =useState("Red");
  const [inputcolor,setinputcolor]=useState("")






  // let count=5;

  // let name={
  //   firstName: "John",
  //   lastName: "Doe"
  //   ,age:30
  // };


  // var x=25,y=30

  // const data =[{name:'John',age :30,city:'New York'},
  // {name:'Alice',age :25,city:'Los Angeles'},
  // {name:'Bob',age :28,city:'Chicago'},
  // {name: 'Aamir', age :110,city:'Lahore'}
  // ];

  var employee = [
    {EmpId: 101, Name: 'John Doe', Position: 'Software Engineer',exp:2.5,Salary: 50000},
    {EmpId: 102, Name: 'Jane Smith', Position: 'Project Manager',exp:3.5,Salary: 60000},
    {EmpId: 103, Name: 'Sam Johnson', Position: 'UX Designer',exp:1.5,Salary: 45000},
  ];

  const tableStyle = {
    border: "12px solid #590909ff",
    borderCollapse: "collapse",
    margin: "40px auto",
    width: "60%",
    textAlign: "center",
    fontFamily: "Arial, sans-serif"
  };

  const thStyle = {
    border: "15px solid #711818ff",
    padding: "10px",
    backgroundColor: "#a82f2fff"
  };

  const tdStyle = {
    border: "15px solid #070e2cff",
    padding: "8px"
  };

    {/* <h1>{count} </h1>
    <h2> The Result is : {count*count}</h2>
    <h2>The Result is : {count+count}</h2>
    <h2>The Result is : {count-count}</h2>
    <h2>The Result is : {count/count}</h2> */}


      {/* <h1>React JS: </h1>
      <img src={MyImage} alt="My Image" width="120" height="120"/>
      <p>React is a powerful JavaScript library for building user interfaces.</p> */}

      {/* <h1>
        Name: {name.firstName} {name.lastName} <br></br> Age:{name.age}
      </h1> */}

      {/* <h2>Evaluating Expressions</h2>
      <h3>{x} {"<"} {y} {':'} {x < y ? "true" : 'false'}</h3> */}

      // <h1>User Information</h1>
      // <ul>
        {/* {Object.entries(data).map(([key, value])=>(
          <li key={key}>
            <strong>{key}: </strong>{value}
          </li>
        ) )} */}

        {/* {data.map((i)=>(
          <li key={i.name}>
            <strong>Name: </strong>{i.name}, <strong>Age: </strong>{i.age}, <strong>City: </strong>{i.city}
          </li>
        ) )}; */}
      {/* </ul> */}
      {/* {Object.entries(data).length === 0 && <p>No data available.</p>} */}

  return (
    <>
      {/* <h1>My favorite color is {color} !</h1>
    <input type="radio" onClick={() => setColor("Red")}> Red</input><br></br>
    <input type="radio" onClick={() => setColor("Blue")}> Blue</input><br></br>
    <input type="radio" onClick={() => setColor("Green")}> Green</input><br></br>
    <input type="radio" onClick={() => setColor("Yellow")}> Yellow</input><br></br>   */}

      

{/* 
      <input type="text" placeholder=" Enter a color name" value={inputcolor} onChange={(e)=>setinputcolor(e.target.value)}/>
      <br></br>
      <button onClick={() => setColor(inputcolor)}>Apply Color</button> */}




      <button type="radio" onClick={() => setColor("Blue")}>Blue</button>
      <button type="radio" onClick={() => setColor("Red")}>Red</button>  
      <button type="radio" onClick={() => setColor("Green")}>Green</button>
      <button type="radio" onClick={() => setColor("Yellow")}>Yellow</button> 





      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}><img src={MyImage} alt="My Image" width="50" height="50"/>Employee ID</th>
            <th style={thStyle}><img src={MyImage} alt="My Image" width="50" height="50"/>Name</th>
            <th style={thStyle}><img src={MyImage} alt="My Image" width="50" height="50"/>Position</th>
            <th style={thStyle}><img src={MyImage} alt="My Image" width="50" height="50"/>Experience (Years)</th>
            <th style={thStyle}><img src={MyImage} alt="My Image" width="50" height="50"/>Salary</th>
            <th style={thStyle}><img src={MyImage} alt="My Image" width="50" height="50"/>Eligibility</th>
            <th style={thStyle}><img src={MyImage} alt="My Image" width="50" height="50"/>Salary Increase</th>
        
          </tr>
        </thead>
        <tbody>
          {/* {employee.map(emp => (
            <tr key={emp.EmpId}>
              <td style={tdStyle}>{emp.EmpId}</td>
              <td style={tdStyle}>{emp.Name}</td>
              <td style={tdStyle}>{emp.Position}</td>
              <td style={tdStyle}>{emp.exp} years</td>
            </tr>
          ))} */}

          {employee.map((emp) => {
            return (
              <tr key={emp.EmpId}>
                <td style={tdStyle}>{emp.EmpId}</td>
                <td style={tdStyle}>{emp.Name}</td>
                <td style={tdStyle}>{emp.Position}</td>
                <td style={tdStyle}>{emp.exp} years</td>
                <td style={tdStyle}>{emp.Salary}</td>
                <td>{emp.exp>=2.5 ? <h1>Eligible</h1> :<h1>Not Eligible</h1>}</td>
                <td>{emp.Salary>= 50000 ? `New Salary: ₹${(emp.Salary * 1.1).toFixed(2)}` : "No Increment"}</td>

              </tr>
             )
          }
      
          )}
        </tbody>
      </table>
    </>
  );
}

export default App;