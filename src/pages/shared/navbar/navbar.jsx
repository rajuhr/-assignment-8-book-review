
import { NavLink } from 'react-router-dom';



const Navbar = () => {
  return (
    <div>
      <div className="navbar bg-base-100">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
          </div>
          <NavLink to={"/"} className="btn btn-ghost text-4xl font-bold">Book V<span className='text-red-500'>i</span>be</NavLink>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li className="text-[18px]">
              <NavLink
                to={"/"}
                className={({ isActive, isPending }) =>
                  isActive
                    ? "text-green-500 font-bold underline text-xl"
                    : isPending
                      ? "pending"
                      : ""
                }
              >Home</NavLink>
            </li>
            <li className="text-[18px]">
              <NavLink
                to={"/Listed Books"}
                className={({ isActive, isPending }) =>
                  isActive
                    ? "text-green-500 font-bold underline text-xl"
                    : isPending
                      ? "pending"
                      : ""
                }
              >Listed Book</NavLink>
            </li>
            <li className="text-[18px]">
              <NavLink
                to={"/Page to read"}
                className={({ isActive, isPending }) =>
                  isActive
                    ? "text-green-500 font-bold underline text-xl"
                    : isPending
                      ? "pending"
                      : ""
                }
              >Pages to Read</NavLink>
            </li>
            <li className="text-[18px]">
              <NavLink
                to={"/Statistics"}
                className={({ isActive, isPending }) =>
                  isActive
                    ? "text-green-500 font-bold underline text-xl"
                    : isPending
                      ? "pending"
                      : ""
                }
              >Statistics</NavLink>
            </li>
            <li className="text-[18px]">
              <NavLink
                to={"/Contact"}
                className={({ isActive, isPending }) =>
                  isActive
                    ? "text-green-500 font-bold underline text-xl"
                    : isPending
                      ? "pending"
                      : ""
                }
              >Contact</NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <div className="float-end space-x-2">
            <a className="btn bg-green-500 hover:bg-green-600 text-white  font-bold">Sign In</a>
            <a className="btn bg-blue-500 hover:bg-blue-600 text-white  font-bold">Sign Up</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;