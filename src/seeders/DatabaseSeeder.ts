import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { User } from '../entities/user.entity';
import * as bcrypt from 'bcrypt';

export class DatabaseSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    // Create Admin User
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = em.create(User, {
      name: 'Admin User',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Create Regular Users
    const userPassword = await bcrypt.hash('user123', 10);
    const user1 = em.create(User, {
      name: 'John Doe',
      email: 'john@example.com',
      password: userPassword,
      role: 'user',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const user2 = em.create(User, {
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: userPassword,
      role: 'user',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const user3 = em.create(User, {
      name: 'Bob Johnson',
      email: 'bob@example.com',
      password: userPassword,
      role: 'user',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await em.flush();
  }
}
