export interface User {
  id: number;
  employee_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  role: string;
  department: string;
  designation: string;
  base_salary: number;
  join_date: string;
  leave_balance: number;
  is_active: boolean;
  created_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

export interface Attendance {
  id: number;
  user_id: number;
  date: string;
  check_in_time: string;
  check_out_time: string;
  total_hours: string;
  regular_hours: string;
  overtime_hours: string;
  status: string;
  remarks: string;
}

export interface Leave {
  id: number;
  user_id: number;
  leave_type: string;
  start_date: string;
  end_date: string;
  total_days: number;
  reason: string;
  status: string;
}