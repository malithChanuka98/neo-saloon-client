
import { PaymentMethod } from "@/app/generated/prisma/enums";
import z from "zod";

const PaymentMethodEnum = z.enum(PaymentMethod);

export const OrderItemsSchema = z.array(
    z.object({
        id: z.string()
            .min(1, "Product ID is required"),

        qty: z.number()
            .int("Quantity must be a whole number")
            .min(1, "Quantity must be at least 1")
    })
).min(1, "An order must contain at least one product");

const OrderCreationRequestSchema = z.object({
    name: z.string()
        .min(1, "Name is required")
        .max(100, "Name cannot exceed 100 characters"),

    addressLine1: z.string()
        .min(1, "Address line 1 is required")
        .max(200, "Address line 1 cannot exceed 200 characters"),

    addressLine2: z.string()
        .max(200, "Address line 2 cannot exceed 200 characters")
        .optional()
        .default(""),

    city: z.string()
        .min(1, "City is required")
        .max(100, "City cannot exceed 100 characters"),

    phoneNumber: z.string()
        .min(1, "Phone number is required")
        .regex(
            /^\+?[1-9]\d{7,14}$/,
            "Please provide a valid phone number"
        ),

    postalCode: z.string()
        .min(1, "Postal code is required")
        .max(20, "Postal code cannot exceed 20 characters"),

    notes: z.string()
        .max(500, "Notes cannot exceed 500 characters")
        .optional()
        .default(""),

    paymentMethod: PaymentMethodEnum,

    orderItems: OrderItemsSchema
        .refine(
            (items) => {
                const ids = items.map((item) => item.id);
                return new Set(ids).size === ids.length;
            },
            {
                message: "Duplicate products are not allowed in an order"
            }
        )
});

export default OrderCreationRequestSchema;

export type OrderCreationRequest = z.infer<
    typeof OrderCreationRequestSchema
>;