export type SagaStatus =
  | "PENDING"
  | "INVENTORY_RESERVED"
  | "PAYMENT_CHARGED"
  | "SHIPMENT_CONFIRMED"
  | "COMPLETED"
  | "COMPENSATING"
  | "COMPENSATED"
  | "FAILED"
  | "PENDING_REVIEW";

export interface SagaStep {
  id: string;
  sagaId: string;
  stepName: string;
  status: "PENDING" | "SUCCESS" | "FAILED" | "COMPENSATED";
  compensatedAt: string | null;
}

export interface Saga {
  id: string;
  status: SagaStatus;
  currentStep: string;
  payload: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}
