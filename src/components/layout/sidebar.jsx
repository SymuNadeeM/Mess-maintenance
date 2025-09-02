import { menuLinks } from "@/data/menu.items";
import { NavLink } from "react-router-dom";
import toggleLeft from "../../assets/icons/line-left-toggle.svg";

// Data object for links

const Sidebar = ({ toggleSidebar, isSidebarOpen }) => {
  return (
    <div
      className={`flex h-full flex-col border-r transition-all duration-500 ease-in-out ${
        isSidebarOpen ? "w-[240px] xl:w-[320px]" : "w-[100px]"
      }`}
    >
      {/* Heading with Button */}
      <div className="side-head-shadow flex h-16 w-full items-center justify-between gap-2 bg-white p-3">
        <div className="flex h-10 items-center gap-2 rounded-lg py-1 pl-1 pr-4">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-gray-scale200">
            <h3 className="text-xl font-bold text-foreground">N</h3>
          </div>
          {isSidebarOpen && (
            <span className="ml-2 font-medium text-gray-scale700">
              Nurit Family Mess
            </span>
          )}
        </div>
        {isSidebarOpen && (
          <button
            onClick={toggleSidebar}
            className="flex h-8 w-8 items-center justify-center rounded bg-gray-overlay"
          >
            <img src={toggleLeft} alt="toggleLeft" />
          </button>
        )}
      </div>

      {/* Sidebar Links */}
      <div className="flex-1 bg-white p-4">
        {isSidebarOpen && (
          <h4 className="text-xs font-normal text-gray-scale700">Main Menu</h4>
        )}
        <ul className={`mt-4 space-y-[2px] ${!isSidebarOpen ? "px-2" : ""}`}>
          {menuLinks.map((link, index) =>
            link.divider ? (
              isSidebarOpen && (
                <div key={index} className="my-2">
                  <div className="border-t-2 border-dashed border-gray-dashColor"></div>
                </div>
              )
            ) : (
              <li key={link.href} className="relative">
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    `relative flex items-center gap-4 rounded ${isSidebarOpen ? "px-3" : "px-4"} py-2.5 text-base font-medium ${
                      isActive
                        ? "bg-blue-activeLight text-primary"
                        : "bg-white text-gray-scale700 duration-300 hover:bg-primary-50 hover:text-primary hover:underline"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.icon}
                      {isSidebarOpen && link.label}
                      {isActive && isSidebarOpen && (
                        <div className="absolute left-[-2px] top-[10px] h-6 w-[4px] rounded-full bg-primary"></div>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ),
          )}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
