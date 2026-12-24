export type Profile = {
  id: number;
  name: string;
  title: string;
  tagline: string | null;
  summary: string | null;
  email: string | null;
  phone: string | null;
  linkedin: string | null;
  photo_url: string | null;
  cv_pdf_url: string | null;
};

export type Experience = {
  id: number;
  company: string;
  role: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  bullets: string[];
  sort_order: number;
};

export type Achievement = {
  id: number;
  title: string;
  description: string | null;
  metric: string | null;
  icon: string | null;
  sort_order: number;
};

export type Competency = {
  id: number;
  title: string;
  description: string | null;
  icon: string | null;
  sort_order: number;
};

export type Education = {
  id: number;
  institution: string;
  degree: string;
  field: string | null;
  start_year: string | null;
  end_year: string | null;
  cgpa: string | null;
  note: string | null;
  sort_order: number;
};

export type Training = {
  id: number;
  title: string;
  provider: string | null;
  note: string | null;
  sort_order: number;
};

export type Membership = {
  id: number;
  body: string;
  sort_order: number;
};

export type Client = {
  id: number;
  name: string;
  service_type: string;
  sort_order: number;
};
