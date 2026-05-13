export type CreateStartFormServiceInput = {
  examInstanceId?: number;
  title?: string;
  subTitle?: string;
  description?: string;
  showConfiguration?: boolean;
  showCondition?: boolean;
  image?: string;
};

export type UpdateStartFormServiceInput = {
  id: number;
  examInstanceId?: number;
  title?: string;
  subTitle?: string;
  description?: string;
  showConfiguration?: boolean;
  showCondition?: boolean;
  image?: string;
};
