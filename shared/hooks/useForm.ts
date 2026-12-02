import { z } from "zod";
import { useForm as useRHForm, type DefaultValues, type FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export type UseFormArgs<TFieldValues> = {
  defaultValues?: DefaultValues<TFieldValues>,
  values?: TFieldValues,
  schema: z.ZodType<TFieldValues, TFieldValues>,
}

export function useForm<TFieldValues extends FieldValues>({ defaultValues, values, schema }: UseFormArgs<TFieldValues>) {
  return useRHForm<TFieldValues, unknown, TFieldValues>({
    defaultValues,
    values,
    resolver: zodResolver(schema),
  });
}