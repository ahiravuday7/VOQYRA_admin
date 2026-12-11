import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createCategory,
  deleteCategory,
  getCategory,
  getCategoryTree,
  listCategories,
  restoreCategory,
  updateCategory,
} from "@/features/categories/api/category-api";
import { categoryQueryKeys } from "@/features/categories/api/category-query-keys";

function useCategories(params) {
  return useQuery({
    queryKey: categoryQueryKeys.list(params),
    queryFn: () => listCategories(params),
  });
}

function useCategoryTree(deleted = "exclude") {
  return useQuery({
    queryKey: categoryQueryKeys.tree(deleted),
    queryFn: () => getCategoryTree(deleted),
  });
}

function useCategory(categoryId, options = {}) {
  const { includeDeleted = false, ...queryOptions } = options;

  return useQuery({
    queryKey: categoryQueryKeys.detail(categoryId, includeDeleted),
    queryFn: () =>
      getCategory(categoryId, {
        includeDeleted,
      }),
    enabled: Boolean(categoryId),
    ...queryOptions,
  });
}

function useInvalidateCategories() {
  const queryClient = useQueryClient();

  return () =>
    queryClient.invalidateQueries({
      queryKey: categoryQueryKeys.all,
    });
}

function useCreateCategory() {
  const invalidate = useInvalidateCategories();

  return useMutation({
    mutationFn: createCategory,
    onSuccess: invalidate,
  });
}

function useUpdateCategory() {
  const invalidate = useInvalidateCategories();

  return useMutation({
    mutationFn: updateCategory,
    onSuccess: invalidate,
  });
}

function useDeleteCategory() {
  const invalidate = useInvalidateCategories();

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: invalidate,
  });
}

function useRestoreCategory() {
  const invalidate = useInvalidateCategories();

  return useMutation({
    mutationFn: restoreCategory,
    onSuccess: invalidate,
  });
}

export {
  useCategories,
  useCategory,
  useCategoryTree,
  useCreateCategory,
  useDeleteCategory,
  useRestoreCategory,
  useUpdateCategory,
};
