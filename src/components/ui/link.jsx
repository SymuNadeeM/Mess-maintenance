import { cn } from "@/lib/utils";
import { NavLink } from "react-router";

export const Link = ({ href, className, children, ...props }) => {
  return (
    <NavLink
      to={href}
      className={cn("rounded-md px-3.5 py-2.5 text-sm font-medium", className)}
      {...props}
    >
      {children}
    </NavLink>
  );
};
