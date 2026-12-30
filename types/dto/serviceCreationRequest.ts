import {
    ServiceCategory,
    ServiceStatus,
    MediaType
} from "@/app/generated/prisma/enums";

import z from "zod";

const ServiceCategoryEnum = z.enum(ServiceCategory);
const ServiceStatusEnum = z.enum(ServiceStatus);
const MediaTypeEnum = z.enum(MediaType);

// Media Schema
export const ServiceMediaSchema = z.object({
    url: z.string()
        .url("Please provide a valid media URL"),

    type: MediaTypeEnum
});

// Variant Schema
export const ServiceVariantSchema = z.object({
    name: z.string()
        .min(1, "Variant name is required")
        .max(100, "Variant name cannot exceed 100 characters"),

    price: z.number()
        .positive("Variant price must be greater than 0"),

    priorConsultationRequired: z.boolean()
        .default(false),

    media: z.array(ServiceMediaSchema)
        .default([])
});

// Main Service Creation Schema
const ServiceCreationRequestSchema = z.object({

    name: z.string()
        .min(1, "Service name is required")
        .max(150, "Service name cannot exceed 150 characters"),

    description: z.string()
        .min(1, "Service description is required")
        .max(2000, "Service description cannot exceed 2000 characters"),

    price: z.number()
        .positive("Service price must be greater than 0"),

    estimatedTimeInMinutes: z.number()
        .int("Estimated time must be a whole number")
        .min(1, "Estimated time must be at least 1 minute"),

    categories: z.array(ServiceCategoryEnum)
        .min(0, "At least one service category is required")
        .refine(
            (categories) => new Set(categories).size === categories.length,
            {
                message: "Duplicate service categories are not allowed"
            }
        ),

    status: ServiceStatusEnum
        .default(ServiceStatus.ACTIVE),

    priorConsultationRequired: z.boolean()
        .default(false),

    variants: z.array(ServiceVariantSchema)
        .default([]),

    media: z.array(ServiceMediaSchema)
        .default([])
});

export default ServiceCreationRequestSchema;

export type ServiceCreationRequest = z.infer<
    typeof ServiceCreationRequestSchema
>;

export type ServiceVariantRequest = z.infer<
    typeof ServiceVariantSchema
>;

export type ServiceMediaRequest = z.infer<
    typeof ServiceMediaSchema
>;