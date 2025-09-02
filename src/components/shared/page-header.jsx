import { Link } from "@/components/ui/link";

const PageHeading = ({ title, url, urlName, icon: Icon }) => {
  return (
    <div className="page-head-shadow flex h-16 w-full items-center justify-between border-b bg-white px-4">
      <h2 className="text-base font-semibold text-foreground xl:text-2xl">
        {title}
      </h2>
      <Link
        to={url}
        className="flex h-8 min-w-[81px] items-center gap-1 rounded bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-400 hover:underline"
      >
        {Icon && <Icon size={22} />} {urlName}
      </Link>
    </div>
  );
};

export default PageHeading;
