import { HiOutlineChevronRight } from "react-icons/hi2";
import { Link } from "react-router";

const HeadingBreadcrumb = ({ title, breadcrumbs = [] }) => {
  return (
    <div className="page-head-shadow flex h-16 w-full items-center bg-white px-4">
      <div>
        <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
        {breadcrumbs.map((item, index) => (
          <div key={index} className="inline-flex items-center gap-1">
            <Link
              to={item?.url}
              className="inline-block p-0 text-sm font-normal text-gray-scale700"
            >
              {item?.path_name}
            </Link>
            {index !== breadcrumbs.length - 1 && (
              <HiOutlineChevronRight size={20} className="text-gray-scale700" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeadingBreadcrumb;
