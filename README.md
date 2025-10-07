# 🏥 Meu Clínica+ - Sistema de Agendamento para Clínicas

Sistema completo e moderno de agendamento online para clínicas médicas, desenvolvido com Next.js, TypeScript e Tailwind CSS.

## 🚀 Demo Online

**Link do site:** https://meu-clinica-plus.lindy.site

## ✨ Funcionalidades

### 📱 Site Institucional
- Landing page moderna e responsiva
- Seção de especialidades (Cardiologia, Ortopedia, Dermatologia, Odontologia, Nutrição, Psicologia)
- Apresentação dos médicos com fotos e informações
- Seção "Sobre a Clínica"
- Mapa integrado do Google Maps
- Modo claro/escuro

### 📅 Sistema de Agendamento
- Fluxo de agendamento em 3 etapas
- Seleção de especialidade e médico
- Calendário interativo para escolha de data
- Horários disponíveis em tempo real
- Bloqueio automático de horários já agendados
- Confirmação de agendamento com resumo

### 👨‍⚕️ Painel do Médico
- Login individual por médico
- Visualização da agenda do dia
- Lista de próximas consultas
- Histórico de atendimentos
- Confirmação de presença do paciente
- Estatísticas de consultas

### 👨‍💼 Painel Administrativo
- Dashboard com estatísticas
- Gerenciamento de todos os agendamentos
- Filtros por status e médico
- Alteração de status das consultas
- Visualização de médicos cadastrados
- Relatórios visuais

### 👤 Área do Paciente
- Acesso via CPF ou e-mail
- Visualização de consultas agendadas
- Cancelamento de consultas
- Histórico de atendimentos
- Informações de contato da clínica

## 🛠️ Tecnologias Utilizadas

- **Framework:** Next.js 15 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS
- **Componentes:** shadcn/ui
- **Ícones:** Lucide React
- **Datas:** date-fns
- **Temas:** next-themes
- **Animações:** Framer Motion

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/Rauan19/clinicas.git

# Entre na pasta do projeto
cd clinicas

# Instale as dependências
bun install
# ou
npm install

# Execute o servidor de desenvolvimento
bun dev
# ou
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🔐 Credenciais de Demonstração

### Painel Administrativo
- **E-mail:** admin@clinicavidamais.com.br
- **Senha:** admin123

### Painel do Médico
- **E-mail:** carlos.silva@clinicavidamais.com.br
- **Senha:** doctor123

Ou qualquer outro médico:
- ana.paula.costa@clinicavidamais.com.br
- roberto.mendes@clinicavidamais.com.br
- juliana.oliveira@clinicavidamais.com.br
- mariana.santos@clinicavidamais.com.br
- fernando.lima@clinicavidamais.com.br

### Área do Paciente
- **CPF:** 123.456.789-00
- **E-mail:** joao@email.com

## 📁 Estrutura do Projeto

```
meu-clinica-plus/
├── app/
│   ├── admin/          # Painel administrativo
│   ├── agendar/        # Sistema de agendamento
│   ├── medico/         # Painel do médico
│   ├── paciente/       # Área do paciente
│   ├── layout.tsx      # Layout principal
│   └── page.tsx        # Página inicial
├── components/
│   ├── ui/             # Componentes shadcn/ui
│   ├── header.tsx      # Cabeçalho
│   └── footer.tsx      # Rodapé
├── lib/
│   └── data/
│       └── mock-data.ts # Dados mockados
└── public/             # Arquivos estáticos
```

## 🎨 Características do Design

- Design moderno e profissional
- Totalmente responsivo (mobile-first)
- Modo claro e escuro
- Animações suaves
- Tipografia otimizada (Inter)
- Paleta de cores acessível
- Componentes reutilizáveis

## 📊 Dados Mockados

O sistema utiliza dados simulados para demonstração:
- 6 especialidades médicas
- 6 médicos cadastrados
- Agendamentos de exemplo
- Horários disponíveis

## 🚀 Deploy

O projeto pode ser facilmente deployado em:
- Vercel (recomendado)
- Netlify
- AWS Amplify
- Qualquer plataforma que suporte Next.js

```bash
# Build de produção
bun run build
# ou
npm run build
```

## 📝 Próximas Funcionalidades (Roadmap)

- [ ] Integração com banco de dados real (PostgreSQL)
- [ ] Sistema de autenticação JWT
- [ ] Envio de e-mails de confirmação
- [ ] Integração com WhatsApp API
- [ ] Sistema de pagamentos
- [ ] Prontuário eletrônico
- [ ] Telemedicina
- [ ] Múltiplas unidades da clínica

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📄 Licença

Este projeto é open source e está disponível sob a licença MIT.

## 👨‍💻 Desenvolvido por

**Rauan Neves**
- GitHub: [@Rauan19](https://github.com/Rauan19)
- E-mail: rauanconceicao789@gmail.com

---

⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório!
