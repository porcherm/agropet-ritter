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
