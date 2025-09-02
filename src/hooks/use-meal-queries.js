import { createMeal, fetchMeals } from "@/services/queries/meal-services";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const useFetchMealQuery = () => {
  return useQuery({
    queryKey: ["posts"],
    queryFn: fetchMeals,
    staleTime: 1000 * 60 * 5, // 5 minutes
    cacheTime: 1000 * 60 * 30, // 30 minutes
  });
};

const useCreateMealMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMeal,
    onSuccess: () => {
      // Invalidate and refetch the posts query after successful mutation
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
    onError: (error) => {
      console.error("Error creating meal:", error);
    },
  });
};

export { useCreateMealMutation, useFetchMealQuery };
