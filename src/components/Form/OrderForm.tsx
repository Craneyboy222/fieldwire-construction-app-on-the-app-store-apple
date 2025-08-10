import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input, Button, Select } from '../UI';
import { useOrders } from '../../hooks/useOrders';

const orderSchema = z.object({
  customerName: z.string().min(1),
  productId: z.string().uuid(),
  quantity: z.number().min(1)
});

type OrderSchema = z.infer<typeof orderSchema>;

const OrderForm: React.FC = () => {
  const { handleSubmit, register, formState: { errors, isSubmitting } } = useForm<OrderSchema>({
    resolver: zodResolver(orderSchema)
  });
  const { createOrder } = useOrders();

  const onSubmit = async (data: OrderSchema) => {
    try {
      await createOrder(data);
    } catch (error) {
      console.error('Order creation failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Order Form">
      <Input
        label="Customer Name"
        type="text"
        {...register('customerName')}
        error={errors.customerName?.message}
      />
      <Select
        label="Product"
        {...register('productId')}
        options={[{ label: 'Product 1', value: 'product-1' }, { label: 'Product 2', value: 'product-2' }]}
        error={errors.productId?.message}
      />
      <Input
        label="Quantity"
        type="number"
        {...register('quantity')}
        error={errors.quantity?.message}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit Order'}
      </Button>
    </form>
  );
};

export default OrderForm;