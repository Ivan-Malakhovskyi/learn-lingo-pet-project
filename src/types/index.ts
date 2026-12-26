export type TReview = {
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
};

export type Teacher = {
  id: string;
  avatar_url: string;
  name: string;
  surname: string;
  languages: string[];
  lesson_info: string;
  lessons_done: number;
  conditions: string[];
  levels: string[];
  experience: string;
  price_per_hour: number;
  reviews: TReview[];
};

export type TeacherProps = {
  teacher: Teacher;
  close: () => void;
};

export type TAuthType = {
  user: { displayName: null | string; email: null | string };
  isLoggedIn: boolean;
  isRefresh: boolean;
  isLoading: boolean;
  error: null;
};

export type TeacherType = {
  items: Teacher[];
  favorites: Teacher[];
  isLoading: boolean;
  isFavorite: boolean;
  isError: null | unknown;
  hasMore: boolean;
};

export type TeacherFilterType = {
  language: string;
  level: string;
  price: number;
};

export type TFilterType = {
  language: string | null;
  level: string | null;
  price?: number[] | string[] | null;
};

export type TFilterState = {
  filters: TFilterType;
};

export type TInitStateTypes = {
  auth: TAuthType;
  teachers: TeacherType;
};

export enum themeVariants {
  Yellow = "yellow",
  Sage = "sage",
  Blue = "blue",
  Rose = "rose",
  Peach = "peach",
  Gray = "gray",
}

export type TTheme = {
  currentTheme: themeVariants;
};

export type TSigninProps = {
  onLoginClose: () => void;
};

export type TSignupProps = {
  onRegisterClose: () => void | undefined;
};
