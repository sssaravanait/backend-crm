import { z } from "zod";

const settingFields = {
    site_name: z.string().trim().min(1, "Required").max(100),
    contact_email: z.string().trim().min(1, "Required").max(100),
}

export const updateSettingSchema = z
    .object(settingFields)
    .partial()
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Provide at least one field to update",
    });

export const settingResponseSchema = z.object({
    site_name: z.string(),
    contact_email: z.string(),
});

// ---------- Inferred types ----------

export type SettingResponse = z.infer<typeof settingResponseSchema>;
export type UpdateSettingInput = z.infer<typeof updateSettingSchema>;