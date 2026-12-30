import {
    ServiceCategory,
    ServiceStatus
} from "@/app/generated/prisma/enums";

import z from "zod";

// Existing media IDs
export const ServiceMediaSchema = z.object({
    id: z.string()
        .min(1, "Media ID is required")
});

// Variant update schema
export const ServiceVariantUpdateSchema = z.object({
    name: z.string()
        .min(1, "Variant name is required")
        .max(100, "Variant name cannot exceed 100 characters"),

    price: z.number()
        .positive("Variant price must be greater than 0"),

    priorConsultationRequired: z.boolean()
        .default(false),

    media: z.array(ServiceMediaSchema)
        .optional()
});

// Service update schema
const ServiceUpdateRequestSchema = z.object({

    name: z.string()
        .min(1, "Service name is required")
        .max(150, "Service name cannot exceed 150 characters")
        .optional(),

    description: z.string()
        .min(1, "Service description is required")
        .max(2000, "Service description cannot exceed 2000 characters")
        .optional(),

    price: z.number()
        .positive("Service price must be greater than 0")
        .optional(),

    estimatedTimeInMinutes: z.number()
        .int("Estimated time must be a whole number")
        .min(1, "Estimated time must be at least 1 minute")
        .optional(),

    categories: z.array(z.enum(ServiceCategory))
        .min(1, "At least one service category is required")
        .refine(
            (categories) => new Set(categories).size === categories.length,
            {
                message: "Duplicate service categories are not allowed"
            }
        )
        .optional(),

    status: z.enum(ServiceStatus)
        .optional(),

    priorConsultationRequired: z.boolean()
        .optional(),

    // If omitted, existing variants remain untouched.
    // If provided, existing variants are replaced.
    variants: z.array(ServiceVariantUpdateSchema)
        .optional(),

    // If omitted, existing media remains untouched.
    // If provided, existing media is replaced.
    media: z.array(ServiceMediaSchema)
        .optional()
});

export default ServiceUpdateRequestSchema;

export type ServiceUpdateRequest = z.infer<
    typeof ServiceUpdateRequestSchema
>;

export type ServiceVariantUpdateRequest = z.infer<
    typeof ServiceVariantUpdateSchema
>;