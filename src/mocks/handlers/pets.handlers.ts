import { HttpResponse, http } from "msw";

import type { CreatePetBody, Pet, UpdatePetBody } from "@/generated/orval/model";
import { env } from "@/shared/config/env";

import { MOCK_PETS } from "../data/pets.data";

const petsCollection = `${env.API_BASE_URL}/pets`;
const petById = `${env.API_BASE_URL}/pets/:petId`;

export const petsHandlers = [
  http.get(petsCollection, ({ request }) => {
    const url = new URL(request.url);
    const status = url.searchParams.get("status");

    const filtered = status ? MOCK_PETS.filter((p) => p.status === status) : MOCK_PETS;

    return HttpResponse.json({ items: filtered });
  }),

  http.get(petById, ({ params }) => {
    const pet = MOCK_PETS.find((p) => p.id === params.petId);

    if (!pet) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json(pet);
  }),

  http.post(petsCollection, async ({ request }) => {
    const body = (await request.json()) as CreatePetBody;
    const pet: Pet = { id: crypto.randomUUID(), ...body };

    // NOTE: mutate the in-memory collection so the invalidated list query reflects the new pet.
    MOCK_PETS.unshift(pet);

    return HttpResponse.json(pet, { status: 201 });
  }),

  http.put(petById, async ({ params, request }) => {
    const pet = MOCK_PETS.find((p) => p.id === params.petId);

    if (!pet) {
      return new HttpResponse(null, { status: 404 });
    }

    const body = (await request.json()) as UpdatePetBody;
    Object.assign(pet, body);

    return HttpResponse.json(pet);
  }),
];
