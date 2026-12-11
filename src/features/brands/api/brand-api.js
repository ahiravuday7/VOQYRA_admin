import { apiClient } from "@/lib/api-client";

async function listBrands(params) {
  const response = await apiClient.get("/admin/brands", {
    params,
  });

  return response.data?.data;
}

async function getBrand(brandId, { includeDeleted = false } = {}) {
  const response = await apiClient.get(`/admin/brands/${brandId}`, {
    params: {
      includeDeleted,
    },
  });

  return response.data?.data?.brand;
}

async function createBrand(payload) {
  const response = await apiClient.post("/admin/brands", payload);

  return response.data?.data?.brand;
}

async function updateBrand({ brandId, payload }) {
  const response = await apiClient.patch(`/admin/brands/${brandId}`, payload);

  return response.data?.data?.brand;
}

async function deleteBrand(brandId) {
  const response = await apiClient.delete(`/admin/brands/${brandId}`);

  return response.data?.data?.brand;
}

async function restoreBrand(brandId) {
  const response = await apiClient.patch(`/admin/brands/${brandId}/restore`);

  return response.data?.data?.brand;
}

export { createBrand, deleteBrand, getBrand, listBrands, restoreBrand, updateBrand };
