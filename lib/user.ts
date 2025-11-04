'use server';

import { auth } from './auth';

export const signIn = async (email: string, name: string, password: string) => {
  await auth.api.signInEmail({
    body: {
      email: email,
      password: password,
      rememberMe: true,
    },
  });
};

export const signUp = async () => {
  await auth.api.signUpEmail({
    body: {
      email: 'yuuf@gmail.com',
      password: 'password',
      name: 'name',
      rememberMe: true,
    },
  });

  console.log('sone');
};
