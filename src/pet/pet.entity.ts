import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Adocao } from '../adocao/adocao.entity.js';
import { Ong } from '../ong/ong.entity.js';

export enum StatusPet {
  DISPONIVEL = 'DISPONIVEL',
  EM_PROCESSO = 'EM_PROCESSO',
  ADOTADO = 'ADOTADO',
}

export enum SexoPet {
  MACHO = 'Macho',
  FEMEA = 'Fêmea',
}

export enum EspeciePet {
  CANINA = 'Canina',
  FELINA = 'Felina',
}

@Entity('pet')
export class Pet {
  @PrimaryColumn()
  id: string;

  @Column({ length: 255, nullable: false })
  nome: string;

  @Column({
    type: 'enum',
    enum: EspeciePet,
    nullable: false,
  })
  especie: EspeciePet;

  @Column({ length: 255, nullable: false })
  raca: string;

  @Column({
    type: 'enum',
    enum: SexoPet,
    nullable: false,
  })
  sexo: SexoPet;

  @Column({ length: 255, nullable: false })
  idade: string;

  @Column({
    type: 'enum',
    enum: StatusPet,
    default: StatusPet.DISPONIVEL,
  })
  status: StatusPet;

  @Column({ type: 'boolean', nullable: false })
  isVacinado: boolean;

  @Column({ type: 'boolean', nullable: false })
  isCastrado: boolean;

  @Column({ length: 255, nullable: false })
  porte: string;

  @Column({ length: 255, nullable: false })
  cidade: string;

  @Column({ length: 255, nullable: false })
  responsavel: string;

  @Column({ length: 255, nullable: false })
  desc: string;

  @Column({ length: 255, nullable: false })
  image: string;

  @Column({ type: 'datetime', nullable: false })
  dataCriacao: Date;

  // Vários pets pertencem a uma ONG
  @ManyToOne(() => Ong, (ong) => ong.pets, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'idOng' })
  ong: Relation<Ong>;

  // Uma pet pode possuir várias solicitações de adoção ao longo do tempo
  @OneToMany(() => Adocao, (adocao) => adocao.pet)
  adocoes: Adocao[];
}
