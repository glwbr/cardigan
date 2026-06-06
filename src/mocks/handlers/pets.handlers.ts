import { HttpResponse, http } from "msw";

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
    const body = (await request.json()) as Record<string, unknown>;

    return HttpResponse.json({ id: crypto.randomUUID(), ...body }, { status: 201 });
  }),
];
