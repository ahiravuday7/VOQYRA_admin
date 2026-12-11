import { apiClient } from "@/lib/api-client";

async function listCategories(params) {
  const response = await apiClient.get("/admin/categories", {
    params,
  });

  return response.data?.data;
}

async function getCategoryTree(deleted = "exclude") {
  const response = await apiClient.get("/admin/categories/tree", {
    params: {
      deleted,
    },
  });

  return response.data?.data;
}

async function getCategory(categoryId, { includeDeleted = false } = {}) {
  const response = await apiClient.get(`/admin/categories/${categoryId}`, {
    params: {
      includeDeleted,
    },
  });

  return response.data?.data?.category;
}

async function createCategory(payload) {
  const response = await apiClient.post("/admin/categories", payload);

  return response.data?.data?.category;
}

async function updateCategory({ categoryId, payload }) {
  const response = await apiClient.patch(`/admin/categories/${categoryId}`, payload);

  return response.data?.data?.category;
}

async function deleteCategory(categoryId) {
  const response = await apiClient.delete(`/admin/categories/${categoryId}`);

  return response.data?.data?.category;
}

async function restoreCategory(categoryId) {
  const response = await apiClient.patch(`/admin/categories/${categoryId}/restore`);

  return response.data?.data?.category;
}

export {
  createCategory,
  deleteCategory,
  getCategory,
  getCategoryTree,
  listCategories,
  restoreCategory,
  updateCategory,
};
