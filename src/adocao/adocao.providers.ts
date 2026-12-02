import { DataSource } from 'typeorm';
import { Adocao } from './adocao.entity.js';
import { Pet } from '../pet/pet.entity.js';
import { Usuario } from '../usuario/usuario.entity.js';
import { Ong } from '../ong/ong.entity.js';

export const adocaoProviders = [
  {
    provide: 'ADOCAO_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Adocao),
    inject: ['DATA_SOURCE'],
  },
  {
    provide: 'PET_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Pet),
    inject: ['DATA_SOURCE'],
  },
  {
    provide: 'USUARIO_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Usuario),
    inject: ['DATA_SOURCE'],
  },
  {
    provide: 'ONG_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Ong),
    inject: ['DATA_SOURCE'],
  },
];
