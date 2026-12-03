import { getAllBookings } from "@/lib/api/admin/booking";
import AdminBookingTable from "./_components/AdminBookingTable";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const query = await searchParams;
  const page = query.page ? parseInt(query.page as string, 10) : 1;
  const limit = query.limit ? parseInt(query.limit as string, 10) : 10;

  const result = await getAllBookings({ page, limit });

  if (!result.success) {
    throw new Error("Failed to load bookings");
  }

  return (
    <section className="mx-auto w-full max-w-[1100px]">
      <p className="mb-2 text-xs font-bold uppercase tracking-[1.5px] text-muted">
        Admin
      </p>
      <h2 className="mb-8 text-3xl font-bold text-on-dark">All Bookings</h2>
      <AdminBookingTable
        data={result.data}
        pagination={result.pagination}
      />
    </section>
  );
}
