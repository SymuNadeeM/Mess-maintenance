import { pathnames } from "@/constants/pathnames.constants";
import {
  acceptMessInvitation,
  bulkInviteMessMembers,
  createMess,
  getAllMesses,
  getMessById,
  inviteMessMember,
  processInvitationAcceptance,
  searchMessMembers,
  updateMess,
} from "@/services/queries/mess-services";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

const useMess = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Create mess form
  const createMessForm = useForm({
    defaultValues: {
      type: "",
      name: "",
      logo: "",
      address: "",
      phone: "",
      capacity: "",
      isActive: true,
    },
  });

  // Update mess form
  const updateMessForm = useForm({
    defaultValues: {
      type: "",
      name: "",
      logo: "",
      address: "",
      phone: "",
      capacity: "",
      isActive: true,
    },
  });

  // Invite member form
  const inviteMemberForm = useForm({
    defaultValues: {
      email: "",
      phone: "",
      role: "member",
    },
  });

  // Bulk invite form
  const bulkInviteForm = useForm({
    defaultValues: {
      members: [],
    },
  });

  // Search members form
  const searchMembersForm = useForm({
    defaultValues: {
      query: "",
      limit: 10,
      offset: 0,
    },
  });

  // Get all messes query
  const {
    data: allMesses,
    isLoading: isLoadingMesses,
    error: messesError,
    refetch: refetchMesses,
  } = useQuery({
    queryKey: ["messes"],
    queryFn: getAllMesses,
    staleTime: 1000 * 60 * 5, // 5 minutes
    cacheTime: 1000 * 60 * 30, // 30 minutes
  });

  // Get mess by ID query (disabled by default, enable when needed)
  const GetMessByIdQuery = (messId) => {
    return useQuery({
      queryKey: ["mess", messId],
      queryFn: () => getMessById(messId),
      enabled: !!messId,
      staleTime: 1000 * 60 * 5,
      cacheTime: 1000 * 60 * 30,
    });
  };

  // Create mess mutation
  const createMessMutation = useMutation({
    mutationFn: createMess,
    onSuccess: (data) => {
      console.log("Mess created successfully:", data);

      // Invalidate and refetch messes
      queryClient.invalidateQueries({ queryKey: ["messes"] });

      // Reset form
      createMessForm.reset();

      // Navigate to next step or home
      navigate(pathnames.auth.inviteUser);
    },
    onError: (error) => {
      console.error("Mess creation failed:", error.message);
    },
  });

  // Update mess mutation
  const updateMessMutation = useMutation({
    mutationFn: ({ messId, messData }) => updateMess(messId, messData),
    onSuccess: (data, variables) => {
      console.log("Mess updated successfully:", data);

      // Invalidate specific mess and all messes
      queryClient.invalidateQueries({ queryKey: ["mess", variables.messId] });
      queryClient.invalidateQueries({ queryKey: ["messes"] });

      // Reset form
      updateMessForm.reset();
    },
    onError: (error) => {
      console.error("Mess update failed:", error.message);
    },
  });

  const deleteMess = (messId) => {
    deleteMessMutation.mutate(messId);
  };

  // Delete mess mutation
  const deleteMessMutation = useMutation({
    mutationFn: deleteMess,
    onSuccess: (data, messId) => {
      console.log("Mess deleted successfully:", data);

      // Remove from cache
      queryClient.removeQueries({ queryKey: ["mess", messId] });
      queryClient.invalidateQueries({ queryKey: ["messes"] });
    },
    onError: (error) => {
      console.error("Mess deletion failed:", error.message);
    },
  });

  // Invite member mutation
  const inviteMemberMutation = useMutation({
    mutationFn: inviteMessMember,
    onSuccess: (data) => {
      console.log("Member invited successfully:", data);

      // Reset form
      inviteMemberForm.reset();

      // Optionally invalidate members query if you have one
      queryClient.invalidateQueries({ queryKey: ["messMembers"] });
    },
    onError: (error) => {
      console.error("Member invitation failed:", error.message);
    },
  });

  // Bulk invite members mutation
  const bulkInviteMembersMutation = useMutation({
    mutationFn: bulkInviteMessMembers,
    onSuccess: (data) => {
      console.log("Bulk invitations sent successfully:", data);

      // Reset form
      bulkInviteForm.reset();

      // Invalidate members query
      queryClient.invalidateQueries({ queryKey: ["messMembers"] });
    },
    onError: (error) => {
      console.error("Bulk invitation failed:", error.message);
    },
  });

  // Accept invitation mutation
  const acceptInvitationMutation = useMutation({
    mutationFn: acceptMessInvitation,
    onSuccess: (data) => {
      console.log("Invitation accepted successfully:", data);

      // Invalidate user and messes queries
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["messes"] });

      // Navigate to mess dashboard or home
      navigate(pathnames.root.home);
    },
    onError: (error) => {
      console.error("Accept invitation failed:", error.message);
    },
  });

  // Process invitation acceptance mutation
  const processInvitationMutation = useMutation({
    mutationFn: processInvitationAcceptance,
    onSuccess: (data) => {
      console.log("Invitation processed successfully:", data);

      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["messes"] });
    },
    onError: (error) => {
      console.error("Process invitation failed:", error.message);
    },
  });

  // Search members mutation (using mutation for dynamic search)
  const searchMembersMutation = useMutation({
    mutationFn: searchMessMembers,
    onSuccess: (data) => {
      console.log("Members search successful:", data);
    },
    onError: (error) => {
      console.error("Members search failed:", error.message);
    },
  });

  // Form submit handlers
  const onSubmitCreateMess = async (data) => {
    createMessMutation.mutate(data);
  };

  const onSubmitUpdateMess = async (messId, data) => {
    updateMessMutation.mutate({ messId, messData: data });
  };

  const onSubmitInviteMember = async (data) => {
    inviteMemberMutation.mutate(data);
  };

  const onSubmitBulkInvite = async (data) => {
    bulkInviteMembersMutation.mutate(data);
  };

  const onSubmitSearchMembers = async (data) => {
    searchMembersMutation.mutate(data);
  };

  // Utility functions
  const acceptInvitation = () => {
    acceptInvitationMutation.mutate();
  };

  const processInvitation = () => {
    processInvitationMutation.mutate();
  };

  // Populate update form with existing mess data
  const populateUpdateForm = (messData) => {
    updateMessForm.reset({
      type: messData.type || "",
      name: messData.name || "",
      logo: messData.logo || "",
      address: messData.address || "",
      phone: messData.phone || "",
      capacity: messData.capacity || "",
      isActive: messData.isActive ?? true,
    });
  };

  return {
    // React Hook Form functions
    // Create mess form
    createMessRegister: createMessForm.register,
    createMessHandleSubmit: createMessForm.handleSubmit,
    createMessErrors: createMessForm.formState.errors,
    createMessReset: createMessForm.reset,
    createMessWatch: createMessForm.watch,
    createMessSetValue: createMessForm.setValue,

    // Update mess form
    updateMessRegister: updateMessForm.register,
    updateMessHandleSubmit: updateMessForm.handleSubmit,
    updateMessErrors: updateMessForm.formState.errors,
    updateMessReset: updateMessForm.reset,
    updateMessWatch: updateMessForm.watch,
    updateMessSetValue: updateMessForm.setValue,

    // Invite member form
    inviteMemberRegister: inviteMemberForm.register,
    inviteMemberHandleSubmit: inviteMemberForm.handleSubmit,
    inviteMemberErrors: inviteMemberForm.formState.errors,
    inviteMemberReset: inviteMemberForm.reset,

    // Bulk invite form
    bulkInviteRegister: bulkInviteForm.register,
    bulkInviteHandleSubmit: bulkInviteForm.handleSubmit,
    bulkInviteErrors: bulkInviteForm.formState.errors,
    bulkInviteReset: bulkInviteForm.reset,

    // Search members form
    searchMembersRegister: searchMembersForm.register,
    searchMembersHandleSubmit: searchMembersForm.handleSubmit,
    searchMembersErrors: searchMembersForm.formState.errors,

    // Forms (if you need the full form objects)
    createMessForm,
    updateMessForm,
    inviteMemberForm,
    bulkInviteForm,
    searchMembersForm,

    // Queries data
    allMesses,
    isLoadingMesses,
    messesError,
    refetchMesses,
    GetMessByIdQuery,

    // Mutations
    createMessMutation,
    updateMessMutation,
    deleteMessMutation,
    inviteMemberMutation,
    bulkInviteMembersMutation,
    acceptInvitationMutation,
    processInvitationMutation,
    searchMembersMutation,

    // Submit handlers
    onSubmitCreateMess,
    onSubmitUpdateMess,
    onSubmitInviteMember,
    onSubmitBulkInvite,
    onSubmitSearchMembers,

    // Utility functions
    acceptInvitation,
    processInvitation,
    deleteMess,
    populateUpdateForm,

    // Loading states
    isCreatingMess: createMessMutation.isLoading,
    isUpdatingMess: updateMessMutation.isLoading,
    isDeletingMess: deleteMessMutation.isLoading,
    isInvitingMember: inviteMemberMutation.isLoading,
    isBulkInviting: bulkInviteMembersMutation.isLoading,
    isAcceptingInvitation: acceptInvitationMutation.isLoading,
    isProcessingInvitation: processInvitationMutation.isLoading,
    isSearchingMembers: searchMembersMutation.isLoading,

    // Search results
    searchResults: searchMembersMutation.data,
  };
};

export default useMess;
