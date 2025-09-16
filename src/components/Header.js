
import { useState } from "react";
import foodFireLogo from "../../../public/Images/foodFireLogo.png";
import { Link } from "react-router-dom"; // imported Link for client side routing
import { useNavigate } from "react-router-dom";

// Title component for display logo
const Title = () => (
  <a href="/">
    <img
      className="logo"
      src={foodFireLogo}
      alt="Food Fire Logo"
      title="Food Fire Logo"
    />
  </a>
);

// Header component for header section: Logo, Nav Items
const Header = () => {
  // use useState for user logged in or logged out
  const [isLoggedin, setIsLoggedin] = useState(true);
  const navigate = useNavigate();
  return (
    <div className="header">
      <Title />
      <div className="nav-items">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <i className="fa-solid fa-cart-shopping"></i>
          </li>
          <li>
            {/* use conditional rendering for login and logout */}
            {isLoggedin ? (
              <button
                className="logout-btn"
                onClick={() => setIsLoggedin(false)}
              >
                Logout
              </button>
            ) : (
              <button className="login-btn" onClick={() => navigate("/login")}>
                Login
              </button>
            )}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;






// import { useEffect, useState } from "react";
// import { Logo_URL } from "../utils/contants";
// import { Link } from "react-router-dom";
// //1. Header Component

// const Header = () => {
//     const [btnNameReact, setbtnNameReact] = useState("Login");
// console.log("header render");

// useEffect(() => {
//     console.log("useEffect is called");
// }, []);

//     return (<div className="header">
//         <div>
//             <img className="logo" src={Logo_URL}/>
//         </div>
//         <div className="nav-items">
//             <ul>
//                 <li>
//                     <Link to="/">Home</Link>
//                     </li>
//                 <li>
//                     <Link to = "/about">About</Link>
//                     </li>
//                 <li>
//                     <Link to="/Contanct">Contact</Link>
//                     </li>
//                 <li>Cart</li>
//                 <button
//                 className="login" onClick={() => {

//                     btnNameReact ==="Login" ? setbtnNameReact("Logout") : setbtnNameReact("Login");
//                     console.log(btnNameReact);
//                 }}
//                 >
//                     {btnNameReact}
//                 </button>
//             </ul>
//         </div>
//     </div>
//     );
// }//Header
// export default Header;