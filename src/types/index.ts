// app/types/index.ts

// ==================== PORTFOLIO TYPES ====================

export type TechStack = {
  name: string;
  level: number; // 1-5
  category: 'frontend' | 'backend' | 'database' | 'ai' | 'mobile' | 'devops';
};

export type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  impact: string;
  aiFeature: string;
  demoLink?: string;
  githubLink?: string;
  image?: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  features: string[];
  price: string;
  icon: string;
  color: string;
};

export type Experience = {
  id: string;
  year: string;
  title: string;
  company: string;
  description: string;
  achievements: string[];
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  content: string;
  project: string;
  avatar: string;
  color: string;
};

export type Stat = {
  id: string;
  value: string;
  label: string;
  icon: string;
};

// ==================== AUTHENTICATION TYPES ====================

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  loading: boolean;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
  name?: string;
}

export interface OTPVerification {
  email: string;
  otp: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  otp: string;
}

// ==================== API TYPES ====================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface ApiError {
  message: string;
  error?: string;
  statusCode?: number;
}

export interface ApiOptions extends RequestInit {
  headers?: Record<string, string>;
}

// ==================== FORM TYPES ====================

export interface FormFieldError {
  message: string;
  type: string;
}

export interface FormState<T> {
  data: T;
  errors: Partial<Record<keyof T, FormFieldError>>;
  isSubmitting: boolean;
  isValid: boolean;
}

// ==================== COMPONENT PROP TYPES ====================

export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export interface InputProps extends BaseComponentProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
}

export interface CardProps extends BaseComponentProps {
  title?: string;
  description?: string;
  footer?: React.ReactNode;
}

// ==================== NAVIGATION & ROUTING TYPES ====================

export type Route = '/' | '/login' | '/signup' | '/dashboard' | '/dashboard/profile' | '/forgot-password' | '/reset-password' | '/verify-otp';

export interface NavigationItem {
  name: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  current?: boolean;
}

// ==================== NEWSLETTER & CONTACT TYPES ====================

export interface NewsletterSubscription {
  email: string;
  status: 'idle' | 'loading' | 'success' | 'error';
}

export interface ContactInfo {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
  href: string;
}

export interface SocialLink {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  color: string;
}

// ==================== UI/UX TYPES ====================

export type AnimationVariant = 'fadeIn' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'scale' | 'bounce';

export interface AnimationProps {
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  whileHover?: boolean;
  whileTap?: boolean;
}

export type Theme = 'light' | 'dark' | 'system';

export type ColorVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

// ==================== UTILITY TYPES ====================

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredBy<T, K extends keyof T> = T & Required<Pick<T, K>>;
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type ID = string | number;

export type Timestamp = string | number | Date;

// ==================== REDUX TYPES ====================

export interface RootState {
  auth: AuthState;
}

export interface AppDispatch {
  [key: string]: any;
}