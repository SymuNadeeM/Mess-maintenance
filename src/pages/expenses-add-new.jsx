import ExpensesEntryForm from "@/components/screens/expenses/entry-form/expenses-entry-form";
import QuickExpenseAccount from "@/components/screens/expenses/entry-form/quick-expense-account";
import UploadExpense from "@/components/screens/expenses/entry-form/upload-expense";
import EntryPageHeading from "@/components/shared/entry-page-heading";

const ExpensesAddNewPage = () => {
  return (
    <>
      <EntryPageHeading
        e_title="Add New Expense Entry"
        e_subtitle="Expenses"
        e_link={"/expenses"}
      />
      <div className="h-[calc(100vh-104px)] overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4">
          <div className="lg:col-span-2">
            <ExpensesEntryForm />
          </div>
          <div className="lg:col-span-1">
            <UploadExpense />
          </div>
          <div className="lg:col-span-1">
            <QuickExpenseAccount />
          </div>
        </div>
      </div>
    </>
  );
};

export default ExpensesAddNewPage;
