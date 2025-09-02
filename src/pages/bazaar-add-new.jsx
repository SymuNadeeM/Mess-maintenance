import AddBazaarNewList from "@/components/screens/bazaar/add-new-bazaar-list/add-bazaar-new-all-field";
import QuickAddBazaar from "@/components/screens/bazaar/add-new-bazaar-list/quick-add-bazaar";
import EntryPageHeading from "@/components/shared/entry-page-heading";

const BazaarAddNewPage = () => {
  return (
    <>
      <EntryPageHeading
        e_title="Add New Bazaar List"
        e_subtitle="Bazaar"
        e_link={"/bazaar"}
      />
      <div className="h-[calc(100vh-104px)] overflow-y-auto">
        <div className="grid xl:grid-cols-4">
          <div className="xl:col-span-3">
            <AddBazaarNewList />
          </div>
          <div className="xl:col-span-1">
            <QuickAddBazaar />
          </div>
        </div>
      </div>
    </>
  );
};

export default BazaarAddNewPage;
