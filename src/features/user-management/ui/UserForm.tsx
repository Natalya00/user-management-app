import React, { useEffect } from 'react';
import { Form, Input, Modal, Button, Space } from 'antd';
import styled from 'styled-components';
import { User } from '../../../entities/user/model/types';

const StyledBlueButton = styled(Button)`
  background-color: #2b6394 !important;
  border-color: #2b6394 !important;
  color: #fff !important;
  border-radius: 4px;
  height: 32px;
  padding: 0 15px;
  
  &:hover {
    background-color: #1e4669 !important;
    border-color: #1e4669 !important;
  }
  
  &:disabled {
    background-color: #d9d9d9 !important;
    border-color: #d9d9d9 !important;
    color: rgba(0, 0, 0, 0.25) !important;
  }
`;

const FooterWrapper = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== 'isEdit',
})<{ isEdit: boolean }>`
  display: flex;
  justify-content: ${props => props.isEdit ? 'space-between' : 'flex-end'};
  width: 100%;
  margin-top: 10px;
`;

interface UserFormProps {
  open: boolean;
  onCancel: () => void;
  onSubmit: (values: any) => void;
  onDelete?: (id: string) => void;
  confirmLoading: boolean;
  initialValues?: User | null;
}

export const UserForm: React.FC<UserFormProps> = ({ 
  open, onCancel, onSubmit, onDelete, confirmLoading, initialValues 
}) => {
  const [form] = Form.useForm();
  const isEdit = !!initialValues;

  useEffect(() => {
    if (open) {
      form.setFieldsValue(initialValues || { name: '', avatar: '' });
    }
  }, [open, initialValues, form]);

  return (
    <Modal
      title={isEdit ? "Редактирование пользователя" : "Создание пользователя"}
      open={open}
      onCancel={onCancel}
      closable={!confirmLoading} 
      destroyOnHidden 
      footer={
        <FooterWrapper isEdit={isEdit}>
          {isEdit && (
            <StyledBlueButton 
              onClick={() => onDelete?.(initialValues!.id)}
              disabled={confirmLoading}
            >
              Удалить
            </StyledBlueButton>
          )}
          <Space>
            <StyledBlueButton 
              onClick={() => form.submit()} 
              loading={confirmLoading}
            >
              {isEdit ? 'Сохранить' : 'Создать'}
            </StyledBlueButton>
            <StyledBlueButton 
              onClick={onCancel}
              disabled={confirmLoading}
            >
              Отмена
            </StyledBlueButton>
          </Space>
        </FooterWrapper>
      }
    >
      <Form form={form} layout="vertical" onFinish={onSubmit}>
        {isEdit && (
          <Form.Item label="id" name="id">
            <Input disabled />
          </Form.Item>
        )}
        
        <Form.Item 
          label="Имя" 
          name="name" 
          rules={[{ required: true, message: 'Заполните поле' }]}
          required={false}
        >
          <Input />
        </Form.Item>

        <Form.Item 
          label="Ссылка на аватарку" 
          name="avatar" 
          rules={[
            { required: true, message: 'Заполните поле' },
            { type: 'url', message: 'Введите корректную ссылку' }
          ]}
          required={false}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};