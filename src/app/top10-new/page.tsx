'use client';

export default function Top10Page() {
  const professores = [
    { 
      name: "Marco Antonio Araujo Jr", 
      handle: "@profmarcoantonio", 
      role: "Direito do Consumidor",
      image: "/api/placeholder/150/150"
    },
    { 
      name: "Libero Filho", 
      handle: "@liberofilho", 
      role: "Direito Processual Civil",
      image: "/api/placeholder/150/150"
    },
    { 
      name: "Renata Jaquossi", 
      handle: "@renatajaquossi", 
      role: "Direito do Trabalho",
      image: "/api/placeholder/150/150"
    },
    { 
      name: "Gisele Novaretti", 
      handle: "@giselenovaretti", 
      role: "Direito Penal e Processo Penal",
      image: "/api/placeholder/150/150"
    },
    { 
      name: "Eduardo", 
      handle: "@eduardoprof", 
      role: "Ética Profissional",
      image: "/api/placeholder/150/150"
    }
  ];

  const features = [
    {
      title: "Cronograma de Estudos",
      description: "Cronograma estruturado e otimizado com o que mais cai na OAB."
    },
    {
      title: "Questões Comentadas", 
      description: "Base com questões da FGV comentadas pelos professores."
    },
    {
      title: "Materiais em PDF",
      description: "Todo material de apoio organizado em PDF para download."
    },
    {
      title: "Gestão de Estudos",
      description: "Acompanhe seu progresso e gerencie seus estudos de forma eficiente."
    }
  ];

  const faqs = [
    {
      question: "O meu acesso ao VDE 40 Dias encerra quando?",
      answer: "Seu acesso fica ativo até o dia da sua prova da OAB 1ª Fase - OAB XLI, ou seja, 07/10/2024."
    },
    {
      question: "Quando as atualizações em turma de 40 dias começam?",
      answer: "As atualizações começam no dia estabelecido no cronograma, com aulas ao vivo e materiais complementares."
    },
    {
      question: "Quais materiais complementares eu vou ter acesso? Tem questões e videoaulas?",
      answer: "Você terá acesso a questões comentadas, videoaulas, materiais em PDF e cronograma completo de estudos."
    },
    {
      question: "Quantas disciplinas serão estudadas na turma de 40 dias?",
      answer: "Serão estudadas as principais disciplinas que mais caem na 1ª fase da OAB, focando no que realmente importa."
    },
    {
      question: "Quais as formas de pagamento?",
      answer: "Aceitamos cartão de crédito, PIX, boleto bancário e parcelamento em até 12x sem juros."
    },
    {
      question: "Garantia VDE, o que é?",
      answer: "Oferecemos garantia de satisfação. Se não ficar satisfeito, devolvemos seu investimento conforme nossos termos."
    }
  ];

  return (
    <div className="col w-full">
      {/* Header promocional */}
      <div className="bg-purple-600 text-white text-center py-2 px-4 text-xs font-medium w-full">
        <div className="whitespace-nowrap">
          🎯 OFERTA VÁLIDA ATÉ R$ 23:59H DO DIA 30/8 🎯 APROVEITE OS MELHORES PREÇOS DA HISTÓRIA 🎯 OFERTA VÁLIDA ATÉ R$ 23:59H DO DIA 30/8 🎯
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-purple-50 to-white py-16 w-full">
        <div className="contain">
          <div className="col center gap-8 text-center">
            {/* Logo VDE estilizado */}  
            <div className="relative">
              <div className="text-6xl font-bold text-purple-600">
                TOP 10
              </div>
              <div className="text-sm text-gray-600 mt-2">MeuCurso</div>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight max-w-4xl">
              Ganhe as <span className="text-purple-600">10 questões</span> da sua aprovação em <span className="text-purple-600">40 dias</span> de estudo<br />
              com o Método que já aprovou <span className="text-purple-600">+60 mil alunos!</span>
            </h1>

            <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all shadow-lg">
              FAZER MATRÍCULA
            </button>

            {/* Vídeo preview */}
            <div className="max-w-2xl w-full">
              <div className="relative bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-video bg-gray-900 center relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20"></div>
                  <div className="text-center text-white z-10 col center gap-4">
                    <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full center backdrop-blur-sm">
                      <div className="w-0 h-0 border-l-8 border-r-0 border-b-6 border-t-6 border-l-white border-r-transparent border-t-transparent border-b-transparent ml-1"></div>
                    </div>
                    <h3 className="text-2xl font-bold">Conheça o<br />Método TOP 10<br />por dentro</h3>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 rounded-lg p-2 text-xs text-gray-800">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-purple-500 rounded"></div>
                      <span>Navegando na Plataforma TOP 10 - 1ª Fase OAB</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-8">
              O Método <span className="text-purple-600">mais completo</span> para a sua aprovação na 1ª Fase!
            </h2>

            <p className="text-gray-600 max-w-4xl leading-relaxed">
              Nosso TOP 10: Metodologia e Inovação, com questões inéditas e 6 meses para acelerar sua preparação durante a preparação.
            </p>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="w-full h-32 bg-black rounded-lg mb-4"></div>
                  <h3 className="font-bold text-gray-800 mb-2 text-sm">{feature.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Seção dos Professores */}
      <section className="wrapper bg-gray-50">
        <div className="contain">
          <div className="col gap-12">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800">
              Conheça os seus <span className="text-purple-600">futuros professores</span>
            </h2>

            <div className="flex overflow-x-auto space-x-4 pb-4">
              {professores.map((professor, index) => (
                <div key={index} className="flex-shrink-0 w-64">
                  <div className="bg-gradient-to-b from-purple-600 to-pink-500 rounded-2xl p-6 text-white text-center relative overflow-hidden h-80">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white bg-opacity-10 rounded-full -translate-y-12 translate-x-12"></div>
                    
                    <div className="absolute top-4 left-4">
                      <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full center">
                        <span className="text-white font-bold text-xs">VDE</span>
                      </div>
                    </div>
                    
                    <div className="relative z-10 pt-8">
                      <div className="w-20 h-24 bg-gray-300 bg-opacity-30 rounded-lg mx-auto mb-4"></div>
                      
                      <h3 className="font-bold text-lg mb-1">{professor.name}</h3>
                      <p className="text-purple-200 text-sm mb-3">{professor.handle}</p>
                      <div className="bg-white bg-opacity-20 rounded-full px-4 py-2 text-xs font-medium inline-block">
                        {professor.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Preço */}
      <section className="wrapper bg-white">
        <div className="contain">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -translate-y-16 translate-x-16"></div>
              
              <div className="relative z-10">
                <div className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-6 inline-block">
                  🎯 PROMOÇÃO
                </div>
                
                <div className="mb-6">
                  <div className="text-lg line-through opacity-75 mb-1">De R$ 497,00</div>
                  <div className="text-6xl font-bold mb-2">...R$ 19,78</div>
                  <div className="text-lg opacity-75">ou R$ 235,00 à vista</div>
                </div>
                
                <button className="bg-white text-purple-600 font-bold py-4 px-8 rounded-full text-lg hover:bg-gray-100 transition-colors w-full">
                  Entrar na VDE 40 Dias OAB
                </button>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div className="grid gap-3">
                {[
                  "Atualizações de questões e temas mais atuais",
                  "Acesso completo até o dia da sua prova oficial",
                  "Metodologia VDE com foco na 1ª fase",
                  "Questões inéditas e comentadas",
                  "Cronograma otimizado de 40 dias",
                  "Materiais complementares em PDF",
                  "Videoaulas com professores especialistas",
                  "Suporte técnico e pedagógico",
                  "Acesso via web e mobile",
                  "Simulados no formato da prova",
                  "Correção detalhada de questões",
                  "Estatísticas de desempenho",
                  "Revisões focadas nos pontos fracos",
                  "Garantia VDE de satisfação"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1 flex-shrink-0">✓</span>
                    <span className="text-gray-700 leading-relaxed">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Garantia */}
      <section className="wrapper bg-purple-50">
        <div className="contain">
          <div className="center text-center">
            <div className="max-w-2xl col gap-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                <span className="text-purple-600">Garantia VDE</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Temos a experiência de aprovação de <strong>Método VDE 40</strong>, e se, por algum motivo, você<br />
                considera que o método não é para você, devolvemos o investimento.<br />
                <strong>Sem questionamento!</strong>
              </p>
              <div className="w-24 h-24 bg-purple-100 rounded-full center mx-auto">
                <span className="text-3xl text-purple-600">🛡️</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="wrapper bg-white">
        <div className="contain">
          <div className="col gap-8">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800">
              <span className="text-purple-600">OABeiro</span>, restou alguma dúvida?
            </h2>

            <div className="max-w-3xl mx-auto space-y-4 w-full">
              {faqs.map((faq, index) => (
                <details key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-sm transition-all duration-300 group">
                  <summary className="flex justify-between items-center cursor-pointer list-none">
                    <h3 className="font-bold text-gray-800 text-left pr-4">{faq.question}</h3>
                    <span className="text-purple-600 text-xl transition-transform duration-300">▼</span>
                  </summary>
                  <p className="text-gray-600 mt-4 leading-relaxed transition-all duration-300">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
