import { DataSource } from 'typeorm';
import { Ong } from './ong.entity.js';

export const ongProviders = [
  {
    provide: 'ONG_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Ong),
    inject: ['DATA_SOURCE'],
  },
];
