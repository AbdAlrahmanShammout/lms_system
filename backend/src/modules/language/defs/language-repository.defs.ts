export type CreateLanguageRepoInput = {
  name: string;
  description?: string;
};

export type UpdateLanguageRepoInput = {
  id: number;
  name?: string;
  description?: string;
};
