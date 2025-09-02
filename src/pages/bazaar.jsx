import BazaarCompletedPage from "@/components/screens/bazaar/bazaar-completed";
import BazaarInCompletedPage from "@/components/screens/bazaar/bazaar-incomplete";
import PageHeading from "@/components/shared/page-header";
import { bazaarTabItems } from "@/data/bazaar-tab-item";
import { useState } from "react";
import { IoCheckmarkDoneOutline } from "react-icons/io5";
const tabContents = {
  MT001: <BazaarInCompletedPage key="tab-1" />,
  MT002: <BazaarCompletedPage key="tab-2" />,
};

const BazaarPage = () => {
  const [activeTab, setActiveTab] = useState("MT001");

  return (
    <div>
      <PageHeading title="Bazaar" url={"/bazaar/bazaar-add-new"} urlName="Add new bazaar" />
      <div className="h-[calc(100vh-104px)] overflow-y-auto">
        <div className="grid h-full grid-cols-9">
          {/* Tabs Section */}
          <div className="scrollbar-hide col-span-2 h-full overflow-y-auto">
            {bazaarTabItems.map((tab) => (
              <div
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer space-y-2 xl:space-y-6 rounded-lg p-2 xl:p-6 ${
                  activeTab === tab.id
                    ? "border-r border-primary bg-white"
                    : "border-b border-gray-overlay bg-transparent duration-300 hover:bg-gray-overlay"
                }`}
              >
                <div className="flex flex-col xl:flex-row items-center justify-between">
                  <p className="text-xs xl:text-sm font-semibold text-gray-scale700">
                    {tab.t_date}
                  </p>
                  {tab.type === "INCOMPLETE" ? (
                    <div className="flex items-center gap-1 text-[10px] xl:text-xs font-semibold text-secondary">
                      <div className="flex xl:h-5 xl:w-5 items-center xl:justify-center">
                        <div className="h-[10px] w-[10px] rounded-full bg-secondary"></div>
                      </div>
                      <p className="uppercase">{tab.type}</p>
                    </div>
                  ) : (
                    ""
                  )}
                  {tab.type === "COMPLETED" ? (
                    <div className="flex items-center gap-1 text-[10px] xl:text-xs font-semibold text-success">
                      <div className="flex xl:h-5 xl:w-5 items-center justify-center">
                        <div className="h-[10px] w-[10px] rounded-full bg-success"></div>
                      </div>

                      <p className="uppercase">{tab.type}</p>
                    </div>
                  ) : (
                    ""
                  )}
                  {tab.type === "SUBMITTED" ? (
                    <div className="flex items-center gap-1 text-[10px] xl:text-xs font-semibold text-success">
                      <IoCheckmarkDoneOutline size={20} />
                      <p className="uppercase">{tab.type}</p>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
                <div className="flex items-end gap-2">
                  <h3 className="text-xl xl:text-[32px] font-light text-text-primary">
                    {tab.items}
                  </h3>
                  <p className="pb-2 text-xs xl:text-sm font-normal text-text-primary">
                    Items
                  </p>
                </div>
                <div className="flex flex-col lg:flex-row items-center gap-2">
                  <div className="h-6 w-6">
                    <img src={tab.t_subImg} alt={tab.id} />
                  </div>
                  <div>
                    <p className="text-sm font-normal text-text-primary">
                      {tab.t_subName}
                    </p>
                    <p className="text-xs font-normal text-text-secondary">
                      ID: {tab.t_subId}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Main Content Section */}
          <div className="col-span-7 bg-white">{tabContents[activeTab]}</div>
        </div>
      </div>
    </div>
  );
};

export default BazaarPage;
