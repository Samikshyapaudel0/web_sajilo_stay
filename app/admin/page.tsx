import Link from "next/link";
import { getAllUsers } from "@/lib/api/admin/user";
import { getAllProperties } from "@/lib/api/admin/property";
import { getAllBookings } from "@/lib/api/admin/booking";
import { getTokenCookie } from "@/lib/cookies";
import { redirect } from "next/navigation";

const CARDS = [
  {
    href: "/admin/users",
    label: "Users",
    desc: "Manage accounts, roles and access.",
    icon: "👥",
  },
  {
    href: "/admin/properties",
    label: "Properties",
    desc: "Manage property listings and approvals.",
    icon: "🏠",
  },
  {
    href: "/admin/bookings",
    label: "Bookings",
    desc: "View and manage booking requests.",
    icon: "📅",
  },
];

export default async function Page() {
  // Check if user is authenticated
  const token = await getTokenCookie();
  if (!token) {
    redirect("/login");
  }

  // Fetch real data
  let totalUsers = 0;
  let totalProperties = 0;
  let totalBookings = 0;

  try {
    const usersResult = await getAllUsers({ page: 1, limit: 1 });
    if (usersResult.success && usersResult.meta?.total) {
      totalUsers = usersResult.meta.total;
    }
  } catch (error) {
    console.error("Failed to fetch users count:", error);
  }

  try {
    const propertiesResult = await getAllProperties({ page: 1, limit: 1 });
    if (propertiesResult.success && propertiesResult.meta?.total) {
      totalProperties = propertiesResult.meta.total;
    }
  } catch (error) {
    console.error("Failed to fetch properties count:", error);
  }

  try {
    const bookingsResult = await getAllBookings({ page: 1, limit: 1 });
    if (bookingsResult.success && bookingsResult.meta?.total) {
      totalBookings = bookingsResult.meta.total;
    }
  } catch (error) {
    console.error("Failed to fetch bookings count:", error);
  }

  return (
    <section className="mx-auto w-full max-w-[1100px]">
      <p className="mb-2 text-xs font-bold uppercase tracking-[1.5px] text-muted">
        Admin
      </p>
      <h2 className="mb-8 text-3xl font-bold text-on-dark">Overview</h2>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-[#C63A07]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Total Users</h3>
            <span className="text-2xl">👥</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalUsers.toLocaleString()}</p>
          <p className="text-sm text-green-600 mt-2">Registered users</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Total Properties</h3>
            <span className="text-2xl">🏠</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalProperties.toLocaleString()}</p>
          <p className="text-sm text-green-600 mt-2">Property listings</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Total Bookings</h3>
            <span className="text-2xl">📅</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalBookings.toLocaleString()}</p>
          <p className="text-sm text-green-600 mt-2">Booking requests</p>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {CARDS.map(({ href, label, desc, icon }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-lg border border-hairline bg-surface-card p-6 transition-colors hover:border-[#C63A07] hover:shadow-md"
          >
            <div className="flex items-start gap-3 mb-3">
              <span className="text-3xl">{icon}</span>
              <div>
                <h3 className="mb-1 text-lg font-bold text-on-dark">{label}</h3>
                <p className="text-sm text-muted">{desc}</p>
              </div>
            </div>
            <span className="mt-4 inline-block text-xs font-medium tracking-[0.5px] text-body-strong opacity-0 transition-opacity group-hover:opacity-100">
              Manage →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

// import Link from "next/link";

// const CARDS = [
//   {
//     href: "/admin/users",
//     label: "Users",
//     desc: "Manage accounts, roles and access.",
//   },
//   {
//     href: "/admin/blogs",
//     label: "Blogs",
//     desc: "Create, edit and publish posts.",
//   },
// ];

// export default function Page() {
//   return (
//     <section className="mx-auto w-full max-w-[1100px]">
//       <p className="mb-2 text-xs font-bold uppercase tracking-[1.5px] text-muted">
//         Admin
//       </p>
//       <h2 className="mb-8 text-3xl font-bold text-on-dark">Overview</h2>

//       <div className="grid gap-4 sm:grid-cols-2">
//         {CARDS.map(({ href, label, desc }) => (
//           <Link
//             key={href}
//             href={href}
//             className="group rounded-lg border border-hairline bg-surface-card p-6 transition-colors hover:border-muted"
//           >
//             <h3 className="mb-1 text-lg font-bold text-on-dark">{label}</h3>
//             <p className="text-sm text-muted">{desc}</p>
//             <span className="mt-4 inline-block text-xs font-medium tracking-[0.5px] text-body-strong opacity-0 transition-opacity group-hover:opacity-100">
//               Manage →
//             </span>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// }
