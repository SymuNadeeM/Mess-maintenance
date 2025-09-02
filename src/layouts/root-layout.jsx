import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { useState } from "react";
import { BiArrowFromLeft } from "react-icons/bi";
import { Outlet } from "react-router";

const RootLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <main className="flex h-screen flex-col">
      <header>
        <Header />
      </header>

      <section className="relative flex flex-1">
        {/* Sidebar */}
        <aside
          className={`fixed left-0 top-[40px] hidden h-full transform border-r border-gray-scale400 bg-white transition-transform duration-500 ease-in-out md:block ${
            isSidebarOpen ? "w-[240px] xl:w-[320px]" : "w-[100px]"
          }`}
        >
          <Sidebar
            toggleSidebar={toggleSidebar}
            isSidebarOpen={isSidebarOpen}
          />
        </aside>

        {/* Content */}
        <div
          className={`flex-1 transition-all duration-500 ease-in-out ${
            isSidebarOpen ? "ml-0 md:ml-[240px] xl:ml-[320px]" : "ml-[100px]"
          }`}
        >
          {!isSidebarOpen && (
            <div className="absolute left-[60px] top-4 hidden md:block">
              <button
                onClick={toggleSidebar}
                className="flex h-8 w-8 items-center justify-center rounded bg-gray-overlay"
              >
                <BiArrowFromLeft size={24} />
              </button>
            </div>
          )}
          <Outlet />
        </div>
      </section>
    </main>
  );
};

export default RootLayout;
