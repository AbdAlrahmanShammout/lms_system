export type CreateEndFormServiceInput = {
  title?: string;
  subTitle?: string;
  description?: string;
  showConfiguration?: boolean;
  showCondition?: boolean;
  image?: string;
};

export type UpdateEndFormServiceInput = {
  id: number;
  title?: string;
  subTitle?: string;
  description?: string;
  showConfiguration?: boolean;
  showCondition?: boolean;
  image?: string;
};
