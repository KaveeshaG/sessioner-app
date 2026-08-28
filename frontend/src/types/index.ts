export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'ADMIN';
  created_at: string;
}

export interface Session {
  id: string;
  title: string;
  description: string;
  speaker_name: string;
  room: string;
  start_time: string;
  end_time: string;
  capacity: number;
  created_at: string;
  _count?: {
    registrations: number;
  };
}

export interface Registration {
  id: string;
  user_id: string;
  session_id: string;
  status: 'CONFIRMED' | 'CANCELLED';
  registered_at: string;
  session?: Session;
  user?: Pick<User, 'id' | 'name' | 'email'>;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
