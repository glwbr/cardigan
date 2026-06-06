import { type TPet, ZPetSchema } from "./pet.schema";

/**
 * Parses a raw DTO into a validated domain Pet.
 * Throws if the input does not match ZPetSchema.
 */
export const toPet = (dto: unknown): TPet => {
  return ZPetSchema.parse(dto);
};

export const toPetList = (dtos: Array<unknown>): Array<TPet> => {
  return dtos.map(toPet);
};
