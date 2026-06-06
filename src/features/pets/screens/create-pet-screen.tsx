import * as m from "@/generated/paraglide/messages.js";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/shared/ui/sheet";
import { StepperContent, StepperControls, StepperIndicator, StepperProvider } from "@/shared/ui/stepper";

import { BasicsStep } from "../components/create-pet-form/steps/basics-step";
import { DetailsStep } from "../components/create-pet-form/steps/details-step";
import { OwnerStep } from "../components/create-pet-form/steps/owner-step";
import { ReviewStep } from "../components/create-pet-form/steps/review-step";
import { useCreatePetForm } from "../hooks/use-create-pet-form";

type TCreatePetScreenProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
};

export const CreatePetScreen = ({ open, onOpenChange }: TCreatePetScreenProps) => {
  const close = () => onOpenChange(false);

  const { form, stepper, submit, values, isSubmitting } = useCreatePetForm({ onSubmitted: close });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent aria-describedby="create-pet-desc" side={{ base: "bottom", md: "right" }}>
        <SheetHeader>
          <SheetTitle>{m.pets_create_pet()}</SheetTitle>
          <SheetDescription id="create-pet-desc">{m.pets_create_pet_description()}</SheetDescription>
        </SheetHeader>

        <StepperProvider api={stepper}>
          <SheetBody>
            <form
              className="grid gap-6"
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                void submit();
              }}
            >
              <StepperIndicator />

              <StepperContent stepId="basics">
                <BasicsStep form={form} />
              </StepperContent>
              <StepperContent stepId="details">
                <DetailsStep form={form} />
              </StepperContent>
              <StepperContent stepId="owner">
                <OwnerStep form={form} />
              </StepperContent>
              <StepperContent stepId="review">
                <ReviewStep values={values} />
              </StepperContent>
            </form>
          </SheetBody>

          <SheetFooter>
            <StepperControls
              backLabel={m.common_back()}
              finishLabel={m.common_submit()}
              isSubmitting={isSubmitting}
              nextLabel={m.common_next()}
              onFinish={submit}
            />
          </SheetFooter>
        </StepperProvider>
      </SheetContent>
    </Sheet>
  );
};
