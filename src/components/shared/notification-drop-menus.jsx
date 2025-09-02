import { Skeleton } from "@/components/ui/skeleton";
import { notificationsData } from "@/data/notifications";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

const NotificationDropDownMenu = ({ setNotify }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dropdownRef = useRef(null);

  // Simulate fetching notifications from an API
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        // Simulate network delay
        setTimeout(() => {
          setNotifications(notificationsData);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError("Failed to load notifications." + err);
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setNotify(false); // Close the dropdown if clicked outside
      }
    };

    // Add event listener for outside clicks
    document.addEventListener("mousedown", handleClickOutside);

    // Cleanup the event listener on component unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setNotify]);

  // Handle click to prevent event bubbling
  const handleClick = (event) => {
    event.stopPropagation();
  };

  // Render loading state
  if (loading) {
    return (
      <div className="border-stroke absolute right-1 top-[30px] z-50 mt-2.5 flex h-96 w-72 select-none flex-col rounded-sm border bg-white shadow-md md:right-1 md:w-80 lg:right-[120px]">
        <div className="flex h-full flex-col items-center justify-center gap-3">
          {Array.from({ length: 9 }).map((_, index) => (
            <Skeleton key={index} className="mx-auto h-[20px] w-[84%]" />
          ))}
        </div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="border-stroke absolute right-1 top-[30px] z-50 mt-2.5 flex h-96 w-72 select-none flex-col rounded-sm border bg-white shadow-md md:right-1 md:w-80 lg:right-[120px]">
        <div className="flex h-full items-center justify-center">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleClick}
      ref={dropdownRef}
      className="border-stroke absolute right-1 top-[30px] z-50 mt-2.5 flex h-96 w-72 select-none flex-col rounded-sm border bg-white shadow-md md:right-1 md:w-80 lg:right-[120px]"
    >
      {/* Header */}
      <div className="px-4 py-3 text-[0.875rem] text-sm font-medium text-primary">
        Notifications
      </div>

      {/* Notification List */}
      <ul className="scrollbar-hide mb-3 flex h-auto flex-col overflow-y-auto">
        {notifications.map((notification) => (
          <li key={notification.id}>
            <Link
              className="border-stroke flex flex-col gap-3 border-t px-4 py-3 hover:bg-gray-100"
              to={`notification/${notification.title.split(" ").join("-").toLowerCase()}`}
            >
              <p className="text-sm text-gray-scale700">
                <span className="text-black">{notification.title} </span>
                {notification.message}
              </p>
              <p className="text-xs text-gray-scale700">{notification.date}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationDropDownMenu;
