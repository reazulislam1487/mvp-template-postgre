import { TErrorSource } from "./error";


export type TGenericErrorResponse = {
  statusCode: number;
  message: string;
  errorSources: TErrorSource;
  stack?: string | null;
};
