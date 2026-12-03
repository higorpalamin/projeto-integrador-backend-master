# Análise do Projeto — Salve uma Pata (`projeto-integrador`)

## 1. Visão Geral e Contexto da Aplicação

O projeto é uma aplicação web desenvolvida em **React + TypeScript + Vite** chamada **Salve uma Pata** (nome do pacote: `projeto-integrador`), voltada para **adoção responsável de animais (cães e gatos)** e **captação de doações** para organizações de proteção animal (ONGs).

A plataforma conecta três tipos principais de perfis:

1. **Visitante / Adotante (`USUARIO`)**: navega pelos animais disponíveis para adoção, filtra por nome/raça, cidade e espécie, visualiza os detalhes de cada pet, preenche um formulário de intenção/triagem de adoção, acompanha suas solicitações e pode copiar a chave PIX para doações.
2. **Organização / Abrigo (`ONG`)**: gerencia os animais sob sua responsabilidade, acompanha as solicitações de adoção recebidas de candidatos e administra os processos de adoção em andamento/concluídos.
3. **Administrador da Plataforma (`ADM`)**: possui visão consolidada da plataforma, relatórios gráficos e telas de gerenciamento de animais, ONGs e usuários.

Atualmente, a aplicação opera **100% no frontend** com dados mockados, camada de serviços local (`src/services/api.ts`) e persistência em `localStorage`, pronta para futura conexão com backend sem depender de servidor rodando.

---

## 2. Stack Tecnológica

Conforme `package.json`, o projeto utiliza:

| Tecnologia | Versão | Papel na aplicação |
| --- | --- | --- |
| React / React DOM | `^19.2.8` | Construção da interface e gerenciamento de estado local/contexto |
| TypeScript | `~6.0.2` | Tipagem estática (`tsc -b`) |
| Vite | `^8.2.0` | Bundler e servidor de desenvolvimento |
| React Router DOM | `^7.18.3` | Roteamento SPA (`BrowserRouter`, `Routes`, `Route`, `Navigate`, hooks de navegação) |
| Lucide React | `^1.46.0` | Biblioteca de ícones |
| Recharts | `^3.10.1` | Gráficos do painel de relatórios administrativos (`RelatoriosAdmin`) |
| ESLint + TypeScript ESLint | `^10.8.0` / `^8.65.0` | Linting e padronização de código |

A estilização é feita com **CSS modularizado por página e componente** (`src/styles/pages/*.css` e `src/styles/components/*.css`), apoiado por tokens de tema definidos em `src/index.css`.

---

## 3. Estrutura de Diretórios

```text
Projeto-integrador/
├── index.html                        # HTML raiz (título "projeto-integrador")
├── package.json                      # Dependências e scripts (dev, build, lint, preview)
├── vite.config.ts                    # Configuração do Vite com plugin React
├── public/                           # Logos da marca ("Salve uma Pata") e favicons
└── src/
    ├── main.tsx                      # Ponto de entrada (StrictMode + BrowserRouter + App)
    ├── App.tsx                       # Provider de autenticação, Header global e definição de rotas
    ├── index.css                     # Variáveis de tema e estilos base
    ├── contexts/
    │   ├── authContext.ts            # Contexto e tipos do usuário logado
    │   └── contextAuth.tsx           # Provider com persistência de sessão em localStorage
    ├── data/
    │   ├── pets.ts                   # Fonte única dos pets mockados
    │   └── usuarios.ts               # Usuários mockados iniciais (ADM, USUARIO, ONG)
    ├── services/
    │   └── api.ts                    # Camada de serviços local (petsService, authService, adocoesService)
    ├── hooks/
    │   └── useManagementModal.ts     # Hook compartilhado para modais de CRUD e visualização
    ├── types/
    │   ├── usuario.ts                # Tipo Role ("ADM" | "USUARIO" | "ONG") e interface Usuario
    │   ├── login.ts                  # Função autenticar(email, senha) delegando para authService
    │   ├── pet-type.ts               # Interfaces Pet / petTesteType, PorteType e EspecieFiltro
    │   └── adocao.ts                 # Interface SolicitacaoAdocao
    ├── pages/                        # Páginas públicas e telas de gerenciamento
    ├── components/                   # Componentes de layout, cards, formulários, modais e dashboard
    └── styles/
        ├── components/               # Folhas de estilo dos componentes
        └── pages/                    # Folhas de estilo das páginas
```

---

## 4. Rotas e Navegação

Definidas em `src/App.tsx`, com `<Header />` exibido em todas as páginas:

| Rota | Componente | Descrição |
| --- | --- | --- |
| `/` | `Home` (`src/pages/home.tsx`) | Página inicial com banner, barra de busca conectada, prévia de até 6 pets e seção de doações |
| `/allpets` | `TodosAnimais` (`src/pages/all-pets.tsx`) | Listagem completa dos animais disponíveis com busca e filtros |
| `/pet/:id` | `PetPage` (`src/pages/pet.tsx`) | Página de detalhes dinâmicos do animal selecionado + modal de solicitação de adoção (`FormAdocao`) |
| `/login` | `Login` (`src/pages/login.tsx`) | Autenticação de usuário |
| `/register` | `Register` (`src/pages/register.tsx`) | Cadastro controlado de **Usuário** e **ONG** com validação e armazenamento local |
| `/usuario` | `Usuario` (`src/pages/usuario.tsx`) | Área logada protegida (`<Navigate to="/" replace />` se não autenticado), renderizando o `Dashboard` |
| `*` | `NotFound` (`src/pages/not-found.tsx`) | Página de conteúdo não encontrado com retorno para `/` |

---

## 5. Autenticação e Perfis de Acesso

A autenticação é controlada por `UsuarioLogadoContext` (`src/contexts/authContext.ts` e `src/contexts/contextAuth.tsx`), com persistência da sessão em `localStorage` (`salve_uma_pata_sessao`).

Os usuários padrão em `src/data/usuarios.ts` (todos com senha `"123456"`) são:

- **ADM**: `admin@email.com` (`Administrador Geral`)
- **USUARIO**: `user@email.com` (`João Silva`)
- **ONG**: `ong@email.com` (`ONG Patinhas Felizes`)

Novos usuários e ONGs cadastrados em `/register` também são salvos localmente via `authService` (`localStorage`) e podem fazer login normalmente.

Quando autenticado, o `Header` (`src/components/header.tsx`) exibe o dropdown `MenuProfile` (`src/components/menu-profile.tsx`) com dados do contexto, fallback seguro de avatar e atalhos para o `Dashboard`.

---

## 6. Mapeamento de Páginas e Componentes

### 6.1 Fluxo Público (Descoberta, Adoção e Doações)

- **`Home` (`src/pages/home.tsx`)** e **`TodosAnimais` (`src/pages/all-pets.tsx`)**:
  - `SearchNav` (`src/components/search.tsx`): barra controlada com filtro por nome/raça, região/cidade e espécie (`Todos`, `Canina`, `Felina`).
  - `PetCard` (`src/components/pet-card.tsx`): renderiza os cards filtrados a partir de `petsService` (`src/data/pets.ts`), com limite configurável (`6` na Home, ilimitado em `/allpets`).
  - `Donations` (`src/components/donations.tsx`): bloco *"Doe & Transforme"* com cópia da chave PIX (`navigator.clipboard.writeText`), cards `Informacoes` e métricas `ItemListaImpacto`.
- **`PetPage` (`src/pages/pet.tsx`)** e **`FormAdocao` (`src/components/form-adocao.tsx`)**:
  - Busca o pet pelo parâmetro `:id` via `petsService.buscarPorId(id)` e exibe suas informações completas.
  - O modal `FormAdocao` exibe os dados do pet, exige login caso o usuário não esteja autenticado e registra solicitações localmente via `adocoesService` (`src/services/api.ts`).

### 6.2 Painel Interno (`Dashboard` em `src/components/dashboard.tsx`)

O `Dashboard` combina a `Sidebar` (`src/components/sidebar.tsx`) com a área principal adaptada por `role`:

| Perfil (`role`) | Itens na `Sidebar` | Visão / Página renderizada no `Dashboard` |
| --- | --- | --- |
| **ADM** | `Painel Dashboard` | `IndicadoresDashboard` |
| **ADM** | `Gerenciar Animais` | `GerenciarAnimais` (`src/pages/gerenciar-animais.tsx`) |
| **ADM** | `Gerenciar ONGs` | `GerenciarOngs` (`src/pages/gerenciar-ongs.tsx`) |
| **ADM** | `Gerenciar Usuários` | `GerenciarUsuarios` (`src/pages/gerenciar-usuarios.tsx`) |
| **ADM** | `Relatórios` | `RelatoriosAdmin` (`src/components/relatorios-admin.tsx` com `recharts`) |
| **ADM** | `Configurações` | `ConfiguracoesConta` |
| **ONG** | `Painel Dashboard` | `IndicadoresDashboard` |
| **ONG** | `Meus animais` | `MeusAnimais` (`src/pages/meus-animais.tsx`) |
| **ONG** | `Solicitações` | `SolicitacoesOng` (`src/pages/solicitacoes-ong.tsx`) |
| **ONG** | `Adoções` | `AdocoesOng` (`src/pages/adocoes-ong.tsx`) |
| **ONG** | `Configurações` | `ConfiguracoesConta` |
| **USUARIO** | `Painel Dashboard` | `IndicadoresDashboard` |
| **USUARIO** | `Minhas adoções` | `GerenciarAdocoes` (`src/pages/gerenciar-adocoes.tsx`) |
| **USUARIO** | `Configurações` | `ConfiguracoesConta` |
| **USUARIO** | `Encontrar animais` | Navega para `/` |

As telas de gestão compartilham **`ManagementTable`** (`src/components/management-table.tsx`) e **`ManagementModal`** (`src/components/management-modal.tsx`) para criação, edição, visualização e confirmação de exclusão sem uso de caixas nativas (`alert`/`prompt`/`confirm`).

---

## 7. Próximos Passos (Integração Futura com Backend)

- Substituir a implementação local em `src/services/api.ts` por chamadas HTTP reais (`fetch`/cliente HTTP) e autenticação via token.
- Conectar os indicadores de `IndicadoresDashboard`, gráficos de `RelatoriosAdmin` e listas de gerenciamento aos endpoints da API.
- Adicionar imagem real para QR Code PIX em `Donations` e asset `/images/pets-banner.jpg` referenciado no CSS do banner do `Dashboard` (`src/styles/components/dashboard.css`).
