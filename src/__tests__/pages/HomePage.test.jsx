import { screen, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import HomePage from '@/pages/home';
import {
  render,
  userEvent,
  createMockMeal,
} from '../utils/test-utils';

// Mock the custom hooks
vi.mock('@/hooks/use-meal-queries', () => ({
  useFetchMealQuery: vi.fn(),
  useCreateMealMutation: vi.fn(),
}));

// Mock the HeadingBreadcrumb component
vi.mock('@/components/shared/heading-breadcrumb', () => ({
  default: ({ title }) => <div data-testid="heading-breadcrumb">{title}</div>,
}));

import { useFetchMealQuery, useCreateMealMutation } from '@/hooks/use-meal-queries';

// Mock data
const mockMeals = [ // Renamed from mockPosts
  createMockMeal({ id: 1, title: 'First Meal', body: 'Delicious meal description' }),
  createMockMeal({ id: 2, title: 'Second Meal', body: 'Another tasty meal' }),
  createMockMeal({ id: 3, title: 'Third Meal', body: 'Best meal ever' }),
];

// Custom render function
const renderHomePage = (options = {}) => {
  return render(<HomePage />, options);
};

describe('HomePage Component', () => {
  const mockMutate = vi.fn();

  beforeEach(() => {
    // Reset all mocks before each test
    vi.clearAllMocks();

    // Default mock implementations
    useFetchMealQuery.mockReturnValue({
      data: mockMeals, // Use mockMeals
      isLoading: false,
      isError: false,
      error: null,
    });

    useCreateMealMutation.mockReturnValue({
      mutate: mockMutate,
      isLoading: false,
    });

    // Mock window.alert
    vi.stubGlobal('alert', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe('Initial Render', () => {
    it('renders the page with heading and form', () => {
      renderHomePage();

      expect(screen.getByTestId('heading-breadcrumb')).toHaveTextContent('Overview');
      expect(screen.getByText('Create New Meal')).toBeInTheDocument(); // Changed from Post
      expect(screen.getByText('Meal Data Status')).toBeInTheDocument();
    });

    it('renders form fields correctly', () => {
      renderHomePage();

      expect(screen.getByLabelText('Title')).toBeInTheDocument();
      expect(screen.getByLabelText('Body')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Create Meal' })).toBeInTheDocument(); // Changed from Post
    });

    it('displays placeholder text in form fields', () => {
      renderHomePage();

      expect(screen.getByPlaceholderText('Title')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Body')).toBeInTheDocument();
    });
  });

  describe('Form Validation', () => {
    it('shows validation errors when submitting empty form', async () => {
      const user = userEvent.setup();
      renderHomePage();

      const submitButton = screen.getByRole('button', { name: 'Create Meal' }); // Changed from Post
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Title is required')).toBeInTheDocument();
        expect(screen.getByText('Body is required')).toBeInTheDocument();
      });
    });

    it('shows validation error for empty title only', async () => {
      const user = userEvent.setup();
      renderHomePage();

      const bodyInput = screen.getByPlaceholderText('Body');
      await user.type(bodyInput, 'Some body content');

      const submitButton = screen.getByRole('button', { name: 'Create Meal' }); // Changed from Post
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Title is required')).toBeInTheDocument();
        expect(screen.queryByText('Body is required')).not.toBeInTheDocument();
      });
    });

    it('shows validation error for empty body only', async () => {
      const user = userEvent.setup();
      renderHomePage();

      const titleInput = screen.getByPlaceholderText('Title');
      await user.type(titleInput, 'Some title');

      const submitButton = screen.getByRole('button', { name: 'Create Meal' }); // Changed from Post
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Body is required')).toBeInTheDocument();
        expect(screen.queryByText('Title is required')).not.toBeInTheDocument();
      });
    });
  });

  describe('Form Submission', () => {
    it('submits form with correct data', async () => {
      const user = userEvent.setup();
      renderHomePage();

      const titleInput = screen.getByPlaceholderText('Title');
      const bodyInput = screen.getByPlaceholderText('Body');
      const submitButton = screen.getByRole('button', { name: 'Create Meal' }); // Changed from Post

      await user.type(titleInput, 'Test Title');
      await user.type(bodyInput, 'Test Body Content');
      await user.click(submitButton);

      await waitFor(() => {
        expect(mockMutate).toHaveBeenCalledWith(
          {
            title: 'Test Title',
            body: 'Test Body Content',
            userId: 1,
          },
          expect.any(Object)
        );
      });
    });

    it('shows success message and resets form on successful submission', async () => {
      const user = userEvent.setup();
      renderHomePage();

      const titleInput = screen.getByPlaceholderText('Title');
      const bodyInput = screen.getByPlaceholderText('Body');
      const submitButton = screen.getByRole('button', { name: 'Create Meal' }); // Changed from Post

      await user.type(titleInput, 'Test Title');
      await user.type(bodyInput, 'Test Body Content');
      await user.click(submitButton);

      // Simulate successful mutation
      await waitFor(() => {
        const onSuccessCallback = mockMutate.mock.calls[0][1].onSuccess;
        onSuccessCallback();

        expect(window.alert).toHaveBeenCalledWith('Meal created successfully'); // Changed from Post
        expect(titleInput.value).toBe('');
        expect(bodyInput.value).toBe('');
      });
    });

    it('shows loading state during form submission', () => {
      useCreateMealMutation.mockReturnValue({
        mutate: mockMutate,
        isLoading: true,
      });

      renderHomePage();

      const submitButton = screen.getByRole('button', { name: 'Creating...' });
      expect(submitButton).toBeDisabled();
      expect(submitButton).toHaveClass('bg-indigo-400');
    });
  });

  describe('Data Loading States', () => {
    it('shows loading state when fetching meals', () => {
      useFetchMealQuery.mockReturnValue({
        data: null,
        isLoading: true,
        isError: false,
        error: null,
      });

      renderHomePage();

      expect(screen.getByText('Loading meals data...')).toBeInTheDocument();
      expect(screen.queryByText('Available Meals')).not.toBeInTheDocument(); // Changed from Posts
    });

    it('shows error state when fetching fails', () => {
      const errorMessage = 'Failed to fetch meals';
      useFetchMealQuery.mockReturnValue({
        data: null,
        isLoading: false,
        isError: true,
        error: { message: errorMessage },
      });

      renderHomePage();

      expect(screen.getByText(`Error loading meals: ${errorMessage}`)).toBeInTheDocument(); // Changed from posts
      expect(screen.queryByText('Available Meals')).not.toBeInTheDocument(); // Changed from Posts
    });

    it('displays meals when data is loaded successfully', () => { // Changed from posts
      renderHomePage();

      expect(screen.getByText('Available Meals')).toBeInTheDocument(); // Changed from Posts
      expect(screen.getByText('First Meal')).toBeInTheDocument();
      expect(screen.getByText('Second Meal')).toBeInTheDocument();
      expect(screen.getByText('Third Meal')).toBeInTheDocument();
    });

    it('handles empty meals array', () => { // Changed from posts
      useFetchMealQuery.mockReturnValue({
        data: [],
        isLoading: false,
        isError: false,
        error: null,
      });

      renderHomePage();

      expect(screen.getByText('Available Meals')).toBeInTheDocument(); // Changed from Posts
      expect(screen.queryByText('First Meal')).not.toBeInTheDocument();
    });
  });

  describe('User Interactions', () => {
    it('allows typing in form fields', async () => {
      const user = userEvent.setup();
      renderHomePage();

      const titleInput = screen.getByPlaceholderText('Title');
      const bodyInput = screen.getByPlaceholderText('Body');

      await user.type(titleInput, 'New Meal Title');
      await user.type(bodyInput, 'Detailed meal description');

      expect(titleInput).toHaveValue('New Meal Title');
      expect(bodyInput).toHaveValue('Detailed meal description');
    });

    it('clears validation errors when user starts typing', async () => {
      const user = userEvent.setup();
      renderHomePage();

      // First submit empty form to show errors
      const submitButton = screen.getByRole('button', { name: 'Create Meal' }); // Changed from Post
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Title is required')).toBeInTheDocument();
      });

      // Then start typing
      const titleInput = screen.getByPlaceholderText('Title');
      await user.type(titleInput, 'T');

      // Error should disappear (this depends on your form validation implementation)
      await waitFor(() => {
        expect(screen.queryByText('Title is required')).not.toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('has proper form labels', () => {
      renderHomePage();

      expect(screen.getByLabelText('Title')).toBeInTheDocument();
      expect(screen.getByLabelText('Body')).toBeInTheDocument();
    });

    it('has proper button role', () => {
      renderHomePage();

      expect(screen.getByRole('button', { name: 'Create Meal' })).toBeInTheDocument(); // Changed from Post
    });

    it('shows error messages with proper styling', async () => {
      const user = userEvent.setup();
      renderHomePage();

      const submitButton = screen.getByRole('button', { name: 'Create Meal' }); // Changed from Post
      await user.click(submitButton);

      await waitFor(() => {
        const errorMessage = screen.getByText('Title is required');
        expect(errorMessage).toHaveClass('text-red-600');
      });
    });
  });
});