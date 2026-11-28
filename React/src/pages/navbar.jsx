import "./navbar.css";
function Navbar(){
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
            <div className="navbar-right">
                <div className="navbar-list">
                    <div className="navbar-item" id="Home">Home</div>
                    <div className="navbar-item" id="About">About</div>
                    <div className="navbar-item" id="Services">Services</div>
                    <div className="navbar-item" id="Contact">Contact</div>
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