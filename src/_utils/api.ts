import { User, UserProfile } from "@/_types/user";

export type FilterState = {
  organization: string;
  username: string;
  email: string;
  phone: string;
  date: string;
  status: string;
};

export async function fetchUsers(
  page: number,
  limit: number,
  filters?: FilterState,
): Promise<{
  users: User[];
  filteredCount: number;
  total: number;
  totalActiveUsers: number;
  totalPages: number;
}> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  if (filters) {
    if (filters.organization)
      params.append("organization", filters.organization);
    if (filters.username) params.append("username", filters.username);
    if (filters.email) params.append("email", filters.email);
    if (filters.phone) params.append("phone", filters.phone);
    if (filters.status) params.append("status", filters.status);
    if (filters.date) params.append("date", filters.date);
  }

  const response = await fetch(`/api/users?${params.toString()}`);
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const data = await response.json();
  return {
    users: data.users,
    total: data.pagination.total,
    totalActiveUsers: data.pagination.totalActiveUsers,
    filteredCount: data.pagination.filteredCount,
    totalPages: data.pagination.totalPages,
  };
}

export async function fetchUserById(id: string): Promise<UserProfile | null> {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) {
    return null;
  }
  return response.json();
}
