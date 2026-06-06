export type TStepperStep<TId extends string> = {
  readonly id: TId;
  readonly label: string;
  readonly optional?: boolean;
};

export type TStepperChangeSource = "next" | "back" | "goTo";

export type TStepperChangeMeta<TId extends string> = {
  readonly source: TStepperChangeSource;
  readonly from: TId;
  readonly to: TId;
};

export type TStepperGuardContext<TId extends string> = {
  readonly from: TId;
  readonly to: TId;
};

type TSharedConfig<TId extends string> = {
  readonly steps: ReadonlyArray<TStepperStep<TId>>;
  readonly canExitStep?: (ctx: TStepperGuardContext<TId>) => boolean | Promise<boolean>;
  readonly onStepChange?: (nextStepId: TId, meta: TStepperChangeMeta<TId>) => void;
};

export type TStepperControlledConfig<TId extends string> = TSharedConfig<TId> & {
  readonly mode: "controlled";
  readonly currentStepId: TId;
  readonly defaultStepId?: never;
};

export type TStepperUncontrolledConfig<TId extends string> = TSharedConfig<TId> & {
  readonly mode: "uncontrolled";
  readonly defaultStepId?: TId;
  readonly currentStepId?: never;
};

export type TUseStepperConfig<TId extends string> = TStepperControlledConfig<TId> | TStepperUncontrolledConfig<TId>;

export type TStepperState<TId extends string> = {
  readonly steps: ReadonlyArray<TStepperStep<TId>>;
  readonly currentStepId: TId;
  readonly currentIndex: number;
  readonly isFirst: boolean;
  readonly isLast: boolean;
  readonly canGoBack: boolean;
  readonly canGoNext: boolean;
};

export type TStepperApi<TId extends string> = {
  readonly state: TStepperState<TId>;
  readonly next: () => Promise<void>;
  readonly back: () => Promise<void>;
  readonly goTo: (id: TId) => Promise<void>;
};
