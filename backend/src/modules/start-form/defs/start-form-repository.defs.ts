export type CreateStartFormRepoInput = {
  examInstanceId?: number;
  title?: string;
  subTitle?: string;
  description?: string;
  showConfiguration?: boolean;
  showCondition?: boolean;
  image?: string;
};

export type UpdateStartFormRepoInput = {
  id: number;
  examInstanceId?: number;
  title?: string;
  subTitle?: string;
  description?: string;
  showConfiguration?: boolean;
  showCondition?: boolean;
  image?: string;
};
