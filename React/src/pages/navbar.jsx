import "./navbar.css";
import {useState} from "react";

function Navbar(){
    // initially closed
    const[isOpen,setIsOpen] = useState(false);

    return(
        <div className="navbar">
            <div className="navbar-left navbar-list">
                <div className="webIcon">
                    <i className="fa-solid fa-school"></i>
                </div>
                <div className="webName">
                    <span className="webName-first">Hostel</span>
                    <span className="webName-sec">Hub</span>
                </div>  
            </div>

            <i className="fa-solid fa-bars humburger"></i>
            <div className="navbar-right">
                <div className="navbar-list">
                    <a className="navbar-item" id="Home">Home</a>
                    <a className="navbar-item" id="About">About</a>
                    <a className="navbar-item" id="Services">Services</a>
                    <a className="navbar-item" id="Contact">Contact</a>
                    <div id="login">
                        <i class="fa-solid fa-user"></i>
                        Login
                    </div>

                </div>
            </div>
        </div>
    )
}
export default Navbar