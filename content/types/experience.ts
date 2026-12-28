/** Etapa dentro de un mismo puesto, por ejemplo tras un cambio de stack. */
export type JobStage = {
  dates: string;
  title: string;
  description: string;
};

export type Job = {
  /** Puesto actual: su fecha se destaca con el color de acento. */
  current?: boolean;
  dates: string;
  role: string;
  company: string;
  description: string;
  /** De la más reciente a la más antigua. */
  stages?: JobStage[];
};

export type Case = {
  label: string;
  title: string;
  context: string;
  action: string;
  result: string;
};

export type ExperienceContent = {
  title: string;
  jobs: Job[];
  cases: Case[];
  labels: { context: string; action: string; result: string };
};
