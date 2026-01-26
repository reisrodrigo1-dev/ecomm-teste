import { Metadata } from "next";
import { HeroSection } from "../../components/pages/oab-1afase/HeroSection";
import { AuthorityBar } from "../../components/pages/oab-1afase/AuthorityBar";
import { MethodologySection } from "../../components/pages/oab-1afase/MethodologySection";
import { OfferSection } from "../../components/pages/oab-1afase/OfferSection";
import { ComparisonSection } from "../../components/pages/oab-1afase/ComparisonSection";
import { oab1afaseData } from "../../constants/oab-1afase-data";

export const metadata: Metadata = {
  title: "OAB 1ª Fase - Extensivo MeuCurso | Aprovação Garantida",
  description: "Sua aprovação na OAB 1ª Fase com a inteligência do BIPE e os maiores especialistas do mercado. Cronograma adaptativo de 130 dias.",
};

export default function New1afasePage() {
  return (
    <div className="w-full min-h-screen">
      <h1 className="sr-only">
        Extensivo OAB 1ª Fase - MeuCurso - Aprovação com BIPE
      </h1>

      <HeroSection
        headline={oab1afaseData.hero.headline}
        highlight={oab1afaseData.hero.highlight}
        subtitle={oab1afaseData.hero.subtitle}
        cta={oab1afaseData.hero.cta}
      />

      <AuthorityBar items={oab1afaseData.authority.items} />

      <MethodologySection steps={oab1afaseData.methodology.steps} />

      <OfferSection offers={oab1afaseData.offer} />

      <ComparisonSection
        others={oab1afaseData.comparison.others}
        meucurso={oab1afaseData.comparison.meucurso}
      />
    </div>
  );
}