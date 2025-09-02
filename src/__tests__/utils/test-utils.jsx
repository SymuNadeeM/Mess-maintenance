/* eslint-disable react-refresh/only-export-components */
import { configureStore } from "@reduxjs/toolkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { expect, vi } from "vitest";

// Mock store setup
const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      // Add your reducers here
      meal: (state = { cart: [], selectedMeals: [] }) => state,
      auth: (state = { user: null, isAuthenticated: false }) => state,
      // Add other slices as needed
    },
    preloadedState: initialState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
};

// Test query client
const createTestQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        cacheTime: 0,
      },
      mutations: {
        retry: false,
      },
    },
  });
};

// All providers wrapper
const AllTheProviders = ({ children, initialState = {}, queryClient }) => {
  const store = createMockStore(initialState);
  const testQueryClient = queryClient || createTestQueryClient();

  return (
    <Provider store={store}>
      <QueryClientProvider client={testQueryClient}>
        <BrowserRouter>{children}</BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
};

// Custom render function
const customRender = (ui, options = {}) => {
  const { initialState = {}, queryClient, ...renderOptions } = options;

  const Wrapper = ({ children }) => (
    <AllTheProviders initialState={initialState} queryClient={queryClient}>
      {children}
    </AllTheProviders>
  );

  return render(ui, { wrapper: Wrapper, ...renderOptions });
};

// Mock data generators
export const createMockMeal = (overrides = {}) => ({
  id: "1",
  title: "Test Meal",
  body: "Test meal description",
  userId: 1,
  price: 100,
  category: "Main Course",
  available: true,
  ...overrides,
});

export const createMockUser = (overrides = {}) => ({
  id: "1",
  name: "Test User",
  email: "test@example.com",
  role: "user",
  ...overrides,
});

// Common test assertions
export const expectToBeLoading = (element) => {
  expect(element).toBeInTheDocument();
  expect(element).toHaveTextContent(/loading/i);
};

export const expectToShowError = (element, errorMessage) => {
  expect(element).toBeInTheDocument();
  expect(element).toHaveTextContent(errorMessage);
  expect(element).toHaveClass("text-red");
};

// Form helpers
export const fillForm = async (user, formData) => {
  for (const [fieldName, value] of Object.entries(formData)) {
    const field =
      screen.getByLabelText(new RegExp(fieldName, "i")) ||
      screen.getByPlaceholderText(new RegExp(fieldName, "i"));
    await user.clear(field);
    await user.type(field, value);
  }
};

export const submitForm = async (user, buttonText = /submit|create|save/i) => {
  const submitButton = screen.getByRole("button", { name: buttonText });
  await user.click(submitButton);
};

// Wait helpers
export const waitForLoadingToFinish = async () => {
  await waitFor(() => {
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
  });
};

// Mock implementations
export const mockQueries = {
  useFetchMealQuery: {
    loading: { data: null, isLoading: true, isError: false, error: null },
    success: (data) => ({
      data,
      isLoading: false,
      isError: false,
      error: null,
    }),
    error: (message) => ({
      data: null,
      isLoading: false,
      isError: true,
      error: { message },
    }),
  },
  useCreateMealMutation: {
    idle: { mutate: vi.fn(), isLoading: false, error: null },
    loading: { mutate: vi.fn(), isLoading: true, error: null },
    error: (message) => ({
      mutate: vi.fn(),
      isLoading: false,
      error: { message },
    }),
  },
};

// Re-export everything from React Testing Library
export * from "@testing-library/react";
export { default as userEvent } from "@testing-library/user-event";

// Export the custom render as the default render
export { createMockStore, createTestQueryClient, customRender as render };
