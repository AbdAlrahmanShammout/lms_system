export type CreateStartFormServiceInput = {
  title?: string;
  subTitle?: string;
  description?: string;
  showConfiguration?: boolean;
  showCondition?: boolean;
  image?: string;
};

export type UpdateStartFormServiceInput = {
  id: number;
  title?: string;
  subTitle?: string;
  description?: string;
  showConfiguration?: boolean;
  showCondition?: boolean;
  image?: string;
};
