import * as bcrypt from 'bcrypt';
import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  PrimaryColumn,
  type Relation,
} from 'typeorm';
import { Pet } from '../pet/pet.entity.js';
import { Adocao } from '../adocao/adocao.entity.js';

@Entity('usuario')
export class Usuario {
  @PrimaryColumn()
  id: string;

  @Column({ length: 255, nullable: false })
  nome: string;

  @Column({ length: 255, nullable: false })
  email: string;

  @Column({ length: 255, nullable: false })
  senha: string;

  confirmarSenha: string;

  @Column({ length: 255, nullable: false })
  cpf: string;

  @Column({ type: 'datetime', nullable: false })
  dataNascimento: Date;

  @Column({ length: 255, nullable: false })
  telefone: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  foto: string | null;

  @Column({ type: 'boolean', nullable: false })
  isUsuario: boolean;

  @Column({ type: 'datetime', nullable: false })
  dataCriacao: Date;

  @OneToMany(() => Adocao, (adocao) => adocao.usuario)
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
