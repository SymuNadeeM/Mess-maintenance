import { Link } from "@/components/ui/link";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="flex h-auto min-h-screen w-full items-center justify-center bg-[url('/auth-bg.svg')] bg-cover bg-no-repeat px-2 py-6 sm:px-0 xl:py-12">
      <Outlet />
      <div className="absolute bottom-4 left-4 text-sm text-[#091142]">
        A products of{" "}
        <Link
          href="https://nurit.io"
          target="_blank"
          className="p-0 font-semibold text-primary"
        >
          Nurit
        </Link>
      </div>
    </div>
  );
};

export default AuthLayout;
