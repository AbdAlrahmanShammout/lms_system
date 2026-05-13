export type CreateEndFormRepoInput = {
  examInstanceId?: number;
  title?: string;
  subTitle?: string;
  description?: string;
  showConfiguration?: boolean;
  showCondition?: boolean;
  image?: string;
};

export type UpdateEndFormRepoInput = {
  id: number;
  examInstanceId?: number;
  title?: string;
  subTitle?: string;
  description?: string;
  showConfiguration?: boolean;
  showCondition?: boolean;
  image?: string;
};
