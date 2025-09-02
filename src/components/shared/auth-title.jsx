import { Link } from "react-router";
import logoIcon from "/logo.png";

const AuthTitle = ({ title, des, email, phone_number }) => {
  return (
    <div className="space-y-3 sm:space-y-6">
      <Link
        to="/"
        className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-gradient-to-r from-[#8091FF] to-[#C4D2FF]"
      >
        <img
          className="w-6 brightness-0 invert-[1]"
          src={logoIcon}
          alt="logoIcon"
        />
      </Link>
      <div className="space-y-1 sm:space-y-2">
        <h3 className="font-sf-pro-display text-lg font-bold text-text-primary sm:text-2xl">
          {title}
        </h3>
        <p className="font-sf-pro-display text-sm font-normal text-text-secondary">
          {des}{" "}
          {email && (
            <span className="font-semibold text-text-primary">{email}</span>
          )}
          {phone_number && " & "}
          {phone_number && (
            <span className="font-semibold text-text-primary">
              {phone_number}
            </span>
          )}
        </p>
      </div>
    </div>
  );
};

export default AuthTitle;
