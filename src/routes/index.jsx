import { pathnames } from "@/constants/pathnames.constants";
import AuthLayout from "@/layouts/auth-layout";
import RootLayout from "@/layouts/root-layout";
import AccountPage from "@/pages/accounts";
import BazaarPage from "@/pages/bazaar";
import BazaarAddNewPage from "@/pages/bazaar-add-new";
import CreateMessProfilePage from "@/pages/create-mess-profile";
import ExpensesPage from "@/pages/expenses";
import ExpensesAddNewPage from "@/pages/expenses-add-new";
import ExpensesFromBazaar from "@/pages/expenses-from-bazaar";
import ForgotPasswordPage from "@/pages/forgot-password";
import HomePage from "@/pages/home";
import InviteUser from "@/pages/invite-user";
import LoginPage from "@/pages/login";
import MealCalendarPage from "@/pages/meal-calendar";
import ErrorPage from "@/pages/not-found";
import ReceivesPage from "@/pages/receives";
import AddNewReceivePage from "@/pages/receives-add-new";
import AddNewMemberTwo from "@/pages/receives-add-new-two";
import RegisterPage from "@/pages/register";
import ResetDonePage from "@/pages/reset-done";
import ResetPasswordPage from "@/pages/reset-password";
import ResidentsPage from "@/pages/residents";
import SendOtpPage from "@/pages/send-otp";
import SetNewPasswordPage from "@/pages/set-new-password";
import SetPasswordPage from "@/pages/set-password";
import { BrowserRouter, Route, Routes } from "react-router";
import ProtectedRoute from "./protected-route";

const RouterProvider = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* root layout */}
        <Route
          element={
            <ProtectedRoute>
              <RootLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<HomePage />} />
          <Route path={pathnames.root.home} element={<HomePage />} />
          <Route
            path={pathnames.root.mealCalendar}
            element={<MealCalendarPage />}
          />

          <Route path={pathnames.root.bazaar.root}>
            <Route index element={<BazaarPage />} />
            <Route
              path={pathnames.root.bazaar.addNew}
              element={<BazaarAddNewPage />}
            />
          </Route>

          <Route path={pathnames.root.expenses.root}>
            <Route index element={<ExpensesPage />} />
            <Route
              path={pathnames.root.expenses.addNew}
              element={<ExpensesAddNewPage />}
            />
            <Route
              path={pathnames.root.expenses.fromBazaar}
              element={<ExpensesFromBazaar />}
            />
          </Route>

          <Route path={pathnames.root.receives.root}>
            <Route index element={<ReceivesPage />} />
            <Route
              path={pathnames.root.receives.addNew}
              element={<AddNewReceivePage />}
            />
            <Route
              path={pathnames.root.receives.addNewTwo}
              element={<AddNewMemberTwo />}
            />
          </Route>

          <Route path={pathnames.root.accounts} element={<AccountPage />} />
          <Route path={pathnames.root.residents} element={<ResidentsPage />} />
        </Route>

        {/* auth layout */}
        <Route path={pathnames.auth.root} element={<AuthLayout />}>
          <Route path={pathnames.auth.signIn} element={<LoginPage />} />
          <Route
            path={pathnames.auth.forgotPassword}
            element={
              <ProtectedRoute>
                <ForgotPasswordPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={pathnames.auth.setNewPassword}
            element={
              <ProtectedRoute>
                <SetNewPasswordPage />
              </ProtectedRoute>
            }
          />{" "}
          <Route
            path={pathnames.auth.setPassword}
            element={
              <ProtectedRoute>
                <SetPasswordPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={pathnames.auth.resetDone}
            element={
              <ProtectedRoute>
                <ResetDonePage />
              </ProtectedRoute>
            }
          />
          <Route
            path={pathnames.auth.resetPassword}
            element={
              <ProtectedRoute>
                <ResetPasswordPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={pathnames.auth.sendOtp}
            element={
              <ProtectedRoute>
                <SendOtpPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={pathnames.auth.createMessProfile}
            element={
              <ProtectedRoute>
                <CreateMessProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path={pathnames.auth.inviteUser}
            element={
              <ProtectedRoute>
                <InviteUser />
              </ProtectedRoute>
            }
          />
          <Route path={pathnames.auth.signUp} element={<RegisterPage />} />
        </Route>

        {/* 404 */}
        <Route path={pathnames.error} element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default RouterProvider;
