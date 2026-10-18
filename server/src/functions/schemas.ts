import {z} from "zod";

export const requestSchema = z.object({
    page: z.number(),
    pageSize: z.number(),
    filters: z.array(z.object({
        name: z.string(),
        value: z.unknown(),
        type: z.string()
    })),
    sorts: z.array(z.object({
        name: z.string(),
        direction: z.string()
    }))
});