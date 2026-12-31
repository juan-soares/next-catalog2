export const SORT_OPTIONS_CONFIG = {
  createdAt_desc: {
    label: "Mais recentes",
    value: "createdAt_desc",
  },

  createdAt_asc: {
    label: "Mais antigos",
    value: "createdAt_asc",
  },

  title_asc: { label: "Nome (A-Z)", value: "title_asc" },

  title_desc: { label: "Nome (Z-A)", value: "title_desc" },
} as const;
