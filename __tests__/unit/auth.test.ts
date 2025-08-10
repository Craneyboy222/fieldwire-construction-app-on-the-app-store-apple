import { authenticateUser } from '../services/auth';
import { mockUser } from '../test-utils/mocks';

describe('Authentication Service', () => {
  it('should authenticate valid user credentials', async () => {
    const result = await authenticateUser(mockUser.username, 'validPassword');
    expect(result).toBeTruthy();
  });

  it('should fail authentication with invalid credentials', async () => {
    const result = await authenticateUser(mockUser.username, 'invalidPassword');
    expect(result).toBeFalsy();
  });
});