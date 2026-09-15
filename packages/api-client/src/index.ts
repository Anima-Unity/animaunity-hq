// @animaunity/api-client
// Shared API client, contracts, schemas, and TypeScript types
// consumed by apps/mobile and apps/web-portal.
//
// Populate with actual DTOs/schemas mirrored from the
// backend-kotlin domain model as each contract is finalized.

export interface PublicMedicalRecordDto {
  type: string;
  recordDate: string;
  nextDueDate?: string;
}

export {};
