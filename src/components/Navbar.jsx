import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-end p-6 bg-[#19183B] text-white">
      <ul className="flex gap-8">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/projects">Projects</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

      </ul>
    </nav>
  );
}

export default Navbar;