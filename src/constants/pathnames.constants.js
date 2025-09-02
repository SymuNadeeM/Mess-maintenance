export const pathnames = {
  // Root Layout Routes
  root: {
    home: "/",
    mealCalendar: "/meal-calendar",

    // Bazaar Routes
    bazaar: {
      root: "/bazaar",
      addNew: "/bazaar/bazaar-add-new",
    },

    // Expenses Routes
    expenses: {
      root: "/expenses",
      addNew: "/expenses/expenses-add-new",
      fromBazaar: "/expenses/expenses-from-bazaar",
    },

    // Receives Routes
    receives: {
      root: "/receives",
      addNew: "/receives/receive-add-new",
      addNewTwo: "/receives/receive-add-new-two",
    },

    accounts: "/accounts",
    residents: "/residents",
  },

  // Auth Layout Routes
  auth: {
    root: "/auth",
    signIn: "/auth/sign-in",
    signUp: "/auth/sign-up",
    forgotPassword: "/auth/forgot-password",
    setNewPassword: "/auth/set-new-password",
    setPassword: "/auth/set-password",
    resetDone: "/auth/reset-done",
    resetPassword: "/auth/reset-password",
    sendOtp: "/auth/send-otp",
    createMessProfile: "/auth/create-mess-profile",
    inviteUser: "/auth/invite-user",
  },

  // Error Routes
  error: "/*",
};
