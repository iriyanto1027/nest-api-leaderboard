import { defineConfig } from '@mikro-orm/postgresql';
import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
import { User } from './entities/user.entity';
import { Leaderboard } from './entities/leaderboard.entity';

export default defineConfig({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  dbName: process.env.DB_NAME || 'leaderboard',
  entities: [User, Leaderboard],
  metadataProvider: TsMorphMetadataProvider,
  migrations: {
    path: './migrations',
    pathTs: './migrations',
  },
  seeder: {
    path: './src/seeders',
    pathTs: './src/seeders',
    defaultSeeder: 'DatabaseSeeder',
    glob: '!(*.d).{js,ts}',
    emit: 'ts',
    fileName: (className: string) => className,
  },
  debug: process.env.NODE_ENV !== 'production',
});
