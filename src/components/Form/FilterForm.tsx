import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Select, Button } from '../UI';

const filterSchema = z.object({
  status: z.enum(['all', 'active', 'completed'])
});

type FilterSchema = z.infer<typeof filterSchema>;

const FilterForm: React.FC = () => {
  const { handleSubmit, register, formState: { errors, isSubmitting } } = useForm<FilterSchema>({
    resolver: zodResolver(filterSchema)
  });

  const onSubmit = (data: FilterSchema) => {
    console.log('Filter status:', data.status);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Filter Form">
      <Select
        label="Status"
        {...register('status')}
        options={[{ label: 'All', value: 'all' }, { label: 'Active', value: 'active' }, { label: 'Completed', value: 'completed' }]}
        error={errors.status?.message}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Filtering...' : 'Filter'}
      </Button>
    </form>
  );
};

export default FilterForm;