import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input, Button } from '../UI';
import { useProfile } from '../../hooks/useProfile';

const profileSchema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  bio: z.string().optional()
});

type ProfileSchema = z.infer<typeof profileSchema>;

const ProfileForm: React.FC = () => {
  const { handleSubmit, register, formState: { errors, isSubmitting } } = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema)
  });
  const { updateProfile } = useProfile();

  const onSubmit = async (data: ProfileSchema) => {
    try {
      await updateProfile(data);
    } catch (error) {
      console.error('Profile update failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Profile Form">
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
        label="Bio"
        type="text"
        {...register('bio')}
        error={errors.bio?.message}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Updating...' : 'Update Profile'}
      </Button>
    </form>
  );
};

export default ProfileForm;