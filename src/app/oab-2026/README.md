# Página OAB 2026

Esta página foi criada com base no design e estrutura da página do [Método VDE](https://metodovde.com.br/primeirafase), mas adaptada para usar o sistema de cores e componentes do MeuCurso.

## Características da Página

### Design System Utilizado
- **Cores OAB**: Utiliza as variáveis CSS específicas para OAB definidas no sistema
  - `--course-oab-primary`: Cor principal dos cursos OAB
  - `--course-oab-gradient-primary` e `--course-oab-gradient-secondary`: Gradientes OAB
  - Classe utilitária `gradient-oab` para aplicar o gradiente

### Seções da Página

1. **Hero Section**: 
   - Gradiente OAB como fundo
   - Call-to-action principal
   - Badge do exame (OAB 46º)

2. **Statistics Section**:
   - Números de aprovados, anos de experiência e livros vendidos
   - Usa dados dinâmicos do arquivo `data.tsx`

3. **Plans Section**:
   - Cards de planos com diferentes durações (40, 90, 120, 180 dias)
   - Componente reutilizável `PlanCard`
   - Apenas o plano de 40 dias está ativo

4. **Testimonials Section**:
   - Depoimentos de alunos aprovados
   - Componente reutilizável `TestimonialCard`
   - Sistema de avaliação com estrelas

5. **Methodology Section**:
   - 5 passos da metodologia
   - Componente reutilizável `MethodologyStep`
   - Ícones do Phosphor Icons

6. **Comparison Section**:
   - Comparação entre outros métodos vs nosso método
   - Dados centralizados no arquivo `data.tsx`

7. **Guarantee Section**:
   - Seção de garantia de satisfação
   - Design minimalista

8. **FAQ Section**:
   - Perguntas frequentes
   - Dados centralizados no arquivo `data.tsx`

9. **Final CTA Section**:
   - Call-to-action final com urgência

### Componentes Criados

#### `PlanCard` (`/components/pages/oab-2026/plan-card.tsx`)
- Componente para exibir planos de estudo
- Props: plan object com todas as informações do plano
- Estados: disponível/indisponível, destacado

#### `TestimonialCard` (`/components/pages/oab-2026/testimonial-card.tsx`)
- Componente para depoimentos
- Props: testimonial object com texto, autor e rating
- Sistema de estrelas para avaliação

#### `MethodologyStep` (`/components/pages/oab-2026/methodology-step.tsx`)
- Componente para passos da metodologia
- Props: step object com número, título, descrição e ícone

#### `data.tsx` (`/components/pages/oab-2026/data.tsx`)
- Arquivo centralizado com todos os dados da página
- Arrays: oab2026Plans, testimonials, methodologySteps, statistics, comparisonData, faqData

### SEO e Metadata

#### `metadata.ts` (`/app/oab-2026/metadata.ts`)
- Metadata específica para SEO
- Título, descrição, keywords relacionadas à OAB
- Open Graph e Twitter Cards
- URL canônica

### Responsividade

A página é totalmente responsiva usando classes do Tailwind CSS:
- `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`: Para testimonials
- `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`: Para planos
- `grid-cols-1 md:grid-cols-5`: Para metodologia
- `grid-cols-1 lg:grid-cols-2`: Para comparação

### Acessibilidade

- Uso de elementos semânticos (`section`, `h1`, `h2`, `h3`)
- Classes `sr-only` quando necessário
- Contraste adequado seguindo as diretrizes WCAG
- Textos alternativos para ícones importantes

### Tecnologias Utilizadas

- **Next.js 14+**: Framework React
- **Tailwind CSS**: Estilização
- **Phosphor Icons**: Ícones
- **TypeScript**: Tipagem estática
- **Componentes UI**: Sistema de design interno

### Como Usar

Para reutilizar esta estrutura para outras páginas similares:

1. Copie a estrutura de componentes da pasta `/components/pages/oab-2026/`
2. Adapte o arquivo `data.tsx` com os dados específicos da nova página
3. Ajuste as cores CSS variables se necessário
4. Atualize a metadata no arquivo `metadata.ts`

### Performance

- Componentes otimizados para renderização
- Imagens lazy-loading quando aplicável
- CSS utilities do Tailwind para menor bundle size
- Dados estáticos para melhor cache

## Próximos Passos

- [ ] Adicionar animações suaves (Framer Motion)
- [ ] Implementar accordion para FAQ
- [ ] Adicionar modal de vídeo para demonstração
- [ ] Integrar com sistema de pagamento
- [ ] Adicionar countdown timer para ofertas
- [ ] Implementar tracking de eventos (GTM/GA4)