import { NextRequest, NextResponse } from "next/server";
import { MOCK_USERS } from "@/_utils/mockData";
import { UserStatus } from "@/_types/user";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  // Pagination params
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");

  // Filter params
  const organization = searchParams.get("organization") || "";
  const username = searchParams.get("username") || "";
  const email = searchParams.get("email") || "";
  const phone = searchParams.get("phone") || "";
  const status = searchParams.get("status") as UserStatus | "";
  const date = searchParams.get("date") || "";

  // Apply filters
  const filtered = MOCK_USERS.filter((user) => {
    const matchesOrg = !organization || user.organization === organization;
    const matchesUsername =
      !username || user.username.toLowerCase().includes(username.toLowerCase());
    const matchesEmail =
      !email || user.email.toLowerCase().includes(email.toLowerCase());
    const matchesPhone = !phone || user.phone.includes(phone);
    const matchesStatus = !status || user.status === status;
    const matchesDate = !date || user.dateJoined.slice(0, 10) === date;

    return (
      matchesOrg &&
      matchesUsername &&
      matchesEmail &&
      matchesPhone &&
      matchesStatus &&
      matchesDate
    );
  });

  const filteredCount = filtered.length;
  const totalPages = Math.ceil(filteredCount / limit);
  const start = (page - 1) * limit;
  const end = start + limit;
  const users = filtered.slice(start, end);

  // Calculate stats
  const totalUsers = MOCK_USERS.length;
  const totalActiveUsers = MOCK_USERS.filter(
    (u) => u.status === "Active",
  ).length;

  return NextResponse.json({
    users,
    pagination: {
      page,
      limit,
      total: totalUsers,
      totalActiveUsers,
      filteredCount,
      totalPages,
    },
  });
}
