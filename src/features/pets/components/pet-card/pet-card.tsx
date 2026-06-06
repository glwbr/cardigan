import * as m from "@/generated/paraglide/messages.js";
import { Badge } from "@/shared/ui/badge/badge";
import { Button } from "@/shared/ui/button/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card/card";
import type { TPet } from "../../model/pet.schema";
import { getPetAge } from "../../model/pet-age";
import { PET_SPECIES_ICON, getPetSpeciesLabel } from "../../model/pet-species.labels";
import { PET_STATUS_VARIANT, getPetStatusLabel } from "../../model/pet-status.labels";

type TPetCardProps = {
  pet: TPet;
  onOpen?: (petId: string) => void;
};

export const PetCard = ({ pet, onOpen }: TPetCardProps) => {
  return (
    <Card className="group flex h-full flex-col hover:-translate-y-0.5 hover:shadow-card-hover">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-xl"
          >
            {PET_SPECIES_ICON[pet.species]}
          </div>
          <div>
            <CardTitle>{pet.name}</CardTitle>
            <p className="text-xs text-muted-foreground">
              {getPetSpeciesLabel(pet.species)} · {getPetAge(pet.birthDate)}
            </p>
          </div>
        </div>
        <Badge variant={PET_STATUS_VARIANT[pet.status]}>{getPetStatusLabel(pet.status)}</Badge>
      </CardHeader>

      <CardContent className="flex-1 text-sm text-muted-foreground">
        <p className="truncate">
          <span className="font-medium text-foreground">{pet.ownerName}</span> · {pet.ownerEmail}
        </p>
      </CardContent>

      {onOpen && (
        <CardFooter className="justify-end">
          <Button onClick={() => onOpen(pet.id)} size="sm" type="button" variant="outline">
            {m.common_open()}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};
