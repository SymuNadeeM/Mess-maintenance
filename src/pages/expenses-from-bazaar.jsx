import ExpenseFieldList from "@/components/screens/expenses-from-bazaar/expenses-field-list";
import UploadExpenseBazaar from "@/components/screens/expenses-from-bazaar/upload-expenses-bazaar";
import EntryPageHeading from "@/components/shared/entry-page-heading";

const ExpensesFromBazaar = () => {
  return (
    <>
      <EntryPageHeading
        e_title="Add New Expense Entry"
        e_subtitle="Expenses"
        e_link={"/expenses"}
      />
      <div className="h-[calc(100vh-104px)] overflow-y-auto">
        <div className="grid h-full xl:grid-cols-4">
          <div className="xl:col-span-3">
            <ExpenseFieldList />
          </div>
          <div className="xl:col-span-1">
            <UploadExpenseBazaar />
          </div>
        </div>
      </div>
    </>
  );
};

export default ExpensesFromBazaar;
