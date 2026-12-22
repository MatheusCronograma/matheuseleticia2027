export const url = "https://matheuseleticia2027.com.br/";
export const date = "2027-09-12T00:00:00-03:00";
// PROVISÓRIO: substituir pelo relato dos noivos.
export const story =
  "Entre conversas demoradas e planos feitos a dois, fomos descobrindo a alegria de dividir os dias mais simples. Agora queremos celebrar esse amor com quem fez parte do caminho. Que bom ter você aqui!";
export type Gift = {
  id: string;
  name: string;
  description: string;
  image: string;
  totalCents: number;
  raisedCents: number;
};
export interface GiftRepository {
  list(): Promise<Gift[]>;
}
export interface PixGateway {
  create(input: {
    giftId: string;
    amountCents: number;
    idempotencyKey: string;
  }): Promise<{ paymentId: string; pixCode: string }>;
}
export const demo: GiftRepository = {
  async list() {
    return [
      {
        id: "viagem",
        name: "Lua de mel",
        description: "Uma viagem para começar a vida de casados.",
        image: "plane",
        totalCents: 500000,
        raisedCents: 175000,
      },
      {
        id: "jantar",
        name: "Jantar a dois",
        description: "Uma noite especial para brindar ao nosso amor.",
        image: "wine",
        totalCents: 60000,
        raisedCents: 30000,
      },
      {
        id: "casa",
        name: "Nosso cantinho",
        description: "Detalhes para deixar a casa com a nossa cara.",
        image: "home",
        totalCents: 200000,
        raisedCents: 40000,
      },
    ];
  },
};
