import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input, Button } from '../UI';
import { useAuth } from '../../hooks/useAuth';

const registerSchema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6)
});

type RegisterSchema = z.infer<typeof registerSchema>;

const RegisterForm: React.FC = () => {
  const { handleSubmit, register, formState: { errors, isSubmitting } } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema)
  });
  const { register: registerUser } = useAuth();

  const onSubmit = async (data: RegisterSchema) => {
    try {
      await registerUser(data);
    } catch (error) {
      console.error('Registration failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Register Form">
      <Input
        label="Username"
        type="text"
        {...register('username')}
        error={errors.username?.message}
      />
      <Input
        label="Email"
        type="email"
        {...register('email')}
        error={errors.email?.message}
      />
      <Input
        label="Password"
        type="password"
        {...register('password')}
        error={errors.password?.message}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Registering...' : 'Register'}
      </Button>
    </form>
  );
};

export default RegisterForm;