import { getUserById, createUser } from '../services/user';
import { mockUser } from '../test-utils/mocks';

describe('User Service', () => {
  it('should retrieve user by ID', async () => {
    const user = await getUserById(mockUser.id);
    expect(user).toEqual(mockUser);
  });

  it('should create a new user', async () => {
    const newUser = await createUser({ username: 'newUser', email: 'new@user.com' });
    expect(newUser.username).toBe('newUser');
  });
});