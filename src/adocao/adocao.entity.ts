import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Ong } from '../ong/ong.entity.js';
import { Pet } from '../pet/pet.entity.js';
import { Usuario } from '../usuario/usuario.entity.js';

export enum StatusAdocao {
  PENDENTE = 'PENDENTE',
  APROVADA = 'APROVADA',
  RECUSADA = 'RECUSADA',
}

@Entity('adocao')
export class Adocao {
  @PrimaryColumn()
  id_adocao: string;

  @Column({ type: 'boolean', nullable: false })
  espacoAdequado: boolean;

  @Column({ type: 'boolean', nullable: false })
  passeiosDiarios: boolean;

  @Column({ type: 'boolean', nullable: false })
  filhosMenores: boolean;

  @Column({ type: 'boolean', nullable: false })
  condicoesVeterinarias: boolean;

  @Column({ length: 255, nullable: false })
  justificativa: string;

  @Column({ type: 'datetime', nullable: false })
  dataSolicitacao: Date;

  // Uma adoção pertence a um usuário
  @ManyToOne(() => Usuario, (usuario) => usuario.adocoes, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'idUsuario' })
  usuario: Relation<Usuario>;

  @ManyToOne(() => Pet, (pet) => pet.adocoes, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'idPet' })
  pet: Pet;

  // Uma adoção pertence a uma ONG
  @ManyToOne(() => Ong, (ong) => ong.adocoes, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'idOng' })
  ong: Ong;

  @Column({
    type: 'enum',
    enum: StatusAdocao,
    default: StatusAdocao.PENDENTE,
  })
  status: StatusAdocao;
}
