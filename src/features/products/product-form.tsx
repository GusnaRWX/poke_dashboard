'use client'
import {useForm} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { productSchema, CreateFormValues, UpdateFormValues} from './validation-schemas';

interface ProductFormProps {
  defaultValue?: UpdateFormValues;
  onSubmit: (values: CreateFormValues | UpdateFormValues) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerLabel?: string
}

export const ProductForm = ({
  defaultValue,
  onSubmit,
  open,
  setOpen,
  triggerLabel
}: ProductFormProps) => {
  const form = useForm<CreateFormValues | UpdateFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: defaultValue ?? {
      id: 0,
      title: '',
      price: 0,
      description: '',
      category: '',
      image: ''
    }
  })

  useEffect(() => {
    if (defaultValue) form.reset(defaultValue);
  }, [defaultValue, form])

  const handleSubmit = (value: CreateFormValues | UpdateFormValues) => {
    onSubmit(value);
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {
        triggerLabel && (
          <DialogTrigger asChild>
            <Button variant={'default'} size={'sm'}>
              {triggerLabel}
            </Button>
          </DialogTrigger>
        )
      }
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {defaultValue ? 'Edit Product' : 'Create Product'}
          </DialogTitle>
          <DialogDescription>
            {defaultValue ? 'Edit detail product' : 'Add new product'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
           className='space-y-4'
           onSubmit={form.handleSubmit(handleSubmit)}
          >
            <FormField
             control={form.control}
             name='id'
             render={({field}) => (
              <FormItem>
                <FormLabel>Product ID</FormLabel>
                <FormControl>
                  <Input placeholder='input product id' {...field} type='number'/>
                </FormControl>
                <FormMessage />
              </FormItem>
             )}
            />
            <FormField
             control={form.control}
             name='title'
             render={({field}) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder='input title product' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
             )}
            />
            <FormField
             control={form.control}
             name='price'
             render={({field}) => (
              <FormItem>
                <FormLabel>Price</FormLabel>
                <FormControl>
                  <Input placeholder='input product price' {...field} type='number'/>
                </FormControl>
                <FormMessage />
              </FormItem>
             )}
            />
            <FormField
             control={form.control}
             name='description'
             render={({field}) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input placeholder='input description product' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
             )}
            />
            <FormField
             control={form.control}
             name='category'
             render={({field}) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <FormControl>
                  <Input placeholder='input category product' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
             )}
            />
            <FormField
             control={form.control}
             name='image'
             render={({field}) => (
              <FormItem>
                <FormLabel>Image URL</FormLabel>
                <FormControl>
                  <Input placeholder='input image url product' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
             )}
            />
            <div className='flex justify-end'>
              <Button type='submit'>
                {defaultValue ? 'Edit' : 'Save'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}