import type { Bebida } from "./bebida";
import type { Marmita } from "./marmita";

export type Pedido = {
    id: number;
    marmitaId: number;
    bebidaId: number | null;
    quantidade: number;
    status: string;
    valorTotal: number;
    marmita?: Marmita;
    bebida?: Bebida;
}
