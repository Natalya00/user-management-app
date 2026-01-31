import React, { useState } from 'react';
import { List, Button, Avatar, Typography, notification, Layout } from 'antd';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import styled from 'styled-components';
import { getUsers, createUser, updateUser, deleteUser } from '../../entities/user/api/userApi';
import { User } from '../../entities/user/model/types';
import { UserForm } from '../../features/user-management/ui/UserForm';

const { Content } = Layout;

const PageWrapper = styled(Layout)`
  background: #fff;
  min-height: 100vh;
  padding: 40px 60px;
  position: relative;
`;

const LogoutButton = styled(Button)`
  position: absolute;
  top: 40px;
  right: 60px;
  background-color: #2b6394 !important;
  border-color: #2b6394 !important;
  color: #fff !important;
  
  &:hover {
    background-color: #1e4669 !important;
  }
`;

const ListContainer = styled.div`
  max-width: 800px;
  margin-bottom: 30px;
  
  .ant-list-item {
    border-bottom: 1px solid #f0f0f0 !important;
    padding: 12px 0 !important;
    justify-content: flex-start !important;
    gap: 16px;
    border-block-end: 1px solid #f0f0f0 !important;
  }
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const ActionButton = styled(Button)`
  background-color: #2b6394 !important;
  border-color: #2b6394 !important;
  color: #fff !important;
  height: 40px;
  padding: 0 20px;

  &:hover {
    background-color: #1e4669 !important;
  }
`;

const UsersPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const { data, isLoading } = useQuery<User[]>(['users'], getUsers, {
    onError: () => notification.error({ message: 'Ошибка загрузки пользователей' })
  });

  const createMutation = useMutation(createUser, {
    onSuccess: () => {
      queryClient.invalidateQueries(['users']);
      setIsModalOpen(false);
      notification.success({ message: 'Пользователь создан' });
    }
  });

  const updateMutation = useMutation(updateUser, {
    onSuccess: () => {
      queryClient.invalidateQueries(['users']);
      setIsModalOpen(false);
      notification.success({ message: 'Данные обновлены' });
    }
  });

  const deleteMutation = useMutation(deleteUser, {
    onSuccess: () => {
      queryClient.invalidateQueries(['users']);
      setIsModalOpen(false);
      notification.success({ message: 'Пользователь удален' });
    }
  });

  const handleSubmit = (values: any) => {
    if (selectedUser) {
      updateMutation.mutate({ ...selectedUser, ...values });
    } else {
      createMutation.mutate(values);
    }
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <PageWrapper>
      <LogoutButton onClick={handleLogout}>
        Выход
      </LogoutButton>
      
      <Content>
        <ListContainer>
          <List<User>
            loading={isLoading}
            dataSource={data || []}
            renderItem={(user) => (
              <List.Item>
                <Avatar 
                  src={user.avatar} 
                  size={40} 
                  shape="square" 
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleEdit(user)} 
                />
                <UserInfo>
                  <Typography.Text 
                    strong 
                    onClick={() => handleEdit(user)} 
                    style={{ cursor: 'pointer' }}
                  >
                    {user.name}
                  </Typography.Text>
                  <Typography.Text type="secondary" style={{ fontSize: '12px' }}>
                    Зарегистрирован {dayjs(user.createdAt).format('DD.MM.YYYY')}
                  </Typography.Text>
                </UserInfo>
              </List.Item>
            )}
          />
        </ListContainer>
        
        <ActionButton onClick={() => { setSelectedUser(null); setIsModalOpen(true); }}>
          Создать пользователя
        </ActionButton>

        <UserForm
          open={isModalOpen}
          initialValues={selectedUser}
          confirmLoading={createMutation.isLoading || updateMutation.isLoading || deleteMutation.isLoading}
          onCancel={() => setIsModalOpen(false)}
          onSubmit={handleSubmit}
          onDelete={(id) => deleteMutation.mutate(id)}
        />
      </Content>
    </PageWrapper>
  );
};

export default UsersPage;