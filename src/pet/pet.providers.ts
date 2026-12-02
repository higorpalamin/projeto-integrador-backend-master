import { DataSource } from 'typeorm';

import { Pet } from './pet.entity.js';
import { Ong } from '../ong/ong.entity.js';

export const petProviders = [
  {
    provide: 'PET_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Pet),
    inject: ['DATA_SOURCE'],
  },
  {
    provide: 'ONG_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Ong),
    inject: ['DATA_SOURCE'],
  },
];
