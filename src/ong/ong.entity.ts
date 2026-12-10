import * as bcrypt from 'bcrypt';
import { Column, Entity, OneToMany, PrimaryColumn, Relation } from 'typeorm';
import { Pet } from '../pet/pet.entity.js';
import { Adocao } from '../adocao/adocao.entity.js';

@Entity('ong')
export class Ong {
  @PrimaryColumn()
  id: string;

  @Column({ length: 255, nullable: false })
  nome: string;

  @Column({ length: 255, nullable: false, unique: true })
  razaoSocial: string;

  @Column({ length: 14, nullable: false, unique: true })
  cnpj: string;

  @Column({ length: 255, nullable: false, unique: true })
  email: string;

  @Column({ length: 255, nullable: false })
  senha: string;

  @Column({ length: 255, nullable: false })
  telefone: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  foto: string | null;

  @Column({ length: 255, nullable: false })
  cidade: string;

  @Column({ length: 255, nullable: false })
  endereco: string;

  @Column({ type: 'boolean', nullable: false })
  isOng: boolean;

  @Column({ type: 'datetime', nullable: false })
  dataCriacao: Date;

  // Uma ONG pode cadastrar vários pets
  @OneToMany(() => Pet, (pet) => pet.ong)
  pets: Pet[];

  // Uma ONG pode possuir várias adoções
  @OneToMany(() => Adocao, (adocao) => adocao.ong)
  adocoes: Adocao[];

  criarSenha(senha: string) {
    const saltOrRounds = 10;
    this.senha = bcrypt.hashSync(senha, saltOrRounds);
  }

  trocaSenha(senha: string) {
    const saltOrRounds = 10;
    this.senha = bcrypt.hashSync(senha, saltOrRounds);
  }

  login(senha: string) {
    return bcrypt.compareSync(senha, this.senha);
  }
}
