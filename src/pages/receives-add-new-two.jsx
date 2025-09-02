import ReceiveEntryLeft from "@/components/screens/receives/receives-enty-left";
import ReceiveEntryRight from "@/components/screens/receives/receives-enty-right";
import EntryPageHeading from "@/components/shared/entry-page-heading";
const AddNewMemberTwo = () => {
  return (
    <>
      <EntryPageHeading
        e_title="Add New Receive Entry"
        e_subtitle="Receives"
        e_link={"/receives"}
      />
      {/* Main Section */}
      <div className="h-[calc(100vh-104px)] overflow-y-auto">
        <div className="grid h-full xl:grid-cols-2">
          <ReceiveEntryLeft />
          <ReceiveEntryRight />
        </div>
      </div>
    </>
  );
};

export default AddNewMemberTwo;
