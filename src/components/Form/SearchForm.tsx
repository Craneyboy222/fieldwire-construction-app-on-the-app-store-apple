import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input, Button } from '../UI';

const searchSchema = z.object({
  query: z.string().min(1)
});

type SearchSchema = z.infer<typeof searchSchema>;

const SearchForm: React.FC = () => {
  const { handleSubmit, register, formState: { errors, isSubmitting } } = useForm<SearchSchema>({
    resolver: zodResolver(searchSchema)
  });

  const onSubmit = (data: SearchSchema) => {
    console.log('Search query:', data.query);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Search Form">
      <Input
        label="Search"
        type="text"
        {...register('query')}
        error={errors.query?.message}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Searching...' : 'Search'}
      </Button>
    </form>
  );
};

export default SearchForm;