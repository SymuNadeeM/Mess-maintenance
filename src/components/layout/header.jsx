import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "@/components/ui/link";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import useAuthentication from "@/hooks/use-authentication";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { MdMenuOpen } from "react-icons/md";
import bellIcon from "../../assets/icons/bell-icon.svg";
import messageIcon from "../../assets/icons/chat-message.svg";
import downIcon from "../../assets/icons/drop-down.svg";
import userPic from "../../assets/images/user.svg";
import NotificationDropDownMenu from "../shared/notification-drop-menus";
import MenuBar from "./menu";
import logoIcon from "/logo.png";

const Header = () => {
  const [notify, setNotify] = useState(false);

  // Get the logout function from the authentication hook
  const { logout, currentUser } = useAuthentication();

  // handle notify
  const handleNotify = () => {
    setNotify(!notify);
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
      window.location.reload();
    }
  };

  return (
    <div className="flex h-10 w-full items-center justify-between gap-2 bg-gradient-to-r from-[#5B65F9] to-[#A0B5FF] px-2 sm:px-4">
      {/* menubar */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger className="h-auto">
            <MdMenuOpen className="mt-1 h-6 w-6 text-white" />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle />
              <SheetDescription />
              <MenuBar />
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </div>
      {/* logo */}
      <Link href={"/"} className="inline-flex items-center gap-1">
        <img
          className="w-5 brightness-0 invert-[1] lg:w-6"
          src={logoIcon}
          alt="logoIcon"
        />
        <h3 className="font-sf-pro-display text-lg font-semibold text-white">
          Chilekotha
        </h3>
      </Link>
      {/* search */}
      <div className="hidden h-8 w-[280px] items-center justify-between gap-2 rounded border border-white/[16%] bg-white/[8%] px-1 py-1 sm:flex sm:w-[400px] sm:px-2">
        <div className="flex w-[85%] items-center gap-1 sm:gap-2">
          <CiSearch size={26} className="text-white" />
          <input
            type="text"
            placeholder="Search"
            className="h-full w-full bg-transparent font-sf-pro-display text-white outline-none placeholder:text-white"
          />
        </div>
        <p className="font-sf-pro-display text-xs font-bold text-white">
          ctrl + k
        </p>
      </div>
      {/* all button and user */}
      <div className="flex h-8 items-center">
        <div className="flex items-center gap-[2px] sm:gap-1">
          <button
            onClick={handleNotify}
            className="flex h-6 w-6 items-center justify-center sm:h-8 sm:w-8"
          >
            <img src={bellIcon} alt="bellIcon" />
          </button>
          {notify && <NotificationDropDownMenu setNotify={setNotify} />}
          <button className="flex h-6 w-6 items-center justify-center sm:h-8 sm:w-8">
            <img src={messageIcon} alt="messageIcon" />
          </button>
        </div>
        <div className="mx-1 h-[26.5px] w-[1px] bg-gray-scale400 sm:mx-2"></div>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <div className="flex h-8 w-[52px] cursor-pointer items-center gap-1 rounded-full bg-white/[16%] p-1">
              <div className="h-6 w-6 rounded-full">
                <img src={userPic} alt="userPic" />
              </div>
              <div>
                <img src={downIcon} alt="downIcon" />
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <p className="hidden w-full cursor-not-allowed bg-gray-200 px-4 py-2 lg:block">
                {currentUser?.data?.email}
              </p>
            </DropdownMenuItem>{" "}
            <DropdownMenuItem>
              <Link href="/user/profile">Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/user/setting">Setting</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <button onClick={handleLogout} className="px-4 py-2">
                Logout
              </button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default Header;
