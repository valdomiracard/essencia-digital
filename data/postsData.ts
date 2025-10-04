export interface Post {
  slug: string
  title: string
  summary: string
  date: string
  category: "Carreira" | "Tecnologia" | "Bem-estar" | "Trabalho"
  image: string
  content: string
  readTime?: string
  author?: string
  tags?: string[]
}

export const posts: Post[] = [
  // Carreira
  {
    slug: "primeiro-post",
    title: "Meu Primeiro Post: Iniciando na Carreira de Desenvolvimento",
    summary: "Um relato sincero sobre os primeiros passos na carreira de desenvolvimento e as lições aprendidas no caminho.",
    date: "2025-09-27",
    category: "Carreira",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readTime: "4 min de leitura",
    author: "Valdomira Cardoso",
    tags: ["início de carreira", "desenvolvimento", "aprendizado"],
    content: `
      <h1>Meu Primeiro Post: Iniciando na Carreira de Desenvolvimento</h1>
      
      <p>Começar uma carreira em desenvolvimento pode ser tanto empolgante quanto assustador. Neste post, compartilho minha jornada inicial e as lições que aprendi ao longo do caminho.</p>
      
      <h2>Os Primeiros Passos</h2>
      <p>Quando decidi migrar para a área de tecnologia, me deparei com uma infinidade de linguagens, frameworks e ferramentas. A sensação era de estar perdido em um oceano de possibilidades.</p>
      
      <blockquote>
        "O importante não é saber tudo, mas saber por onde começar."
      </blockquote>
      
      <h2>Lições Aprendidas</h2>
      <ul>
        <li>Foque em fundamentos sólidos antes de pular para frameworks</li>
        <li>A prática constante é mais importante que a teoria perfeita</li>
        <li>Cometer erros faz parte do processo de aprendizado</li>
        <li>A comunidade de desenvolvedores é incrivelmente acolhedora</li>
      </ul>
      
      <h2>Próximos Passos</h2>
      <p>Estou animado para continuar essa jornada e compartilhar mais experiências aqui no blog. Nos próximos posts, vou mergulhar em tópicos específicos como React, Node.js e boas práticas de código.</p>
    `
  },
  {
    slug: "como-progredir-na-carreira", 
    title: "Como Progredir na Carreira de Tecnologia em 2025",
    summary: "Estratégias comprovadas para acelerar seu crescimento profissional e conquistar novas oportunidades no mercado tech.",
    date: "2025-09-20",
    category: "Carreira",
    image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readTime: "6 min de leitura",
    author: "Valdomira Cardoso",
    tags: ["crescimento", "oportunidades", "planos de carreira"],
    content: `
      <h1>Como Progredir na Carreira de Tecnologia em 2025</h1>
      
      <p>O mercado de tecnologia está em constante evolução, e acompanhar essas mudanças é essencial para o crescimento profissional. Neste post, exploramos estratégias práticas para avançar na carreira.</p>
      
      <h2>Desenvolvimento de Habilidades Técnicas</h2>
      <p>Mais importante que saber todas as tecnologias é ter uma base sólida e capacidade de aprendizado rápido. Foque em:</p>
      <ul>
        <li>Lógica de programação e algoritmos</li>
        <li>Padrões de design e arquitetura</li>
        <li>Versionamento de código (Git)</li>
        <li>Testes e qualidade de código</li>
      </ul>
      
      <h2>Networking Estratégico</h2>
      <p>Construir relacionamentos genuínos na comunidade pode abrir portas inesperadas. Participe de:</p>
      <ul>
        <li>Eventos e meetups locais</li>
        <li>Comunidades online (GitHub, Discord)</li>
        <li>Open source projects</li>
      </ul>
      
      <h2>Visibilidade e Marca Pessoal</h2>
      <p>Compartilhar conhecimento através de blogs, redes sociais e contribuições em projetos open source.</p>
    `
  },

  // Tecnologia
  {
    slug: "tecnologia-futuro",
    title: "Tecnologias que Moldarão o Futuro: Tendências para 2025 e Além",
    summary: "Uma análise das tecnologias emergentes que estão transformando indústrias e criando novas oportunidades.",
    date: "2025-09-26", 
    category: "Tecnologia",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readTime: "7 min de leitura",
    author: "Valdomira Cardoso", 
    tags: ["tendências", "inovação", "tecnologia emergente"],
    content: `
      <h1>Tecnologias que Moldarão o Futuro: Tendências para 2025 e Além</h1>
      
      <p>Estamos em um momento de transformação tecnológica acelerada. Neste post, exploramos as principais tendências que definirão os próximos anos.</p>
      
      <h2>Inteligência Artificial Generativa</h2>
      <p>A IA está evoluindo de ferramentas especializadas para assistentes criativos que podem gerar texto, código e imagens. As aplicações incluem:</p>
      <ul>
        <li>Assistentes de programação inteligentes</li>
        <li>Geração de conteúdo automatizada</li>
        <li>Análise preditiva de dados</li>
      </ul>
      
      <h2>Computação Quântica Prática</h2>
      <p>Embora ainda em estágios iniciais, a computação quântica começa a mostrar aplicações práticas em:</p>
      <ul>
        <li>Otimização de rotas e logística</li>
        <li>Descoberta de novos materiais</li>
        <li>Criptografia avançada</li>
      </ul>
      
      <h2>Realidade Estendida (XR)</h2>
      <p>A fusão entre realidade virtual, aumentada e mista está criando novas formas de interação digital para:</p>
      <ul>
        <li>Treinamento corporativo imersivo</li>
        <li>Reuniões virtuais avançadas</li>
        <li>Experiências educacionais interativas</li>
      </ul>
    `
  },
  {
    slug: "inteligencia-artificial",
    title: "Inteligência Artificial no Dia a Dia: Como a IA já está Presente em Nossa Rotina", 
    summary: "Descubra como algoritmos de IA estão integrados em aplicativos e serviços que usamos diariamente.",
    date: "2025-09-15",
    category: "Tecnologia",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readTime: "5 min de leitura",
    author: "Valdomira Cardoso",
    tags: ["IA", "machine learning", "automação"],
    content: `
      <h1>Inteligência Artificial no Dia a Dia</h1>
      
      <p>A Inteligência Artificial já não é mais ficção científica - está integrada em tantos aspectos da nossa vida que muitas vezes nem percebemos.</p>
      
      <h2>IA nos Assistentes Pessoais</h2>
      <p>Desde o Google Assistant até a Siri, os assistentes virtuais usam IA para entender comandos de voz e fornecer respostas contextuais. Eles aprendem com nossos hábitos para oferecer sugestões cada vez mais precisas.</p>
      
      <h2>Recomendações Personalizadas</h2>
      <p>Netflix, Spotify e Amazon usam algoritmos sofisticados para sugerir conteúdo baseado no seu comportamento. Esses sistemas analisam:</p>
      <ul>
        <li>Seu histórico de visualização</li>
        <li>Preferências semelhantes de outros usuários</li>
        <li>Padrões temporais e contextuais</li>
      </ul>
      
      <h2>Saúde e Bem-estar</h2>
      <p>Aplicativos de saúde usam IA para monitorar atividades, sugerir exercícios e até detectar padrões anômalos em:</p>
      <ul>
        <li>Monitoramento de frequência cardíaca</li>
        <li>Análise de padrões de sono</li>
        <li>Recomendações nutricionais personalizadas</li>
      </ul>
    `
  },

  // Bem-estar
  {
    slug: "rotina-saudavel",
    title: "Rotina Saudável: Pequenos Hábitos que Transformam sua Produtividade",
    summary: "Descubra como ajustes simples na sua rotina podem melhorar significativamente seu bem-estar e eficiência.",
    date: "2025-09-22",
    category: "Bem-estar", 
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readTime: "4 min de leitura",
    author: "Valdomira Cardoso",
    tags: ["produtividade", "hábitos", "saúde mental"],
    content: `
      <h1>Rotina Saudável: Pequenos Hábitos que Transformam sua Produtividade</h1>
      
      <p>Grandes mudanças começam com pequenos hábitos. Neste post, compartilho práticas simples que revolucionaram minha rotina.</p>
      
      <h2>Ritual Matinal</h2>
      <p>Começar o dia com intenção define o tom para as horas seguintes. 15 minutos de meditação ou leitura fazem toda diferença. Experimente:</p>
      <ul>
        <li>Acordar 30 minutos mais cedo</li>
        <li>Beber um copo de água ao levantar</li>
        <li>Anotar 3 coisas pelas quais é grato</li>
        <li>Definir uma intenção para o dia</li>
      </ul>
      
      <h2>Pausas Estratégicas</h2>
      <p>A técnica Pomodoro não é apenas sobre trabalho - é sobre descanso consciente que recarrega suas energias. A cada 25 minutos:</p>
      <ul>
        <li>Levante-se e alongue-se</li>
        <li>Beba água</li>
        <li>Olhe pela janela por 2 minutos</li>
        <li>Respire profundamente 5 vezes</li>
      </ul>
      
      <h2>Fim de Dia Consciente</h2>
      <p>Desligar-se verdadeiramente do trabalho é essencial para evitar o burnout e manter a criatividade. Crie um ritual de desligamento:</p>
      <ul>
        <li>Anote as tarefas do próximo dia</li>
        <li>Feche todas as abas do trabalho</li>
        <li>Desative notificações de trabalho</li>
        <li>Pratique 10 minutos de respiração profunda</li>
      </ul>
    `
  },
  {
    slug: "equilibrio-vida-trabalho",
    title: "Equilíbrio entre Vida e Trabalho: Estratégias para o Mundo Remoto",
    summary: "Com o aumento do trabalho remoto, manter limites saudáveis entre vida pessoal e profissional nunca foi tão importante.",
    date: "2025-09-18",
    category: "Bem-estar",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", 
    readTime: "6 min de leitura",
    author: "Valdomira Cardoso",
    tags: ["trabalho remoto", "equilíbrio", "limites"],
    content: `
      <h1>Equilíbrio entre Vida e Trabalho no Mundo Remoto</h1>
      
      <p>O trabalho remoto trouxe flexibilidade, mas também desafiou nossos limites entre vida pessoal e profissional.</p>
      
      <h2>Estabelecendo Limites Físicos</h2>
      <p>Ter um espaço dedicado ao trabalho ajuda seu cérebro a entender quando é hora de focar e quando é hora de descansar. Considere:</p>
      <ul>
        <li>Um cômodo separado apenas para trabalho</li>
        <li>Uma mesa que você possa "deixar" ao final do dia</li>
        <li>Sinalização visual para familiares (porta fechada = foco)</li>
      </ul>
      
      <h2>Rituais de Transição</h2>
      <p>Criar pequenos rituais que marcam o início e fim do dia de trabalho ajuda a fazer a transição mental. Experimente:</p>
      <ul>
        <li>Um café especial apenas nos dias de trabalho</li>
        <li>Uma caminhada rápida para simular o "trajeto"</li>
        <li>Trocar de roupa ao final do expediente</li>
        <li>Uma música específica para iniciar/finalizar</li>
      </ul>
      
      <h2>Comunicação Clara</h2>
      <p>Estabelecer expectativas realistas com colegas e gestores sobre disponibilidade e prazos é fundamental:</p>
      <ul>
        <li>Defina horários de resposta em aplicativos</li>
        <li>Comunique seus horários de trabalho claramente</li>
        <li>Use status de disponibilidade de forma consistente</li>
      </ul>
    `
  },

  // Trabalho
  {
    slug: "ambiente-colaborativo",
    title: "Criando Ambientes Colaborativos: Como Times Remotos Podem Ser Mais Criativos", 
    summary: "Estratégias práticas para fomentar colaboração efetiva e criatividade em equipes distribuídas.",
    date: "2025-09-19",
    category: "Trabalho",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readTime: "5 min de leitura",
    author: "Valdomira Cardoso",
    tags: ["colaboração", "trabalho em equipe", "remoto"],
    content: `
      <h1>Criando Ambientes Colaborativos para Times Remotos</h1>
      
      <p>A colaboração em ambientes remotos requer intencionalidade e ferramentas adequadas para florescer.</p>
      
      <h2>Comunicação Assíncrona Efetiva</h2>
      <p>Aprender a se comunicar claramente sem depender de respostas imedias é crucial para times distribuídos. Pratique:</p>
      <ul>
        <li>Documentação clara e acessível</li>
        <li>Vídeos curtos explicando conceitos complexos</li>
        <li>Expectativas realistas de tempo de resposta</li>
        <li>Revisão de escrita para evitar ambiguidades</li>
      </ul>
      
      <h2>Ferramentas que Conectam</h2>
      <p>Desde Slack até Miro, escolher as ferramentas certas pode fazer ou quebrar a colaboração remota. Considere:</p>
      <ul>
        <li>Plataformas de comunicação (Slack, Teams)</li>
        <li>Ferramentas de whiteboard (Miro, FigJam)</li>
        <li>Sistemas de versionamento (Git, GitHub)</li>
        <li>Plataformas de documentação (Notion, Confluence)</li>
      </ul>
      
      <h2>Cultura de Feedback</h2>
      <p>Criar espaços seguros para compartilhar ideias e receber feedback construtivo. Implemente:</p>
      <ul>
        <li>Revisões de código regulares e respeitosas</li>
        <li>Sessões de brainstorming sem julgamento</li>
        <li>Retrospectivas frequentes da equipe</li>
        <li>Canais de feedback anônimo quando necessário</li>
      </ul>
    `
  },
  {
    slug: "gestao-de-tempo",
    title: "Gestão de Tempo para Desenvolvedores: Técnicas Além do Pomodoro",
    summary: "Explore métodos avançados de gestão de tempo adaptados especificamente para o fluxo de trabalho de desenvolvimento.",
    date: "2025-09-10",
    category: "Trabalho",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readTime: "8 min de leitura", 
    author: "Valdomira Cardoso",
    tags: ["produtividade", "organização", "métodos ágeis"],
    content: `
      <h1>Gestão de Tempo para Desenvolvedores</h1>
      
      <p>Desenvolver software envolve tarefas complexas que exigem diferentes tipos de foco e energia.</p>
      
      <h2>Time Blocking para Desenvolvimento</h2>
      <p>Agendar blocos de tempo para diferentes tipos de tarefas pode aumentar significativamente a produtividade. Experimente:</p>
      <ul>
        <li>Blocos de 2-3 horas para desenvolvimento profundo</li>
        <li>Blocos de 1 hora para revisão de código</li>
        <li>Blocos de 30 minutos para reuniões rápidas</li>
        <li>Blocos flexíveis para imprevistos</li>
      </ul>
      
      <h2>Método Eisenhower para Priorização</h2>
      <p>Classificar tarefas por urgência e importância ajuda a focar no que realmente importa:</p>
      <ul>
        <li><strong>Urgente e Importante:</strong> Faça imediatamente</li>
        <li><strong>Importante mas Não Urgente:</strong> Agende</li>
        <li><strong>Urgente mas Não Importante:</strong> Delegue</li>
        <li><strong>Nem Urgente nem Importante:</strong> Elimine</li>
      </ul>
      
      <h2>Gestão de Contextos</h2>
      <p>Minimizar a troca de contexto entre diferentes projetos e tecnologias preserva energia mental. Estratégias:</p>
      <ul>
        <li>Agrupar tarefas similares no mesmo dia</li>
        <li>Usar ambientes de desenvolvimento separados</li>
        <li>Documentar o estado atual antes de mudar de contexto</li>
        <li>Reservar sextas-feiras para tarefas menores</li>
      </ul>
    `
  }
]

// Funções úteis para trabalhar com posts
export function getPostBySlug(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug)
}

export function getPostsByCategory(category: Post['category']): Post[] {
  // Debug: verifique se a categoria está sendo filtrada corretamente
  console.log(`Filtrando posts da categoria: "${category}"`)
  const filteredPosts = posts.filter(post => {
    const matches = post.category === category
    console.log(`- "${post.title}" (${post.category}) → ${matches ? '✓' : '✗'}`)
    return matches
  })
  console.log(`Total encontrado: ${filteredPosts.length} posts`)
  return filteredPosts
}

export function getRecentPosts(limit?: number): Post[] {
  const sorted = [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  return limit ? sorted.slice(0, limit) : sorted
}

export function getAllCategories(): Post['category'][] {
  return Array.from(new Set(posts.map(post => post.category)))
}

export function searchPosts(query: string): Post[] {
  const lowerQuery = query.toLowerCase()
  return posts.filter(post => 
    post.title.toLowerCase().includes(lowerQuery) ||
    post.summary.toLowerCase().includes(lowerQuery) ||
    post.content.toLowerCase().includes(lowerQuery) ||
    post.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
  )
}