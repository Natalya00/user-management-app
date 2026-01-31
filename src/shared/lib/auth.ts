import axios from 'axios';

export const fakeLoginApi = (login: string, pass: string): Promise<string> => {
  return axios.post('/fake-auth', { login, pass }, {
    timeout: 2000,
    adapter: () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (login === 'admin' && pass === 'admin') {
            resolve({
              data: 'fake-jwt-token-123',
              status: 200,
              statusText: 'OK',
              headers: {},
              config: {
                headers: {}
              } as any
            });
          } else {
            reject(new Error('Неверный логин или пароль'));
          }
        }, 2000);
      });
    }
  }).then(response => response.data);
};