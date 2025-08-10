import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input, Button, Textarea } from '../UI';
import { useProducts } from '../../hooks/useProducts';

const productSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.number().min(0)
});

type ProductSchema = z.infer<typeof productSchema>;

const ProductForm: React.FC = () => {
  const { handleSubmit, register, formState: { errors, isSubmitting } } = useForm<ProductSchema>({
    resolver: zodResolver(productSchema)
  });
  const { createProduct } = useProducts();

  const onSubmit = async (data: ProductSchema) => {
    try {
      await createProduct(data);
    } catch (error) {
      console.error('Product creation failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Product Form">
      <Input
        label="Product Name"
        type="text"
        {...register('name')}
        error={errors.name?.message}
      />
      <Textarea
        label="Description"
        {...register('description')}
        error={errors.description?.message}
      />
      <Input
        label="Price"
        type="number"
        step="0.01"
        {...register('price')}
        error={errors.price?.message}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save Product'}
      </Button>
    </form>
  );
};

export default ProductForm;