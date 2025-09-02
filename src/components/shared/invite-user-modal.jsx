import { useInviteUser } from "@/hooks/use-invite-user";
import closeIcon from "../../assets/icons/close-icon.svg";
import info from "../../assets/icons/info-icon.svg";
import {
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
} from "../ui/alert-dialog";
import { Button } from "../ui/button";
import DynamicSingleDropdown from "./dynamic-single-dropdown";
import Modal from "./modal";
const InviteUserModal = () => {
  const { isDialogOpen, closeDialog } = useInviteUser();
  const tpeOfUser = ["Resident", "Manager", "Guest"];

  return (
    <Modal isDialogOpen={isDialogOpen} closeDialog={closeDialog}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogDescription>
            <div className="flex items-start justify-between px-3 pt-3">
              <div className="space-y-2 pl-3 pt-3">
                <p className="font-bold text-text-primary">Invite user</p>
                <p className="text-sm leading-4 text-text-secondary">
                  Type the email of the person to invite and pick their access
                  level.
                </p>
              </div>
              <button onClick={closeDialog}>
                <img src={closeIcon} alt="closeIcon" />
              </button>
            </div>
            <div className="space-y-2 px-6 pb-6 pt-12">
              <DynamicSingleDropdown data={tpeOfUser} />
              <div className="border-top-left-right-textarea">
                <div className="border-bottom-only-textarea">
                  <textarea
                    placeholder="Enter email here"
                    className="min-h-16 w-full rounded bg-white py-2 pl-3 pr-2 text-sm outline-none placeholder:text-gray-scale500A"
                  ></textarea>
                </div>
              </div>
              <div className="flex items-start gap-1">
                <img src={info} alt="info" />
                <p className="text-sm leading-4 text-gray-scale700">
                  Add multiple emails by separating them with ( , ) commas.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end pb-6 pr-6">
              <Button onClick={closeDialog} className="min-w-[74px] rounded hover:underline">Invite</Button>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
      </AlertDialogContent>
    </Modal>
  );
};

export default InviteUserModal;
