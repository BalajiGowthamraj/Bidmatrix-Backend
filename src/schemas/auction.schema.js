import { z } from "zod";

export const auctionSchema = z.object({
  productId: z.string(),
  auctionType: z.enum(["traditional", "reverse", "sealed"]),
  startingPrice: z.number().positive(),
  endTime: z.string().refine(date => new Date(date) > new Date()),
});