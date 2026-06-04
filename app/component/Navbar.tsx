import {Link} from "react-router";
const Navbar = () => {
    return (
        <nav className="Navbar flex justify-between items-center">
            <Link to="/">
                <p className="text-2xl font-bold text-gradient">RESUMIND</p>
            </Link>
            <Link to=" /upload " className="primary-button w-fit">
                Upload Resume
            </Link>

        </nav>
            

    );
};

export default Navbar;