import { Link } from "react-router-dom";
function Navbar() {
    return (<>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/register">Register</Link>
            <Link to="/student">Student</Link>
        </nav>
    </>);

}
export default Navbar;