// Valores iniciais aprovados (README, "Condições comerciais"). Sistemas não têm número publicado.
export const STARTING_PRICES = { "landing-page": 600, institucional: 1300, dashboard: 700 } as const;

export const formatPrice = (value: number) => `R$ ${value.toLocaleString("pt-BR")}`;
