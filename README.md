# Sistema de Gestão de Currículos

Um sistema web completo para gerenciamento de currículos profissionais, desenvolvido com Next.js, TypeScript e shadcn/ui.

## 🚀 Funcionalidades

### ✅ Implementadas
- **Landing Page** - Página inicial atrativa com apresentação dos benefícios
- **Listagem de Currículos** - Visualização de currículos em cards com busca em tempo real
- **Detalhes do Currículo** - Página completa com todas as informações do candidato
- **Formulário de Cadastro** - Formulário dinâmico com validação completa
- **Field Arrays Dinâmicos** - Adição/remover experiências e formações
- **Validação com Yup** - Validação rigorosa de todos os campos
- **Máscaras de Entrada** - CPF, telefone e outros campos formatados
- **Feedback com Sonner** - Notificações toast para ações do usuário
- **Responsividade** - Layout adaptável para todos os dispositivos
- **Estados Visuais** - Hover, focus e disabled nos botões
- **Navegação Ativa** - Indicação visual da página atual

### 🎨 Design System
- **Paleta de Cores**: Azul e cinza com bom contraste
- **Tipografia**: Geist Sans e Geist Mono
- **Componentes**: shadcn/ui com Tailwind CSS
- **Ícones**: Lucide React

## 🛠️ Stack Tecnológica

- **Framework**: Next.js 16 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **UI Library**: shadcn/ui
- **Formulários**: React Hook Form + Yup
- **Máscaras**: React Input Mask
- **Notificações**: Sonner
- **Ícones**: Lucide React
- **Persistência**: LocalStorage (dados mockados)

## 📁 Estrutura do Projeto

```
├── app/
│   ├── layout.tsx              # Layout principal com Header/Footer
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Estilos globais
│   └── sistema/paginas/curriculos/
│       ├── page.tsx            # Listagem de currículos
│       ├── [id]/page.tsx       # Detalhes do currículo
│       └── novo/page.tsx       # Formulário de cadastro
├── components/
│   ├── header.tsx              # Cabeçalho com navegação
│   ├── footer.tsx              # Rodapé
│   └── ui/                     # Componentes shadcn/ui
├── lib/
│   ├── data.ts                 # Dados mockados e funções
│   └── utils.ts                # Utilitários
└── public/
    └── avatars/                # Imagens de perfil
```

## 🚀 Como Executar

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Executar em desenvolvimento**:
   ```bash
   npm run dev
   ```

3. **Acessar aplicação**:
   - http://localhost:3000

## 📋 Formulário de Cadastro

O formulário inclui validação completa para:

- **Informações Pessoais**: Nome, email, telefone, CPF, resumo
- **Experiências Profissionais**: Empresa, cargo, período, descrição
- **Formações Acadêmicas**: Instituição, curso, período, conclusão
- **Habilidades**: Lista dinâmica de competências

### Funcionalidades Especiais
- **Field Arrays**: Adicionar/remover experiências e formações dinamicamente
- **Máscaras**: CPF (999.999.999-99), Telefone ((99) 99999-9999)
- **Validação em Tempo Real**: Feedback imediato nos campos
- **Estados Visuais**: Botões desabilitados quando inválido

## 🔍 Busca e Filtros

- **Busca em Tempo Real**: Filtra por nome, cargo ou resumo profissional
- **Debounce**: Otimização para performance
- **Resultados Instantâneos**: Atualização automática da lista

## 🎯 Desafios Técnicos Implementados

### 1. Gerenciamento de Formulário Dinâmico
- Uso de `useFieldArray` do React Hook Form
- Validação individual de cada item dinâmico
- Adição/remoção de campos em tempo real

### 2. Filtro e Busca em Tempo Real
- Implementação com `useMemo` para performance
- Busca case-insensitive em múltiplos campos
- Interface responsiva

### 3. Estados Visuais e UX
- Estados hover, focus e disabled nos botões
- Link ativo na navegação
- Feedback visual consistente

## 📱 Responsividade

- **Mobile First**: Design adaptável para dispositivos móveis
- **Breakpoints**: sm, md, lg para diferentes tamanhos
- **Grid Layout**: Flexível e responsivo

## 🔒 Validação e Segurança

- **Yup Schema**: Validação robusta de dados
- **Tipos TypeScript**: Segurança de tipos
- **Sanitização**: Dados limpos e validados

## 🎨 Paleta de Cores

- **Primária**: Azul (#3B82F6)
- **Secundária**: Cinza (#6B7280)
- **Background**: Branco/Índigo claro
- **Texto**: Preto/Cinza escuro

## 📊 Dados Mockados

O sistema utiliza dados mockados armazenados no localStorage:

- 3 currículos de exemplo
- Estrutura completa de dados
- Persistência local

## 🚀 Próximos Passos

- [ ] Integração com API REST
- [ ] Autenticação de usuários
- [ ] Upload real de imagens
- [ ] Exportação em PDF
- [ ] Dashboard administrativo
- [ ] Testes automatizados

## 📝 Scripts Disponíveis

- `npm run dev` - Executa em desenvolvimento
- `npm run build` - Build de produção
- `npm run start` - Executa build de produção
- `npm run lint` - Executa ESLint

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

**Desenvolvido com ❤️ para profissionais que buscam oportunidades**
