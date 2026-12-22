export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "produtos",
    name: "Produtos para pets",
    category: "Loja",
    description: "Consulte as opções e o estoque disponível na loja.",
    icon: "ShoppingBag",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "acessorios",
    name: "Acessórios",
    category: "Loja",
    description: "Pergunte pelos acessórios adequados ao seu animal.",
    icon: "Package",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "banho-tosa",
    name: "Banho e tosa",
    category: "Serviços",
    description:
      "Consulte os serviços de higiene e estética e solicite um horário.",
    icon: "Bath",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "entrega",
    name: "Entrega e retirada",
    category: "Conveniência",
    description: "Confirme as condições, regiões atendidas e disponibilidade.",
    icon: "Truck",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
