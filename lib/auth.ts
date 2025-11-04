import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { organization } from 'better-auth/plugins';
// If your Prisma file is located elsewhere, you can change the path
import { PrismaClient } from '@/lib/generated/prisma';

const prisma = new PrismaClient();
export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    organization({
      // roles: {
      //   owner: {
      //     statements: 'Owner',
      //     description: 'School owner with full access',
      //   },
      //   admin: {
      //     name: 'Admin',
      //     description: 'School administrator',
      //   },
      //   teacher: {
      //     name: 'Teacher',
      //     description: 'Teaching staff',
      //   },
      //   student: {
      //     name: 'Student',
      //     description: 'Student',
      //   },
      //   parent: {
      //     name: 'Parent',
      //     description: 'Parent/Guardian',
      //   },
      // },
    }),
  ],
  database: prismaAdapter(prisma, {
    provider: 'postgresql', // or "mysql", "postgresql", ...etc
  }),
});
