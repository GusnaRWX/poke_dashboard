import {z} from 'zod'

export const productSchema = z.object({
  id: z.number().min(1, {message: 'id is required'}),
  title: z.string().min(1, {message: 'title is required'}),
  price: z.number().min(1, {message: 'price is required'}),
  description: z.string().min(1, {message: 'description is required'}),
  category: z.string().min(1, {message: 'category is required'}),
  image: z.string().min(1, {message: 'image url is required'})
})

export type CreateFormValues = z.infer<typeof productSchema>;
export type UpdateFormValues = z.infer<typeof productSchema>;