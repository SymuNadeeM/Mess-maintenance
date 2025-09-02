import ResidentsTable from "@/components/screens/residents/residentsTable";
import InviteUserModal from "@/components/shared/invite-user-modal";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { useInviteUser } from "@/hooks/use-invite-user";
import { FiPlus } from "react-icons/fi";
import { LiaFilterSolid } from "react-icons/lia";

const ResidentsPage = () => {
  const { openDialog } = useInviteUser();
  return (
    <div>
      <div className="page-head-shadow flex h-16 w-full items-center justify-between bg-white px-4">
        <h2 className="text-2xl font-semibold text-foreground">Residents</h2>
        <div className="flex items-center gap-1">
          <Link
            to={"#"}
            className="flex h-8 min-w-[104px] items-center gap-1 rounded border border-primary bg-white px-5 text-sm font-semibold text-text-primary duration-300 hover:bg-primary-400 hover:text-white hover:underline"
          >
            <FiPlus size={22} /> Create user manually
          </Link>

          <button
            onClick={openDialog}
            className="flex h-8 min-w-[104px] items-center gap-1 rounded bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-400 hover:underline"
          >
            Invite user
          </button>
        </div>
      </div>
      {/* main section */}
      <div className="h-[calc(100vh-104px)] overflow-y-auto">
        <div className="flex h-20 items-center px-4 py-6">
          <div className="flex items-center gap-1">
            <LiaFilterSolid size={22} className="text-text-secondary" />
            <p className="text-sm font-normal text-gray-scale700">Filter :</p>
          </div>
          <div className="mx-4 h-8 w-[1px] bg-gray-overlay"></div>
          <Button className="h-8 rounded border border-gray-dashColor bg-white px-5 text-sm font-semibold text-gray-scale1100 hover:bg-primary-100 hover:underline">
            Add Filter
          </Button>
        </div>
        <ResidentsTable />
      </div>
      <InviteUserModal />
    </div>
  );
};

export default ResidentsPage;
