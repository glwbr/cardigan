import { Link, useNavigate, useParams, useSearch } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import * as m from "@/generated/paraglide/messages.js";
import { formatDate } from "@/shared/lib/format-date";
import { Badge } from "@/shared/ui/badge/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card/card";
import { PageShell } from "@/shared/ui/page-shell/page-shell";
import { Skeleton } from "@/shared/ui/skeleton/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs/tabs";

import { PetForm } from "../components/pet-form/pet-form";
import { usePetDetails } from "../hooks/use-pet-details";
import { usePetForm } from "../hooks/use-pet-form";
import type { TPet } from "../model/pet.schema";
import { getPetAge } from "../model/pet-age";
import { PET_SPECIES_ICON, getPetSpeciesLabel } from "../model/pet-species.labels";
import { PET_STATUS_VARIANT, getPetStatusLabel } from "../model/pet-status.labels";
import { ZPetDetailsTabSchema } from "./pet-details-screen.search";

export const PetDetailsScreen = () => {
  const { petId } = useParams({ from: "/pets/$petId" });
  const { tab } = useSearch({ from: "/pets/$petId" });

  const { data: pet, isPending, isError } = usePetDetails(petId);

  const navigate = useNavigate();

  // TODO: why do we need to repeat the PageShell here? Couldnt we use a layout component?
  if (isPending) {
    return (
      <PageShell>
        <PetDetailsSkeleton />
      </PageShell>
    );
  }

  if (isError || !pet) {
    return (
      <PageShell>
        <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {m.pets_not_found()}
        </p>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <Link
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        to="/pets"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        {m.common_back_to_list()}
      </Link>

      <PetHero pet={pet} />

      <Tabs
        className="mt-8"
        onValueChange={(value) => {
          const parsed = ZPetDetailsTabSchema.safeParse(value);
          if (parsed.success) {
            void navigate({
              to: "/pets/$petId",
              params: { petId },
              search: { tab: parsed.data },
            });
          }
        }}
        value={tab}
      >
        <TabsList>
          <TabsTrigger value={ZPetDetailsTabSchema.enum.overview}>{m.pets_tabs_overview()}</TabsTrigger>
          <TabsTrigger value={ZPetDetailsTabSchema.enum.history}>{m.pets_tabs_history()}</TabsTrigger>
        </TabsList>

        <TabsContent value={ZPetDetailsTabSchema.enum.overview}>
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>{m.pets_tabs_overview()}</CardTitle>
                <CardDescription>{getPetSpeciesLabel(pet.species)}</CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="grid gap-3 text-sm">
                  <DetailRow label={m.pets_fields_id()} value={pet.id} mono />
                  <DetailRow label={m.pets_fields_birth_date()} value={formatDate(new Date(pet.birthDate))} />
                  {pet.weightKg !== undefined && (
                    <DetailRow label={m.pets_fields_weight()} value={`${pet.weightKg} kg`} />
                  )}
                  <DetailRow label={m.pets_fields_owner_name()} value={pet.ownerName} />
                  <DetailRow label={m.pets_fields_owner_email()} value={pet.ownerEmail} />
                </dl>
              </CardContent>
            </Card>

            <EditPetCard pet={pet} />
          </div>
        </TabsContent>

        <TabsContent value={ZPetDetailsTabSchema.enum.history}>
          <Card>
            <CardContent className="py-10 text-center text-sm text-muted-foreground">{m.pets_no_history()}</CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageShell>
  );
};

type TEditPetCardProps = { pet: TPet };

const EditPetCard = ({ pet }: TEditPetCardProps) => {
  const form = usePetForm(pet);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{m.pets_edit_pet()}</CardTitle>
      </CardHeader>
      <CardContent>
        <PetForm form={form} />
      </CardContent>
    </Card>
  );
};

type TPetHeroProps = { pet: TPet };

const PetHero = ({ pet }: TPetHeroProps) => (
  <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-center gap-4">
      <div
        aria-hidden="true"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-3xl"
      >
        {PET_SPECIES_ICON[pet.species]}
      </div>
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{pet.name}</h1>
        <p className="text-sm text-muted-foreground">
          {getPetSpeciesLabel(pet.species)} · {getPetAge(pet.birthDate)}
        </p>
      </div>
    </div>
    <Badge variant={PET_STATUS_VARIANT[pet.status]}>{getPetStatusLabel(pet.status)}</Badge>
  </div>
);

type TDetailRowProps = {
  label: string;
  value: string;
  mono?: boolean;
};

const DetailRow = ({ label, value, mono = false }: TDetailRowProps) => (
  <div className="flex flex-wrap items-baseline justify-between gap-2">
    <dt className="font-medium text-muted-foreground">{label}</dt>
    <dd className={mono ? "font-mono text-xs text-foreground" : "text-foreground"}>{value}</dd>
  </div>
);

const PetDetailsSkeleton = () => (
  <div className="space-y-6">
    <Skeleton className="h-4 w-32" />
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center gap-4">
        <Skeleton className="h-16 w-16 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
    </div>
    <Skeleton className="h-10 w-64" />
    <div className="grid gap-4 lg:grid-cols-2">
      <Skeleton className="h-56" />
      <Skeleton className="h-56" />
    </div>
  </div>
);
