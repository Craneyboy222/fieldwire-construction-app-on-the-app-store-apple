import React from 'react';
import useSWR from 'swr';
import { fetcher } from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { UserList } from '../../components/UserList';

const AdminUsersPage: React.FC = () => {
  const { data, error } = useSWR('/api/users', fetcher);

  if (error) return <ErrorMessage message="Failed to load users." />;
  if (!data) return <LoadingSpinner />;

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Users</h1>
      <UserList users={data} />
    </main>
  );
};

export default AdminUsersPage;