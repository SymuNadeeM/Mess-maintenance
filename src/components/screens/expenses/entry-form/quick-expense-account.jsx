import { useState } from "react";
import AddNewTabForm from "./add-new-tab-form";
import BazaarTabDetails from "./bazar-tab-details";
import SearchTabDetails from "./search-tab-details";
import UtilitiesTabDetails from "./utilities-tab-details";

const QuickExpenseAccount = () => {
  // State to track the active tab
  const [activeTab, setActiveTab] = useState("bazaar");

  // Tabs data
  const tabs = [
    { id: "bazaar", label: "Bazaar" },
    { id: "utilities", label: "Utilities" },
    { id: "search", label: "Search" },
    { id: "addNew", label: "Add new" },
  ];

  // Content for each tab
  const tabContent = {
    bazaar: <BazaarTabDetails />,
    utilities: <UtilitiesTabDetails />,
    search: <SearchTabDetails />,
    addNew: <AddNewTabForm/>,
  };

  return (
    <div className="h-full bg-white">
      <div className="p-6">
        <h4 className="font-semibold text-gray-scale700">
          Quick add expense account
        </h4>
      </div>
      {/* Tabs */}
      <div className="flex h-[30px] w-full items-center border-b border-gray-overlay px-6">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`flex h-full cursor-pointer items-center px-3 text-sm ${
              activeTab === tab.id
                ? "text-blue bg-blue-activeTab border-b border-primary text-primary"
                : "text-text-secondary"
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </div>
        ))}
      </div>
      {/* Tab Content */}
      <div className="text-gray-scale600">{tabContent[activeTab]}</div>
    </div>
  );
};

export default QuickExpenseAccount;
