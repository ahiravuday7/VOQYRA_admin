function flattenCategoryTree(categories = [], { excludeBranchId = null } = {}, depth = 0) {
  return categories.flatMap((category) => {
    if (category.id === excludeBranchId) {
      return [];
    }

    return [
      {
        ...category,
        depth,
      },

      ...flattenCategoryTree(
        category.children ?? [],
        {
          excludeBranchId,
        },
        depth + 1,
      ),
    ];
  });
}

export { flattenCategoryTree };
