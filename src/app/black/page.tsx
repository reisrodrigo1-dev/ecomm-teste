import { AccordionMarkdown } from "@/components/accordion/accordion-markdown";
import { Blog } from "@/components/blog/blog";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { Button } from "@/components/ui/button";
import { CategoryIds } from "@/constants/categories-data";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Promoções de Novembro - Ofertas Especiais em Cursos Jurídicos",
    description: "Aproveite todo o mês de novembro com ofertas especiais em cursos preparatórios para OAB, Pós-Graduação e Concursos Públicos. Categorias Diamante, Ouro, Prata e Bronze com descontos exclusivos!",
};

// Função para calcular progresso da promoção de novembro
function getNovemberProgress() {
    const novemberStart = new Date('2025-11-01'); // Início de novembro
    const novemberEnd = new Date('2025-11-30'); // Final de novembro
    const now = new Date();
    
    // Se não estiver em novembro, retorna valores padrão
    if (now < novemberStart || now > novemberEnd) {
        return {
            tierName: "Diamante",
            tierIndex: 0,
            progressPercentage: 0,
            dayOfMonth: 1,
            totalDays: 30,
            weekProgress: 0
        };
    }
    
    const diffTime = now.getTime() - novemberStart.getTime();
    const dayOfMonth = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    
    // Definir tier baseado nas semanas customizadas
    let weekNumber = 0;
    let weekProgress = 0;
    let dayInCurrentWeek = 0;
    let weekDays = 0;
    let progressPercentage = 0;
    
    if (dayOfMonth >= 1 && dayOfMonth <= 8) {
        // Semana 1: Dias 1-8 (Diamante)
        weekNumber = 0;
        dayInCurrentWeek = dayOfMonth;
        weekDays = 8;
        progressPercentage = (dayOfMonth / 30) * 100;
    } else if (dayOfMonth >= 9 && dayOfMonth <= 15) {
        // Semana 2: Dias 9-15 (Ouro)
        weekNumber = 1;
        dayInCurrentWeek = dayOfMonth - 8;
        weekDays = 7;
        progressPercentage = (dayOfMonth / 30) * 100;
    } else if (dayOfMonth >= 16 && dayOfMonth <= 22) {
        // Semana 3: Dias 16-22 (Prata)
        weekNumber = 2;
        dayInCurrentWeek = dayOfMonth - 15;
        weekDays = 7;
        progressPercentage = (dayOfMonth / 30) * 100;
    } else if (dayOfMonth >= 23 && dayOfMonth <= 30) {
        // Semana 4: Dias 23-30 (Bronze)
        weekNumber = 3;
        dayInCurrentWeek = dayOfMonth - 22;
        weekDays = 8;
        progressPercentage = (dayOfMonth / 30) * 100;
    }
    
    // Calcular progresso dentro da semana atual (0-100%)
    weekProgress = Math.min((dayInCurrentWeek / weekDays) * 100, 100);
    
    // Garantir que o progresso total não ultrapasse 100%
    progressPercentage = Math.min(progressPercentage, 100);
    
    const tiers = [
        { name: "Diamante", color: "from-cyan-400 to-blue-500", bgColor: "bg-cyan-500", icon: "💎" },
        { name: "Ouro", color: "from-yellow-400 to-orange-500", bgColor: "bg-yellow-500", icon: "🥇" },
        { name: "Prata", color: "from-gray-300 to-gray-500", bgColor: "bg-gray-400", icon: "🥈" },
        { name: "Bronze", color: "from-orange-400 to-red-600", bgColor: "bg-orange-600", icon: "🥉" }
    ];
    
    return {
        tierName: tiers[weekNumber].name,
        tierIndex: weekNumber,
        progressPercentage,
        dayOfMonth: Math.min(dayOfMonth, 30),
        totalDays: 30,
        currentTier: tiers[weekNumber],
        allTiers: tiers,
        weekProgress
    };
}

const categories = [
    { name: "Pós-Graduação", urlKey: "Pos-Graduacao", categoryId: CategoryIds.POS },
    { name: "OAB 1ª Fase", urlKey: "OAB-1-Fase", categoryId: CategoryIds.OAB },
    { name: "OAB 2ª Fase", urlKey: "OAB-2-Fase", categoryId: CategoryIds.OAB_2 },
    { name: "Concursos Públicos", urlKey: "Concursos-Publicos", categoryId: CategoryIds.CONT },
];

export default function BlackFridayPage() {
    const progressData = getNovemberProgress();

    const blackFridayData = {
        buttons: [
            { text: "Ver Todas as Ofertas", link: "/#" },
            { text: "Comprar Agora", link: "/#" },
        ],
        infos: [
            { id: 1, title: progressData.currentTier?.icon || "💎", subtitle: progressData.tierName.toUpperCase(), description: "ofertas especiais ativas" },
            { id: 2, title: "30", subtitle: "DIAS", description: "de promoções em novembro" },
            { id: 3, title: "100%", subtitle: "GARANTIA", description: "satisfação ou dinheiro de volta" },
        ],
        accordion: [
            {
                title: "Como Funcionam as Promoções de Novembro?",
                content: `Durante todo o mês de novembro, oferecemos promoções especiais organizadas em categorias: Diamante, Ouro, Prata e Bronze. Cada categoria representa diferentes níveis de ofertas que diminuem semanalmente. Atualmente você está na categoria ${progressData.tierName}!`,
            },
            {
                title: "Como Funcionam as Categorias?",
                content: "As categorias seguem a seguinte ordem: Diamante (semana 1) oferece os maiores descontos, seguido por Ouro (semana 2), Prata (semana 3) e Bronze (semana 4). Aproveite enquanto está nas categorias superiores!",
            },
            {
                title: "Posso Combinar Descontos?",
                content: "Sim, você pode combinar as ofertas de novembro com outros benefícios, como cupons de desconto e programas de fidelidade.",
            },
            {
                title: "Qual é o Prazo de Validade?",
                content: "As ofertas são válidas durante todo o mês de novembro. Cada categoria tem ofertas específicas que mudam semanalmente.",
            },
        ],
    };
    return (
        <div className="col w-full items-center relative" style={{backgroundColor: '#121212', scrollBehavior: 'smooth'}}>
            <h1 className="sr-only">Promoções de Novembro - Ofertas Especiais em Cursos Jurídicos</h1>
            
            {/* Fita da Campanha Black Friday - Topo */}
            <div className="w-full">
                <Image
                    alt="Campanha Black Friday 2025"
                    src="/CAMPANHA BLACK FRIDAY - 2025.png"
                    width={1200}
                    height={200}
                    className="w-full h-auto"
                />
            </div>
            
            {/* Logo Black Friday */}
            <div className="flex justify-center py-8">
                <Image
                    alt="Black Friday 2025 - MeuCurso"
                    src="/logos/BLACK-FRIDAY-2025-3-600x419.png"
                    width={600}
                    height={419}
                    className="max-w-md w-full h-auto"
                />
            </div>
              <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                            <Button className="bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transform hover:scale-105 transition-all animate-[pulse_10s_ease-in-out_infinite] min-w-[280px]">
                                <Link href="#produtos" className="text-white flex items-center gap-2" scroll={true}>
                                    🔥 VER OFERTAS CATEGORIA {progressData.tierName.toUpperCase()}
                                </Link>
                            </Button>
                            
                            <Button className="bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transform hover:scale-105 transition-all min-w-[280px]">
                                <Link href="#produtos" className="text-white flex items-center gap-2" scroll={true}>
                                    ⚡ COMPRAR AGORA - ACESSO IMEDIATO
                                </Link>
                            </Button>
                        </div>
            
            <div className="wrapper col max-w-7xl items-center gap-20 p-5">
                {/* Copywriting impactante */}
                <section className="flex justify-center gap-10 relative">
                    <div className="flex-1 text-center">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            🚨 <span className="text-red-500">ÚLTIMA CHANCE:</span> CATEGORIA {progressData.tierName.toUpperCase()} ACABA EM BREVE! 🚨
                        </h2>
                        
                        <p className="text-xl md:text-2xl text-yellow-400 mb-6 font-semibold">
                            Não perca a oportunidade de estudar com os <span className="text-red-400 font-bold">MAIORES descontos</span> do ano!
                            <br />
                            <span className="text-white">Milhares de aprovados começaram aqui. Seja o próximo! 🏆</span>
                        </p>
                        
                        <div className="p-6 mb-8">
                            <p className="text-white text-lg md:text-xl font-medium leading-relaxed">
                                ⏰ <span className="text-yellow-300 font-bold">ATENÇÃO:</span> As ofertas da categoria <span className="text-cyan-400 font-bold">{progressData.tierName}</span> são <span className="text-red-400 font-bold">LIMITADAS</span>!
                                <br />
                                Prepare-se para OAB, Pós-Graduação e Concursos Públicos com materiais de <span className="text-green-400 font-bold">ALTA QUALIDADE</span> 
                                e suporte completo por preços que você <span className="text-yellow-400 font-bold">NUNCA MAIS VERÁ</span>!
                            </p>
                        </div>
                        
                      
                    </div>
                </section>
            </div>

            {/* Fita da Campanha Black Friday - Ponta a Ponta */}
            <div className="w-full mb-8">
                <Image
                    alt="Campanha Black Friday 2025"
                    src="/CAMPANHA BLACK FRIDAY - 2025.png"
                    width={1200}
                    height={200}
                    className="w-full h-auto"
                />
            </div>

            <div className="wrapper col max-w-7xl items-center gap-20 p-5">
                {/* Indicador de Progresso de Novembro */}
                <div className="p-6 relative border border-gray-600 rounded-xl shadow-2xl bg-gray-800/50 backdrop-blur-sm">
                    <div className="relative z-10">
                        <h3 className="text-white text-xl font-bold mb-4 text-center">
                           Minha Black MeuCurso - Categoria {progressData.tierName}
                        </h3>
                        
                        <div className="flex justify-center items-center mb-6">
                            <div className={`text-6xl ${progressData.currentTier?.bgColor || 'bg-cyan-500'} rounded-full p-4 shadow-lg`}>
                                {progressData.currentTier?.icon || "💎"}
                            </div>
                        </div>
                        
                        <div className="w-full bg-gray-700 rounded-full h-6 mb-4 relative overflow-hidden">
                            {/* Pontos indicadores das semanas */}
                            <div className="absolute inset-0 flex justify-between items-center px-2">
                                {[1, 2, 3, 4].map((week) => {
                                    const isCompleted = week < progressData.tierIndex + 1; // Semanas anteriores completas
                                    const isCurrent = week === progressData.tierIndex + 1; // Semana atual
                                    const isCurrentWithProgress = isCurrent && progressData.weekProgress > 0;
                                    
                                    return (
                                        <div
                                            key={week}
                                            className={`w-3 h-3 rounded-full border-2 z-10 transition-all duration-300 ${
                                                isCompleted 
                                                    ? 'bg-white border-white' 
                                                    : isCurrentWithProgress
                                                        ? 'bg-yellow-400 border-yellow-400'
                                                        : 'bg-transparent border-gray-400'
                                            }`}
                                            style={{ left: `${(week - 1) * 25 + 12.5}%` }}
                                        />
                                    );
                                })}
                            </div>
                            
                            <div
                                className={`h-6 rounded-full transition-all duration-[5000ms] ease-out bg-gradient-to-r ${progressData.currentTier?.color || 'from-cyan-400 to-blue-500'} relative animate-pulse`}
                                style={{ 
                                    width: `${progressData.progressPercentage}%`
                                }}
                            >
                                <div className="absolute inset-0 bg-white opacity-20"></div>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-4 gap-2 text-sm text-gray-300 mb-4">
                            {progressData.allTiers?.map((tier, index) => (
                                <div 
                                    key={tier.name}
                                    className={`text-center p-2 rounded transition-all duration-500 transform ${
                                        index === progressData.tierIndex 
                                            ? 'bg-white/10 text-white font-bold scale-105' 
                                            : index < progressData.tierIndex 
                                                ? 'bg-green-900/30 text-green-300' 
                                                : 'text-gray-400'
                                    }`}
                                >
                                    <div className="text-lg mb-1">{tier.icon}</div>
                                    <div className="text-xs">{tier.name}</div>
                                </div>
                            ))}
                        </div>
                        
                        <div className="text-center">
                            <p className="text-white text-lg font-semibold mb-2">
                                Dia {progressData.dayOfMonth} de {progressData.totalDays} - Novembro
                            </p>
                            <p className="text-yellow-400 font-bold animate-pulse">
                                ⚡ Categoria {progressData.tierName} ativa - Descontos especiais disponíveis!
                            </p>
                            <p className="text-gray-300 text-sm mt-2">
                                Os descontos diminuem semanalmente. Aproveite enquanto está na categoria {progressData.tierName}!
                            </p>
                        </div>
                    </div>
                </div>

                {/* Seção de Benefícios Exclusivos */}
  

                {/* Carousels para cada categoria */}
                <div id="produtos" className="w-full">
                    <h3 className="text-3xl font-bold text-white mb-8 text-center">
                        Comece a Estudar!
                    </h3>
                </div>
                {categories.map((cat) => (
                    <div key={cat.urlKey} className="w-full">
                        <h2 className="text-2xl font-bold text-white mb-4 text-center">
                            {cat.name}
                        </h2>
                        <ProductCarouselRender
                            categoryUrlKey={cat.urlKey}
                            category={cat.categoryId}
                        />
                    </div>
                ))}
            </div>

            {/* Fita da Campanha Black Friday - Após Produtos */}
            <div className="w-full mb-8">
                <Image
                    alt="Campanha Black Friday 2025"
                    src="/CAMPANHA BLACK FRIDAY - 2025.png"
                    width={1200}
                    height={200}
                    className="w-full h-auto"
                />
            </div>

            <div className="wrapper col max-w-7xl items-center gap-20 p-5">
                <Blog isDarkBackground />
                <AccordionMarkdown
                    className="w-full text-white"
                    items={blackFridayData.accordion}
                />
            </div>
            
            {/* Floating Action Button para Mobile */}
            <div className="fixed bottom-2 left-4 right-4 z-50 md:hidden">
                <Button className="w-full bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 py-4 text-lg font-bold animate-bounce shadow-2xl border-2 border-yellow-500">
                    <Link href="/cursos" className="text-white flex items-center justify-center gap-2">
                        🔥 COMPRAR AGORA - CATEGORIA {progressData.tierName.toUpperCase()}
                    </Link>
                </Button>
            </div>
            
            {/* Indicador de urgência flutuante no desktop */}
            <div className="hidden md:block fixed top-30 right-4 z-40 bg-red-600 text-white px-4 py-3 rounded-full shadow-2xl border-2 border-yellow-500 animate-pulse">
                <div className="text-center">
                    <div className="font-bold text-sm">⏰ CATEGORIA {progressData.tierName.toUpperCase()}</div>
                    <div className="text-xs">Ofertas limitadas!</div>
                </div>
            </div>
        </div>
    );
}
