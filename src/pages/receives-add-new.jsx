import AddNewDropdown from "@/components/screens/receives/add-new-dropdown";
import EntryPageHeading from "@/components/shared/entry-page-heading";

const AddNewReceivePage = () => {
  return (
    <div>
      <EntryPageHeading
        e_title="Add New Receive Entry"
        e_subtitle="Receives"
        e_link={"/receives"}
      />
      {/* Main Section */}
      <div className="h-[calc(100vh-104px)] overflow-y-auto">
        <div className="grid h-full xl:grid-cols-2">
          <div className="h-full w-full border-r border-gray-overlay py-8">
            <AddNewDropdown />
            <div className="mt-6 w-full border-[1px] border-dashed border-gray-dashColor"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewReceivePage;
