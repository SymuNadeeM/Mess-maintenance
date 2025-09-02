import HeadingBreadcrumb from "@/components/shared/heading-breadcrumb";

const HomePage = () => {
  return (
    <>
      <HeadingBreadcrumb title="Overview" />
      {/* main section */}
      <div className="h-[calc(100vh-104px)] overflow-y-auto">
        <div className="p-10">
          <h1 className="text-2xl uppercase text-primary">
            Your Mess is running successfully.
          </h1>
        </div>
      </div>
    </>
  );
};

export default HomePage;
