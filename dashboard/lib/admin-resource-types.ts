export type AdminFieldType = 'text' | 'number' | 'boolean';

/** Nested account payload returned with GET /admins when the linked user is included. */
export type AdminAccountSnippet = {
  id: number;
  name: string;
  email: string;
  url: string | null;
  role: string;
};

export type AdminRecord = {
  id: number;
  createdAt?: string;
  updatedAt?: string;
  account?: AdminAccountSnippet;
  [key: string]:
    | string
    | number
    | boolean
    | AdminAccountSnippet
    | undefined
    | null;
};

export type ForeignKeySpec = {
  endpoint: string;
  getLabel: (row: AdminRecord) => string;
};

export type AdminResourceField = {
  key: string;
  label: string;
  placeholder: string;
  type: AdminFieldType;
  foreignKeyLookup?: ForeignKeySpec;
  isCreateOnly?: boolean;
};

export type AdminResourceConfig = {
  key: string;
  title: string;
  description: string;
  endpoint: string;
  fields: AdminResourceField[];
};

export type AdminFormValues = Record<string, string>;

export type FileResourceConfig = {
  title: string;
  description: string;
  endpoint: string;
  parentKey: string;
  parentLabel: string;
  parentPlaceholder: string;
  parentForeignKeyLookup?: ForeignKeySpec;
};
