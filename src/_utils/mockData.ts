import { faker } from "@faker-js/faker";
import { UserProfile, UserStatus } from "@/_types/user";

const palette = [
  "#39cdcc",
  "#213f7d",
  "#f2994a",
  "#27ae60",
  "#bb6bd9",
  "#f25f5c",
];

const organizations = ["Lendsqr", "Irorun", "Lendstar"];
const statuses: UserStatus[] = ["Active", "Inactive", "Blacklisted", "Pending"];

// Seeded faker for consistent data
faker.seed(12345);

export function generateUser(index: number): UserProfile {
  const id = `USR-${String(index + 1).padStart(3, "0")}`;
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const fullName = `${firstName} ${lastName}`;
  const username = faker.internet
    .username({ firstName, lastName })
    .toLowerCase();
  const organization = faker.helpers.arrayElement(organizations);
  const status = faker.helpers.arrayElement(statuses);
  const tier = faker.number.int({ min: 1, max: 3 });
  const balance = faker.number.int({ min: 50000, max: 10000000 });
  const accountNumber = faker.finance.accountNumber(10);
  const bank = faker.helpers.arrayElement([
    "Providus Bank",
    "GTBank",
    "Access Bank",
    "Zenith Bank",
    "First Bank",
    "UBA",
  ]);

  return {
    id,
    organization,
    username,
    fullName,
    email: faker.internet.email({ firstName, lastName }).toLowerCase(),
    phone: faker.phone.number({ style: "national" }),
    dateJoined: faker.date
      .between({
        from: "2018-01-01T00:00:00.000Z",
        to: "2024-12-31T23:59:59.000Z",
      })
      .toISOString(),
    status,
    balance: `₦${balance.toLocaleString()}.00`,
    accountNumber,
    bank,
    tier,
    avatarColor: palette[index % palette.length],
    gender: faker.person.sex(),
    bvn: faker.finance.accountNumber(11),
    address: faker.location.streetAddress({ useFullAddress: true }),
    children: faker.number.int({ min: 0, max: 5 }),
    maritalStatus: faker.helpers.arrayElement([
      "Single",
      "Married",
      "Divorced",
      "Widowed",
    ]),
    residenceType: faker.helpers.arrayElement([
      "Apartment",
      "Detached Duplex",
      "Semi-Detached Duplex",
      "Bungalow",
    ]),
    education: {
      level: faker.helpers.arrayElement([
        "B.Sc. Computer Science",
        "M.Sc. Engineering",
        "B.A. Economics",
        "HND Accounting",
        "Ph.D. Business",
        "B.Sc. Medicine",
      ]),
      employmentStatus: faker.helpers.arrayElement([
        "Employed",
        "Self-employed",
        "Unemployed",
        "Student",
      ]),
      sector: faker.helpers.arrayElement([
        "FinTech",
        "Healthcare",
        "Education",
        "Technology",
        "Agriculture",
        "Manufacturing",
      ]),
      duration: `${faker.number.int({ min: 1, max: 15 })} years`,
      incomeRange: faker.helpers.arrayElement([
        "₦100,000 - ₦200,000",
        "₦200,000 - ₦400,000",
        "₦400,000 - ₦600,000",
        "₦600,000 - ₦800,000",
        "₦800,000 - ₦1,000,000",
      ]),
      officeEmail: faker.internet.email({ firstName, lastName }).toLowerCase(),
      loanRepayment: `₦${faker.number.int({ min: 10000, max: 100000 }).toLocaleString()}`,
    },
    socials: {
      twitter: `@${username}`,
      facebook: `facebook.com/${username}`,
      instagram: `@${username}`,
    },
    guarantor: {
      name: faker.person.fullName(),
      phone: faker.phone.number({ style: "national" }),
      email: faker.internet.email().toLowerCase(),
      relationship: faker.helpers.arrayElement([
        "Brother",
        "Sister",
        "Friend",
        "Colleague",
        "Parent",
      ]),
    },
  };
}

export function generateUsers(count: number): UserProfile[] {
  return Array.from({ length: count }, (_, i) => generateUser(i));
}

// Generate 500 users once (with seeded faker for consistency)
export const MOCK_USERS = generateUsers(500);
