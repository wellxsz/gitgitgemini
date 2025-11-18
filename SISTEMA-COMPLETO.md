# Sistema NEXUS - Documentação Completa

## Visão Geral
O Sistema NEXUS é uma plataforma completa de gestão escolar desenvolvida em HTML, CSS e JavaScript puro. O sistema possui 4 perfis de usuário com dashboards e funcionalidades específicas.

## Estrutura de Perfis

### 1. ALUNO
**Dashboard:** `dashboard_aluno.html`

**Páginas:**
- `aluno-boletim.html` - Visualização de notas e desempenho acadêmico com gráficos
- `aluno-horarios.html` - Grade de horários semanal completa
- `aluno-comunicados.html` - Avisos e comunicados da escola
- `calendario.html` - Calendário escolar compartilhado
- `configuracoes.html` - Configurações da conta

**Funcionalidades:**
- Consulta de notas por bimestre
- Visualização de horário de aulas
- Recebimento de comunicados
- Acompanhamento de frequência
- Impressão de documentos

---

### 2. PROFESSOR
**Dashboard:** `dashboard-professor.html`

**Páginas:**
- `lancamento-notas.html` - Lançamento de notas dos alunos
- `frequencia.html` - Registro de frequência por turma
- `materiais.html` - Upload e gerenciamento de materiais didáticos
- `professor-minhas-turmas.html` - Visualização das turmas
- `calendario.html` - Calendário escolar
- `comunicados.html` - Envio de comunicados
- `relatorios.html` - Geração de relatórios
- `configuracoes.html` - Configurações da conta

**Funcionalidades:**
- Lançamento e edição de notas
- Registro de presença/falta
- Upload de materiais de aula
- Visualização de turmas e alunos
- Envio de comunicados aos alunos
- Geração de relatórios de desempenho

---

### 3. COORDENAÇÃO
**Dashboard:** `dashboard-coordenacao.html`

**Páginas:**
- `coordenacao-alunos.html` - Gestão completa de alunos
- `coordenacao-professores.html` - Gestão e acompanhamento de professores
- `coordenacao-turmas.html` - Gestão de turmas e distribuição
- `coordenacao-validacao.html` - Validação de notas lançadas
- `coordenacao-relatorios.html` - Relatórios pedagógicos avançados
- `coordenacao-calendario.html` - Gestão do calendário escolar
- `coordenacao-comunicados.html` - Envio de comunicados institucionais
- `configuracoes.html` - Configurações da conta

**Funcionalidades:**
- Acompanhamento pedagógico de alunos
- Gestão de corpo docente
- Validação de lançamentos de notas
- Identificação de alunos em recuperação
- Geração de relatórios gerenciais
- Gestão de turmas e distribuição de professores

---

### 4. SECRETARIA
**Dashboard:** `dashboard-secretaria.html`

**Páginas:**
- `secretaria-matriculas.html` - Gestão de matrículas
- `secretaria-documentos.html` - Emissão de documentos escolares
- `secretaria-historico.html` - Consulta e emissão de históricos
- `secretaria-financeiro.html` - Controle financeiro e mensalidades
- `secretaria-transferencias.html` - Gestão de transferências
- `relatorios.html` - Relatórios administrativos
- `calendario.html` - Calendário escolar
- `configuracoes.html` - Configurações da conta

**Funcionalidades:**
- Cadastro e aprovação de matrículas
- Emissão de documentos (histórico, declarações, certificados)
- Controle de mensalidades e pagamentos
- Gestão de transferências de entrada/saída
- Registro de pagamentos
- Geração de boletos

---

## Páginas Compartilhadas

### `index.html`
Página inicial do site institucional com informações sobre o colégio.

### `login.html`
Sistema de login com seleção de perfil (Aluno, Professor, Coordenação, Secretaria).

### `calendario.html`
Calendário escolar compartilhado entre todos os perfis com eventos e datas importantes.

### `comunicados.html`
Sistema de comunicados acessível por diferentes perfis.

### `configuracoes.html`
Página de configurações de conta com seções de perfil, segurança e notificações.

---

## Arquivos CSS

### `styles.css`
Estilos da página inicial e institucionais.

### `dashboard.css`
Estilos principais de todos os dashboards, incluindo:
- Sidebar navigation
- Headers e perfis de usuário
- Widgets e cards
- Tabelas e formulários
- Modals e botões
- Gráficos e charts
- Status tags e badges
- Responsive design

---

## Arquivos JavaScript

### `sistema.js`
Arquivo JavaScript principal com funções compartilhadas:
- Validações de formulários
- Manipulação de modals
- Busca e filtros
- Interações de UI

### `charts-init.js`
Inicialização de gráficos usando Chart.js para dashboards.

---

## Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos e layouts responsivos
- **JavaScript Vanilla** - Interatividade e funcionalidades
- **Phosphor Icons** - Biblioteca de ícones
- **Chart.js** - Gráficos e visualizações
- **Google Fonts (Poppins, Inria Sans)** - Tipografia

---

## Cores do Sistema

- **Azul Escuro:** `#092F76` - Cor principal
- **Azul Claro:** `#B1B7DC` - Acento
- **Azul Piscina:** `#8ED6D7` - Destaque
- **Bege:** `#EDEED9` - Fundo
- **Aprovado:** `#28a745` - Verde
- **Recuperação:** `#dc3545` - Vermelho
- **Pendente:** `#ffc107` - Amarelo

---

## Navegação do Sistema

Cada perfil possui sua própria sidebar com links específicos. Todas as páginas estão interligadas e funcionais, com navegação consistente e intuitiva.

---

## Funcionalidades Implementadas

✅ Sistema de login multi-perfil
✅ Dashboards personalizados para cada perfil
✅ Gestão completa de alunos
✅ Gestão de professores e turmas
✅ Lançamento e validação de notas
✅ Registro de frequência
✅ Emissão de documentos
✅ Controle financeiro e mensalidades
✅ Sistema de comunicados
✅ Calendário escolar integrado
✅ Relatórios e exportações
✅ Modals e formulários interativos
✅ Busca e filtros em tempo real
✅ Design responsivo
✅ Gráficos e visualizações

---

## Como Usar

1. Abra `index.html` para acessar a página inicial
2. Clique em "Login" para acessar `login.html`
3. Selecione o perfil desejado
4. Navegue pelas páginas específicas do perfil através da sidebar
5. Todas as funcionalidades estão implementadas com JavaScript interativo

---

Sistema desenvolvido para o Colégio Paulo de Alcantara - NEXUS Platform
