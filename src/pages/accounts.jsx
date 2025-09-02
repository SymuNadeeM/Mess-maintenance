import PageHeading from "@/components/shared/page-header";

const AccountPage = () => {
  return (
    <div>
      <PageHeading title="Account" url={"#"} urlName="Add new Account" />
      <div className="h-[calc(100vh-104px)] overflow-y-auto">Account Pages is running</div>
    </div>
  );
};

export default AccountPage;
