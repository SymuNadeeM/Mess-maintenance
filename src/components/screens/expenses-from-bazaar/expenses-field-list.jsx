import DateIdAndMethod from "./date-id-and-method";
import TotalBazaarExpenses from "./total-bazar-expenses";

const ExpenseFieldList = () => {
  return (
    <div className="border-r border-gray-overlay h-full">
      <TotalBazaarExpenses />
      <DateIdAndMethod />
    </div>
  );
};

export default ExpenseFieldList;
