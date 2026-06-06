import { useNavigate } from "@tanstack/react-router";
import { PawPrint, Plus } from "lucide-react";
import React from "react";

import * as m from "@/generated/paraglide/messages.js";
import { Button } from "@/shared/ui/button/button";
import { PageShell } from "@/shared/ui/page-shell/page-shell";

import { PetCard } from "../components/pet-card/pet-card";
import { usePetsList } from "../hooks/use-pets-list";
import { CreatePetScreen } from "./create-pet-screen";

const PetsEmpty = ({ onCreate }: { onCreate: () => void }) => (
  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 px-6 py-16 text-center">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
      <PawPrint aria-hidden="true" className="h-7 w-7" />
    </div>
    <h2 className="text-lg font-semibold text-foreground">{m.pets_empty_title()}</h2>
    <p className="mt-1 max-w-sm text-sm text-muted-foreground">{m.pets_empty_description()}</p>
    <Button className="mt-6" onClick={onCreate}>
      <Plus aria-hidden="true" className="h-4 w-4" />
      {m.pets_create_pet()}
    </Button>
  </div>
);

export const PetsListScreen = () => {
  const navigate = useNavigate();
  const { data } = usePetsList();
  const pets = data ?? [];
  const [isCreateOpen, setIsCreateOpen] = React.useState(false);

  const openCreate = () => setIsCreateOpen(true);

  return (
    <PageShell
      actions={
        <Button onClick={openCreate}>
          <Plus aria-hidden="true" className="h-4 w-4" />
          {m.pets_create_pet()}
        </Button>
      }
      description={m.pets_subtitle()}
      title={m.pets_title()}
    >
      {pets.length === 0 ? (
        <PetsEmpty onCreate={openCreate} />
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pets.map((pet) => (
            <PetCard key={pet.id} onOpen={(petId) => navigate({ to: "/pets/$petId", params: { petId } })} pet={pet} />
          ))}
        </section>
      )}

      <CreatePetScreen onOpenChange={setIsCreateOpen} open={isCreateOpen} />
    </PageShell>
  );
};
