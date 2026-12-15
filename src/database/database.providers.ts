import { DataSource } from 'typeorm';

export const dataBaseProviders = [
  {
    provide: 'DATA_SOURCE',
    useFactory: async () => {
      const dataSource = new DataSource({
        type: 'mysql',
        host: '50.116.112.16',
        port: 3306,
        username: 'vitali04_adm_sauve',
        password: 'N#h140523',
        database: 'vitali04_sauve',
        entities: ['dist/**/*.entity.js'],
        synchronize: false,
        connectTimeout: 6000000,
      });
      return dataSource.initialize();
    },
  },
];
