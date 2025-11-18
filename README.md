# Sistema NEXUS - Gestão Escolar

Sistema completo de gestão escolar desenvolvido com HTML, CSS e JavaScript puro.

## Estrutura do Sistema

### Páginas Principais

#### Página Inicial (index.html)
- Landing page institucional com informações sobre o sistema
- Apresentação de recursos e funcionalidades
- Botão de login que redireciona para a página de autenticação

#### Login (login.html)
- Sistema de autenticação com seleção de perfil de usuário
- Suporte para 4 tipos de usuários:
  - Aluno
  - Professor
  - Coordenação
  - Secretaria
- Redirecionamento automático baseado no tipo de usuário

### Dashboards por Perfil

#### Dashboard do Aluno (dashboard_aluno.html)
- Visualização de boletim escolar
- Calendário de aulas e eventos
- Frequência escolar
- Horário de aulas
- Avisos escolares

#### Dashboard do Professor (dashboard-professor.html)
- Agenda de aulas do dia
- KPIs: Total de alunos, turmas, aulas dadas
- Ações rápidas: lançar notas, frequência, materiais, relatórios
- Tarefas pendentes
- Atividades recentes

#### Dashboard da Coordenação (dashboard-coordenacao.html)
- Visão geral da instituição
- Gestão de alunos, professores e turmas
- Acesso a relatórios gerenciais
- Calendário de eventos
- Comunicados

#### Dashboard da Secretaria (dashboard-secretaria.html)
- Gestão administrativa
- Controle de matrículas
- Documentação escolar

### Módulos Funcionais

#### Gestão de Alunos
- **gestao-alunos.html**: Lista básica de alunos
- **gestao-alunos-avancada.html**: Gestão completa com filtros e ações

#### Gestão de Professores (gestao-professores.html)
- Cadastro e gerenciamento de professores
- Visualização de disciplinas e turmas
- Status de vínculo

#### Gestão de Turmas (gestao-turmas.html)
- Cadastro de turmas
- Associação com professores
- Controle de alunos por turma
- Gerenciamento de disciplinas

#### Lançamento de Notas (lancamento-notas.html)
- Interface para lançamento de notas por turma
- Cálculo automático de status (aprovado/recuperação/reprovado)
- Observações por aluno
- Filtros por turma, bimestre e tipo de avaliação

#### Registro de Frequência (frequencia.html)
- Marcação de presença/falta por aula
- Percentual de frequência por aluno
- Alertas visuais para frequências críticas
- Filtros por turma, data e horário

#### Materiais Didáticos (materiais.html)
- Upload e compartilhamento de materiais
- Suporte para PDF, PPT, DOC, vídeos
- Contadores de downloads/visualizações
- Organização por turma

#### Relatórios (relatorios.html)
- Boletim escolar
- Desempenho por turma
- Frequência geral
- Aprovação e reprovação
- Desempenho de professores
- Histórico escolar
- Exportação em PDF, Excel e CSV

#### Calendário (calendario.html)
- Visualização mensal de eventos
- Navegação entre meses
- Sidebar com próximos eventos
- Categorização de eventos (provas, reuniões, feriados)

#### Comunicados (comunicados.html)
- Criação e gerenciamento de comunicados
- Categorização por destinatário
- Marcação de urgência
- Estatísticas de visualização
- Ações: editar, excluir, compartilhar

#### Configurações (configuracoes.html)
- Perfil do usuário
- Alteração de senha
- Configurações de notificações
- Preferências de aparência
- Toggle switches para ativação/desativação de recursos

## Funcionalidades JavaScript (sistema.js)

### Sistema de Login
- Autenticação simulada
- Redirecionamento baseado em perfil
- Validação de formulários

### Interatividade Geral
- Busca em tempo real em tabelas
- Filtros dinâmicos
- Navegação de calendário
- Toggle switches

### Gestão de Notas
- Cálculo automático de status
- Validação de valores (0-10)
- Atualização dinâmica de interface

### Gestão de Frequência
- Checkboxes mutuamente exclusivos (presente/falta)
- Atualização de percentuais

### Gerenciamento de Materiais
- Upload simulado de arquivos
- Download de materiais
- Exclusão com confirmação

### Relatórios
- Simulação de geração de relatórios
- Aplicação de filtros
- Download em diferentes formatos

### Comunicados
- Modal para novo comunicado
- Ações de edição e exclusão
- Compartilhamento

### Configurações
- Salvamento de preferências
- Alteração de senha com validação
- Toggle de notificações

## Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização com Flexbox e Grid
- **JavaScript**: Interatividade e manipulação do DOM
- **Phosphor Icons**: Biblioteca de ícones
- **Google Fonts (Poppins)**: Tipografia moderna

## Estrutura de Arquivos

\`\`\`
/
├── index.html                      # Landing page
├── login.html                      # Página de login
├── dashboard-professor.html        # Dashboard do professor
├── dashboard_aluno.html           # Dashboard do aluno
├── dashboard-coordenacao.html     # Dashboard da coordenação
├── dashboard-secretaria.html      # Dashboard da secretaria
├── gestao-alunos.html            # Gestão básica de alunos
├── gestao-alunos-avancada.html   # Gestão avançada de alunos
├── gestao-professores.html       # Gestão de professores
├── gestao-turmas.html            # Gestão de turmas
├── lancamento-notas.html         # Lançamento de notas
├── frequencia.html               # Registro de frequência
├── materiais.html                # Materiais didáticos
├── relatorios.html               # Relatórios
├── calendario.html               # Calendário escolar
├── comunicados.html              # Comunicados
├── configuracoes.html            # Configurações
├── inst_emp.html                 # Página institucional
├── sistema.js                    # JavaScript principal
├── script.js                     # Scripts adicionais
├── styles.css                    # CSS principal
├── dashboard.css                 # CSS dos dashboards
├── gestao-alunos.css            # CSS de gestão
└── gestao-professores.css       # CSS de professores
\`\`\`

## Como Usar

1. Abra o arquivo `index.html` em um navegador
2. Clique no botão "LOGIN" para acessar a página de autenticação
3. Selecione um tipo de usuário (Aluno, Professor, Coordenação ou Secretaria)
4. Preencha as credenciais (qualquer valor funciona para demonstração)
5. Navegue pelas diferentes funcionalidades usando o menu lateral

## Funcionalidades Implementadas

✅ Sistema de login com múltiplos perfis
✅ Dashboards personalizados por tipo de usuário
✅ Gestão completa de alunos, professores e turmas
✅ Lançamento de notas com cálculo automático de status
✅ Registro de frequência com percentuais
✅ Upload e gerenciamento de materiais didáticos
✅ Geração de relatórios diversos
✅ Calendário interativo com eventos
✅ Sistema de comunicados
✅ Configurações de usuário e notificações
✅ Busca e filtros em todas as tabelas
✅ Ações CRUD em todos os módulos
✅ Interface responsiva
✅ Validação de formulários
✅ Interatividade completa com JavaScript

## Observações

- Este é um sistema de demonstração/protótipo
- Não possui backend real ou banco de dados
- As ações (salvar, excluir, etc.) são simuladas com alerts
- Ideal para apresentações e testes de interface
- Todos os dados são estáticos e não persistem

## Melhorias Futuras

- Integração com backend real (Node.js, PHP, etc.)
- Banco de dados (MySQL, PostgreSQL, MongoDB)
- Autenticação JWT
- Upload real de arquivos
- Geração real de PDFs e Excel
- Sistema de notificações em tempo real
- PWA para acesso offline
- Testes automatizados

## Licença

Projeto desenvolvido para fins educacionais.

---

**Desenvolvido por:** Equipe NEXUS
**Versão:** 1.0.0
**Data:** 2025
