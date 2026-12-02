import {
    BadRequestException,
    ConflictException,
} from '@nestjs/common';
import { Ong } from '../ong.entity.js';
import { criaOngDTO } from '../dto/criaOng.dto.js';


export class OngValidator {

    static validar(
        dadosOngs: criaOngDTO,
        ongs: Ong[]
    ) {

        // Validar senhas
        if (dadosOngs.senha !== dadosOngs.confirmarSenha) {
            throw new BadRequestException('As senhas não coincidem!');
        }

        // Validar CNPJ
        if (!/^\d{14}$/.test(dadosOngs.cnpj)) {
            throw new BadRequestException(
                'CNPJ deve conter exatamente 14 números!'
            );
        }

        // Verificar CPF duplicado
        if (ongs.some(ongs => ongs.cnpj === dadosOngs.cnpj)) {
            throw new ConflictException(
                'Este CNPJ já está cadastrado!'
            );
        }

        // Verificar e-mail duplicado
        if (ongs.some(ongs => ongs.email === dadosOngs.email)) {
            throw new ConflictException(
                'Este e-mail já está cadastrado!'
            );
        }

        // Validar telefone
        if (!/^\d{11}$/.test(dadosOngs.telefone || '')) {
            throw new BadRequestException(
                'Telefone deve conter DDD + número!'
            );
        }
    }
}