import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createBrand,
  deleteBrand,
  getBrand,
  listBrands,
  restoreBrand,
  updateBrand,
} from "@/features/brands/api/brand-api";
import { brandQueryKeys } from "@/features/brands/api/brand-query-keys";

function useBrands(params) {
  return useQuery({
    queryKey: brandQueryKeys.list(params),
    queryFn: () => listBrands(params),
  });
}

function useBrand(brandId, options = {}) {
  const { includeDeleted = false, ...queryOptions } = options;

  return useQuery({
    queryKey: brandQueryKeys.detail(brandId, includeDeleted),
    queryFn: () =>
      getBrand(brandId, {
        includeDeleted,
      }),
    enabled: Boolean(brandId),
    ...queryOptions,
  });
}

function useInvalidateBrands() {
  const queryClient = useQueryClient();

  return () =>
    queryClient.invalidateQueries({
      queryKey: brandQueryKeys.all,
    });
}

function useCreateBrand() {
  const invalidate = useInvalidateBrands();

  return useMutation({
    mutationFn: createBrand,
    onSuccess: invalidate,
  });
}

function useUpdateBrand() {
  const invalidate = useInvalidateBrands();

  return useMutation({
    mutationFn: updateBrand,
    onSuccess: invalidate,
  });
}

function useDeleteBrand() {
  const invalidate = useInvalidateBrands();

  return useMutation({
    mutationFn: deleteBrand,
    onSuccess: invalidate,
  });
}

function useRestoreBrand() {
  const invalidate = useInvalidateBrands();

  return useMutation({
    mutationFn: restoreBrand,
    onSuccess: invalidate,
  });
}

export { useBrand, useBrands, useCreateBrand, useDeleteBrand, useRestoreBrand, useUpdateBrand };
