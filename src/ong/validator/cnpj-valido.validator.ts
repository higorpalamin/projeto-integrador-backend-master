import { registerDecorator, ValidationOptions } from 'class-validator';

function validarCNPJ(cnpj: string): boolean {
  if (!/^\d{14}$/.test(cnpj)) {
    return false;
  }

  // Rejeita sequências com todos os dígitos iguais.
  if (/^(\d)\1{13}$/.test(cnpj)) {
    return false;
  }

  const calcularDigito = (numeros: string, pesos: number[]): number => {
    const soma = numeros
      .split('')
      .reduce(
        (total, numero, indice) => total + Number(numero) * pesos[indice],
        0,
      );

    const resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
  };

  const primeiroDigito = calcularDigito(
    cnpj.substring(0, 12),
    [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2],
  );

  const segundoDigito = calcularDigito(
    cnpj.substring(0, 12) + primeiroDigito,
    [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2],
  );

  return (
    Number(cnpj[12]) === primeiroDigito && Number(cnpj[13]) === segundoDigito
  );
}

export function IsCnpjValido(opcoes?: ValidationOptions) {
  return function (objeto: object, propriedade: string) {
    registerDecorator({
      name: 'isCnpjValido',
      target: objeto.constructor,
      propertyName: propriedade,
      options: opcoes,
      validator: {
        validate(valor: unknown) {
          return typeof valor === 'string' && validarCNPJ(valor);
        },
        defaultMessage() {
          return 'Informe um CNPJ válido.';
        },
      },
    });
  };
}
