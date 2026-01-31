import React from 'react';
import { Form, Input, Button, notification, Typography } from 'antd';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { fakeLoginApi } from '../../../shared/lib/auth';

const { Title } = Typography;

const FormContainer = styled.div`
  width: 400px;
  padding: 40px;
  background: #fff;
  border-radius: 4px;
`;

const StyledTitle = styled(Title)`
  margin-bottom: 30px !important;
  font-weight: 400 !important;
  font-size: 20px !important;
`;

const ActionWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
`;

const StyledButton = styled(Button)`
  background-color: #2b6394;
  border-color: #2b6394;
  height: 40px;
  padding: 0 30px;
  
  &:hover {
    background-color: #1e4669 !important;
    border-color: #1e4669 !important;
  }
`;

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: ({ login, pass }: { login: string; pass: string }) => 
        fakeLoginApi(login, pass), 
    onSuccess: (token) => {
      localStorage.setItem('token', token); 
      navigate('/users'); 
    },
    onError: (error: Error) => {
      notification.error({ 
        message: 'Ошибка авторизации', 
        description: error.message 
      });
    }
  });

  const onFinish = (values: any) => {
    mutation.mutate({ login: values.username, pass: values.password });
  };

  return (
    <FormContainer>
      <StyledTitle level={4}>Авторизация</StyledTitle>
      <Form onFinish={onFinish} layout="vertical">
        <Form.Item 
          name="username" 
          rules={[{ required: true, message: 'Введите логин' }]} 
        >
          <Input placeholder="Логин" size="large" />
        </Form.Item>

        <Form.Item 
          name="password" 
          rules={[{ required: true, message: 'Введите пароль' }]}
        >
          <Input.Password placeholder="Пароль" size="large" />
        </Form.Item>

        <ActionWrapper>
          <StyledButton 
            type="primary" 
            htmlType="submit" 
            loading={mutation.isLoading} 
          >
            Войти
          </StyledButton>
        </ActionWrapper>
      </Form>
    </FormContainer>
  );
};