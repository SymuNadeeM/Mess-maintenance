import { GiHotMeal, GiReceiveMoney } from "react-icons/gi";
import { LuCalculator, LuUsersRound } from "react-icons/lu";
import { PiCoinsThin, PiShoppingBagLight } from "react-icons/pi";
import { TbLayoutGrid } from "react-icons/tb";

export const menuLinks = [
  { href: "/", label: "Overview", icon: <TbLayoutGrid size={20} /> },
  {
    href: "/meal-calendar",
    label: "Meal Calendar",
    icon: <GiHotMeal size={20} />,
  },
  { href: "/bazaar", label: "Bazaar", icon: <PiShoppingBagLight size={20} /> },
  { divider: true },
  { href: "/receives", label: "Receives", icon: <GiReceiveMoney size={20} /> },
  { href: "/expenses", label: "Expenses", icon: <PiCoinsThin size={20} /> },
  { href: "/accounts", label: "Accounts", icon: <LuCalculator size={20} /> },
  { divider: true },
  { href: "/residents", label: "Residents", icon: <LuUsersRound size={20} /> },
];
