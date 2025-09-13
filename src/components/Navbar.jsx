import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Search } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Buy Bike", path: "/buy" },
    { name: "Sell Bike", path: "/sell" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <nav className="bg-white w-full shadow-sm">
      {/* Outer bar with 20px horizontal padding; inner wrappers adjust to meet exact 10px edges where needed */}
      <div className="w-full py-3">
        {/* All Content in One Row */}
        <div className="flex items-center justify-between w-full">
          {/* Left cluster: Logo + Nav tabs; ensure the logo sits 10px from the very left */}
          <div className="flex items-center">
            {/* Logo block with explicit 10px left offset and 20px gap to next group */}
            <div className="pl-[30px] pr-20">
              <NavLink
                to="/"
                className="text-5xl font-bold logo-text"
                style={{
                  fontFamily: "'Sonsie One', cursive",
                  color: "#235A72",
                  textShadow: "2px 2px 5px #2794C2",
                }}
              >
                Drive<span className="rp-text">RP</span>
              </NavLink>
            </div>

            {/* Nav Tabs with 20px spacing between items */}
            <ul className="hidden lg:flex items-center space-x-20">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `text-lg font-bold nav-hover ${
                        isActive ? "underline text-[#07435C]" : "text-[#07435C]"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Right cluster: Login + Search; keep the search icon 10px from the right edge */}
          <div className="hidden lg:flex items-center">
            {/* Maintain 20px gap between login and search */}
            <NavLink
              to="/login"
              className="px-10 py-2 rounded-2xl text-white login-btn mr-15"
            >
              Login
            </NavLink>

            {/* Search with explicit 10px right padding to meet edge constraint */}
            <div className="pr-[25px]">
              <NavLink to="/search" className="text-gray-800 text-xl">
                <Search size={22} />
              </NavLink>
            </div>
          </div>

          {/* Mobile toggle with default 20px inner rhythm; edges are handled by menu container below */}
          <button
            className="lg:hidden text-gray-700 pr-[10px]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu with consistent 20px inner padding and 10px outer edges via container padding */}
      {isOpen && (
        <ul className="lg:hidden flex flex-col items-start bg-white w-full shadow-lg py-4 px-5 space-y-4">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `text-lg font-bold nav-hover ${
                    isActive ? "underline text-[#07435C]" : "text-[#07435C]"
                  }`
                }
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </NavLink>
            </li>
          ))}

          {/* Login */}
          <li>
            <NavLink
              to="/login"
              className="px-6 py-2 rounded-full text-white login-btn"
              onClick={() => setIsOpen(false)}
            >
              Login
            </NavLink>
          </li>

          {/* Search */}
          <li>
            <NavLink
              to="/search"
              className="text-gray-800 text-xl"
              onClick={() => setIsOpen(false)}
            >
              <Search size={22} />
            </NavLink>
          </li>
        </ul>
      )}

      {/* Custom Styles */}
      <style>{`
        .rp-text {
          color: #0a0a8b;
        }
        .nav-hover {
          transition: all 0.3s ease;
        }
        .nav-hover:hover {
          text-decoration: underline;
          color: #07435c;
        }
        .login-btn {
          background-color: #235a72;
          transition: all 0.3s ease;
        }
        .login-btn:hover {
          background-color: #2794c2;
          color: #fff;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;

// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import { Search } from "lucide-react";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const navLinks = [
//     { name: "Home", path: "/" },
//     { name: "Buy Bike", path: "/buy" },
//     { name: "Sell Bike", path: "/sell" },
//     { name: "About Us", path: "/about" },
//     { name: "Contact Us", path: "/contact" },
//   ];

//   return (
//     <nav className="bg-white w-full shadow-sm">
//       <div className="flex items-center justify-between w-full px-6  py-3">
//         {/* All Content in One Div */}
//         <div className="flex items-center justify-between w-full">
//           {/* Logo + Nav + Login + Search */}
//           <div className="flex items-center space-x-8">
//             {/* Logo */}
//             <NavLink
//               to="/"
//               className="text-5xl font-bold logo-text"
//               style={{
//                 fontFamily: "'Sonsie One', cursive",
//                 color: "#235A72",
//                 textShadow: "2px 2px 5px #2794C2",
//               }}
//             >
//               Drive<span className="rp-text">RP</span>
//             </NavLink>

//             {/* Nav Tabs */}
//             <ul className="hidden lg:flex items-center space-x-8">
//               {navLinks.map((link) => (
//                 <li key={link.name}>
//                   <NavLink
//                     to={link.path}
//                     className={({ isActive }) =>
//                       `text-lg font-bold nav-hover ${
//                         isActive
//                           ? "underline text-[#07435C]"
//                           : "text-[#07435C]"
//                       }`
//                     }
//                   >
//                     {link.name}
//                   </NavLink>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Login + Search */}
//           <div className="hidden lg:flex items-center space-x-6">
//             <NavLink
//               to="/login"
//               className="px-6 py-2 rounded-full text-white login-btn"
//             >
//               Login
//             </NavLink>
//             <NavLink to="/search" className="text-gray-800 text-xl">
//               <Search size={22} />
//             </NavLink>
//           </div>

//           {/* Mobile toggle */}
//           <button
//             className="lg:hidden text-gray-700"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             <svg
//               className="w-6 h-6"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               {isOpen ? (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               ) : (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M4 6h16M4 12h16M4 18h16"
//                 />
//               )}
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <ul className="lg:hidden flex flex-col items-center bg-white w-full shadow-lg py-4 space-y-4">
//           {navLinks.map((link) => (
//             <li key={link.name}>
//               <NavLink
//                 to={link.path}
//                 className={({ isActive }) =>
//                   `text-lg font-bold nav-hover ${
//                     isActive ? "underline text-[#07435C]" : "text-[#07435C]"
//                   }`
//                 }
//                 onClick={() => setIsOpen(false)}
//               >
//                 {link.name}
//               </NavLink>
//             </li>
//           ))}

//           {/* Login */}
//           <li>
//             <NavLink
//               to="/login"
//               className="px-6 py-2 rounded-full text-white login-btn"
//               onClick={() => setIsOpen(false)}
//             >
//               Login
//             </NavLink>
//           </li>

//           {/* Search */}
//           <li>
//             <NavLink
//               to="/search"
//               className="text-gray-800 text-xl"
//               onClick={() => setIsOpen(false)}
//             >
//               <Search size={22} />
//             </NavLink>
//           </li>
//         </ul>
//       )}

//       {/* Custom Styles */}
//       <style>{`
//         .rp-text {
//           color: #0a0a8b;
//         }
//         .nav-hover {
//           transition: all 0.3s ease;
//         }
//         .nav-hover:hover {
//           text-decoration: underline;
//           color: #07435c;
//         }
//         .login-btn {
//           background-color: #235a72;
//           transition: all 0.3s ease;
//         }
//         .login-btn:hover {
//           background-color: #2794c2;
//           color: #fff;
//         }
//       `}</style>
//     </nav>
//   );
// };

// export default Navbar;
