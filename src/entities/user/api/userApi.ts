import { apiInstance } from '../../../shared/api/base';
import { User } from '../model/types';

export const getUsers = async (): Promise<User[]> => {
  const { data } = await apiInstance.get<User[]>('/users');
  return data;
};

export const createUser = async (user: Omit<User, 'id' | 'createdAt'>): Promise<User> => {
  const { data } = await apiInstance.post<User>('/users', user);
  return data;
};

export const updateUser = async (user: User): Promise<User> => {
  const { data } = await apiInstance.put<User>(`/users/${user.id}`, user);
  return data;
};

export const deleteUser = async (id: string): Promise<void> => {
  await apiInstance.delete(`/users/${id}`);
};