const brandQueryKeys = {
  all: ["admin-brands"],

  lists: () => [...brandQueryKeys.all, "list"],

  list: (params) => [...brandQueryKeys.lists(), params],

  details: () => [...brandQueryKeys.all, "detail"],

  detail: (brandId, includeDeleted = false) => [
    ...brandQueryKeys.details(),
    brandId,
    includeDeleted,
  ],
};

export { brandQueryKeys };
