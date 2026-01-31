import React from 'react';
import { Button, Result } from 'antd';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <Result
      status="404"
      title="404"
      subTitle="Извините, страница не существует."
      extra={<Button type="primary" onClick={() => navigate('/users')}>Назад к пользователям</Button>}
    />
  );
};

export default NotFoundPage;