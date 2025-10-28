/* File: Dashboard.jsx    located in FrontEnd/src/component/        */
import { useState, useEffect } from 'react';

function Dashboard() {
  const [userEmail, setuserEmail] = useState("");
  const [userName, setuserName] = useState("");

  const getDataFromApi = async(token)=>{
    let myEndpoint = "http://localhost:5000/user/get-profile/";
      let dataFetched = await fetch(myEndpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });
      //console.log("received Data: ", dataFetched);
      let parsedData = await dataFetched.json(); /* Must wait for myData.json */
      //console.log("parsed received Data: ", parsedData);
      if (parsedData.message !== "OK") {
        window.location.replace("/register/");
      }
      setuserEmail(parsedData.userData.regEmail);
      setuserName(parsedData.userData.regName);
  }
  useEffect(() => {
    const token = localStorage.getItem("userToken");
    //console.log("token from browser: ", token)
    if (!token) {
      alert("Please register or login first!");
      window.location.replace("/register/");
    }else{
      //console.log("token exists...");
      getDataFromApi(token);
    }
  }, []);

  // Logout function
  const handleLogout = () => {
    // Remove token from local storage
    localStorage.removeItem("userToken");

    // Redirect to login/register page and reload (fresh page)
    window.location.replace("/register"); // or "/login"
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <div>
        <p>Welcome</p>
        <p>{userEmail}</p>
        <p>{userName}</p>
      </div>

      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Dashboard