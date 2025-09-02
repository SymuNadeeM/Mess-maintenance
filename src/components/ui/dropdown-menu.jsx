import { cn } from "@/lib/utils";
import { createContext, useContext, useState } from "react";

// Context to manage dropdown state
const DropdownMenuContext = createContext();

const DropdownMenu = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <DropdownMenuContext.Provider value={{ isOpen, toggleMenu, closeMenu }}>
      <div className="relative flex items-center">{children}</div>
    </DropdownMenuContext.Provider>
  );
};

const DropdownMenuTrigger = ({ children, className = "" }) => {
  const { toggleMenu } = useContext(DropdownMenuContext);

  return (
    <button onClick={toggleMenu} className={cn("", className)}>
      {children}
    </button>
  );
};

const DropdownMenuContent = ({ children, className = "" }) => {
  const { isOpen, closeMenu, toggleMenu } = useContext(DropdownMenuContext);

  return (
    isOpen && (
      <div
        onClick={toggleMenu}
        className={`absolute right-0 top-full z-50 mt-2 min-w-32 rounded-md border bg-white shadow-lg ${className}`}
        onMouseLeave={closeMenu} // Optional: Close on mouse leave
      >
        {children}
      </div>
    )
  );
};

const DropdownMenuLabel = ({ children, className = "" }) => {
  return (
    <div className={`px-4 py-2 text-sm font-medium text-gray-700 ${className}`}>
      {children}
    </div>
  );
};

const DropdownMenuItem = ({ children, className = "" }) => {
  return (
    <div
      className={`inline-flex w-full items-center gap-2 text-sm text-gray-700 hover:bg-gray-100 focus:outline-none ${className}`}
    >
      {children}
    </div>
  );
};

const DropdownMenuSeparator = ({ className = "" }) => {
  return <div className={`my-1 border-t ${className}`}></div>;
};

export {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
};
