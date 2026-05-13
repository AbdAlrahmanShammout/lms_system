export type CreateLanguageServiceInput = {
  name: string;
  description?: string;
};

export type UpdateLanguageServiceInput = {
  id: number;
  name?: string;
  description?: string;
};
