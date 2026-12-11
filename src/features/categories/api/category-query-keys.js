const categoryQueryKeys = {
  all: ["admin-categories"],

  lists: () => [...categoryQueryKeys.all, "list"],

  list: (params) => [...categoryQueryKeys.lists(), params],

  trees: () => [...categoryQueryKeys.all, "tree"],

  tree: (deleted) => [...categoryQueryKeys.trees(), deleted],

  details: () => [...categoryQueryKeys.all, "detail"],

  detail: (categoryId, includeDeleted = false) => [
    ...categoryQueryKeys.details(),
    categoryId,
    includeDeleted,
  ],
};

export { categoryQueryKeys };
