import { DataSource } from 'typeorm';

export const dataBaseProviders = [
  {
    provide: 'DATA_SOURCE',
    useFactory: async () => {
      const dataSource = new DataSource({
        type: 'mysql',
        host: 'localhost',
        port: 3306,
        username: 'root',
        password: '',
        database: 'projeto_integrador',
        entities: ['dist/**/*.entity.js'],
        synchronize: true,
      });
      return dataSource.initialize();
    },
  },
];
