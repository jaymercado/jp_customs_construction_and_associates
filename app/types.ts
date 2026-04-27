export type Service = {
  id: string;
  title: string;
  description: string;
  bullets: string[];
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type NavLink = {
  href: string;
  label: string;
};
