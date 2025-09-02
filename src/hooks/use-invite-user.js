import { useModalContext } from "@/context/ModalContext";

export const useInviteUser = () => {
  const { modals, openModal, closeModal } = useModalContext();
  return {
    isDialogOpen: modals["inviteUser"] || false,
    openDialog: () => openModal("inviteUser"),
    closeDialog: () => closeModal("inviteUser"),
  };
};
