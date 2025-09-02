import ExpensesTable from "@/components/screens/expenses/expenses-table";
import PageHeading from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { FiPlus } from "react-icons/fi";
import { LiaFilterSolid } from "react-icons/lia";

const ExpensesPage = () => {
  return (
    <div>
      <PageHeading
        title="Expenses"
        url={"/expenses/expenses-add-new"}
        urlName="New"
        icon={FiPlus}
      />

      {/* main section */}
      <div className="h-[calc(100vh-104px)] overflow-y-auto">
        <div className="flex items-center px-4 py-6 h-20">
          <div className="flex items-center gap-1">
            <LiaFilterSolid size={22} className="text-text-secondary" />
            <p className="text-sm font-normal text-gray-scale700">Filter :</p>
          </div>
          <div className="mx-4 h-8 w-[1px] bg-gray-overlay"></div>
          <Button className="h-8 rounded border border-gray-dashColor bg-white px-5 text-sm font-semibold text-gray-scale1100 hover:bg-primary-100 hover:underline">
            Add Filter
          </Button>
        </div>
        <ExpensesTable />
      </div>
    </div>
  );
};

export default ExpensesPage;
