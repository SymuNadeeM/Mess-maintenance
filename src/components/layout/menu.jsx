import { menuLinks } from "@/data/menu.items";
import { NavLink } from "react-router";

const MenuBar = () => {
  return (
    <div>
      <div className="flex h-10 items-center gap-2 rounded-lg py-1 pl-1 pr-4">
        <div className="flex h-8 w-8 items-center justify-center rounded bg-gray-scale200">
          <h3 className="text-xl font-bold text-foreground">N</h3>
        </div>

        <span className="ml-2 font-medium text-gray-scale700">
          Nurit Family Mess
        </span>
      </div>
      <ul className={`mt-4 space-y-[2px] px-2`}>
        {menuLinks.map((link, index) =>
          link.divider ? (
            <div key={index} className="my-2">
              <div className="border-t-2 border-dashed border-gray-dashColor"></div>
            </div>
          ) : (
            <li key={link.href} className="relative">
              <NavLink
                to={link.href}
                className={({ isActive }) =>
                  `relative flex items-center gap-4 rounded px-3 py-2.5 text-base font-medium ${
                    isActive
                      ? "bg-blue-activeLight text-primary"
                      : "bg-white text-gray-scale700 duration-300 hover:bg-primary-50 hover:text-primary hover:underline"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.icon}
                    {link.label}
                    {isActive && (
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
  );
};

export default MenuBar;
