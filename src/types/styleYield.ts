// StyleYield (consumo por estilo y componente)

export interface StyleYield {
  id: number;
  styleId: number;
  styleCode: string;
  componentId: number;
  componentCode: string;
  gsm?: number;
  yieldQuoted?: number;
  yieldReal?: number;
  notes?: string;
  active: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateStyleYieldInput {
  styleId: number;
  componentId: number;
  gsm?: number;
  yieldQuoted?: number;
  yieldReal?: number;
  notes?: string;
}
