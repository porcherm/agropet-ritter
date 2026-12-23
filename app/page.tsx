import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Features,
  OfferGrid,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";
import Link from "next/link";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero retail-hero">
        <div className="wrap hero-inner">
          <HeroCopy eyebrow="Pet shop de bairro" />
          <Photo />
        </div>
      </section>
      <Features title="Comodidades da loja" className="catalog-banner" />
      <OfferGrid title="Encontre o que seu pet precisa" />
      <section className="section retail-routine">
        <div className="wrap split-story">
          <div>
            <p className="eyebrow">Rotina sem complicação</p>
            <h2>O essencial para cuidar bem, perto de casa.</h2>
            <p>
              Encontre produtos, acessórios e cuidados para o dia a dia do seu
              pet. A equipe confirma estoque, valores e a melhor forma de
              retirada ou entrega.
            </p>
          </div>
          <div className="info-stack">
            <div><h3>Repor</h3><p>Consulte os itens que você precisa levar hoje.</p></div>
            <div><h3>Cuidar</h3><p>Veja as opções de banho e tosa disponíveis.</p></div>
            <div><h3>Resolver</h3><p>Combine retirada ou entrega diretamente com a loja.</p></div>
          </div>
        </div>
      </section>
      <section className="special-band retail-band">
        <div className="wrap">
          <div>
            <h2>Precisa repor os itens do seu pet?</h2>
            <p>Consulte estoque, retirada e entrega diretamente com a loja.</p>
          </div>
          <Link className="btn" href="/catalogo">
            Explorar catálogo
          </Link>
        </div>
      </section>
      <Steps title="Da consulta à retirada" />
      <ContactPanel />
      <FAQ />
    </>
  );
}
