/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Agropet Ritter",
  brand: "Agropet Ritter",
  label: "Produtos e cuidados para pets",
  theme: "retail",
  headline: "Tudo para cuidar do seu melhor amigo.",
  subtitle:
    "Produtos para pets e serviços de banho e tosa no Parque Granja Esperança.",
  cta: "Consultar produtos",
  listing: "Catálogo",
  route: "catalogo",
  phone: "(51) 99337-4951",
  number: "5551993374951",
  whatsapp: false,
  address: "Endereço exato a confirmar",
  district: "Parque Granja Esperança",
  social: "https://www.instagram.com/agropetritter/",
  socialLabel: "Instagram",
  intro:
    "A Agropet Ritter atua como pet shop em Cachoeirinha. Fontes comerciais mencionam produtos e acessórios, banho e tosa, entrega e retirada. Consulte a loja para confirmar disponibilidade.",
  photo:
    "Cão ao lado de prateleiras de produtos pet, cenário ilustrativo gerado.",
  steps: [
    ["Encontre o que precisa", "Explore as categorias da vitrine."],
    [
      "Consulte a loja",
      "Confirme estoque, preço ou disponibilidade por telefone.",
    ],
    ["Combine a retirada", "Pergunte pelas opções de entrega ou retirada."],
  ],
  features: [
    ["Loja pet", "Seleção de produtos e acessórios a confirmar."],
    ["Higiene e estética", "Consulte a agenda de banho e tosa."],
    ["Entrega e retirada", "Opções citadas nas fontes; consulte condições."],
  ],
  faqs: [
    [
      "Onde fica a loja?",
      "As fontes apontam dois endereços diferentes. Confirme diretamente com a equipe antes de ir.",
    ],
    [
      "Posso fazer pedidos online?",
      "Este catálogo não efetua compras. Consulte a loja para combinar o pedido.",
    ],
    [
      "Existe entrega?",
      "A entrega é divulgada em diretórios, mas área, valor e prazo precisam ser confirmados.",
    ],
  ],
  mark: "AR",
  phoneNumber: "5551993374951",
  addressConfirmed: false,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
