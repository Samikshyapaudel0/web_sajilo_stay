"use client";

import { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Slide, toast } from "react-toastify";
import BookingStatusBadge from "@/app/dashboard/_components/BookingStatusBadge";
import { handleUpdateBookingStatus } from "@/lib/actions/admin/booking-action";
import { API_BASE_URL } from "@/lib/api/axios_instance";

export interface BookingData {
  _id: string;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  totalPrice: number;
  status: string;
  property?: {
    _id?: string;
    title?: string;
    location?: string;
    images?: string[] | null;
  } | null;
  userId?: {
    _id?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    username?: string;
  } | null;
  hostId?: {
    _id?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    username?: string;
  } | null;
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function AdminBookingTable({
  data,
  pagination,
}: {
  data: BookingData[];
  pagination: any;
}) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const params = useSearchParams();

  const page = pagination?.page ?? 1;
  const limit = pagination?.limit ?? 10;
  const totalPages = pagination?.totalPages ?? 1;
  const total = pagination?.total ?? 0;

  const setQuery = (next: Record<string, string | number>) => {
    const q = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([k, v]) => q.set(k, String(v)));
    router.push(`/admin/bookings?${q.toString()}`);
  };

  const handleStatusUpdate = (id: string, status: string) => {
    startTransition(async () => {
      try {
        const result = await handleUpdateBookingStatus(id, status);
        if (result.success) {
          toast.success(result.message || "Booking status updated", {
            position: "top-center",
            transition: Slide,
          });
          router.refresh();
        } else {
          toast.error(result.message || "Failed to update booking status", {
            position: "top-center",
            transition: Slide,
          });
        }
      } catch (error: any) {
        toast.error(error?.message || "Failed to update booking status", {
          position: "top-center",
          transition: Slide,
        });
      }
    });
  };

  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-12 text-center">
        <p className="text-muted text-lg">No bookings yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-[#C63A07]">
          <p className="text-sm text-gray-600">Total Bookings</p>
          <p className="text-2xl font-bold text-gray-900">{total}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
          <p className="text-sm text-gray-600">Pending</p>
          <p className="text-2xl font-bold text-gray-900">
            {data?.filter((b) => b.status === "pending").length || 0}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
          <p className="text-sm text-gray-600">Confirmed</p>
          <p className="text-2xl font-bold text-gray-900">
            {data?.filter((b) => b.status === "confirmed").length || 0}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-red-500">
          <p className="text-sm text-gray-600">Rejected</p>
          <p className="text-2xl font-bold text-gray-900">
            {data?.filter((b) => b.status === "rejected").length || 0}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
          <p className="text-sm text-gray-600">Cancelled</p>
          <p className="text-2xl font-bold text-gray-900">
            {data?.filter((b) => b.status === "cancelled").length || 0}
          </p>
        </div>
      </div>

      {data.map((booking: BookingData) => (
        <div key={booking._id} className="bg-white rounded-lg shadow p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {booking.property?.images && booking.property.images.length > 0 && (
              <div className="relative w-full md:w-48 h-32 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={`${API_BASE_URL}/uploads/${booking.property.images[0]}`}
                  alt={booking.property.title || "Property"}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-3">
                <div>
                  <h4 className="text-lg font-bold text-on-dark mb-1">
                    {booking.property?.title || "Property"}
                  </h4>
                  <p className="text-sm text-muted">
                    {booking.property?.location || ""}
                  </p>
                  <p className="text-sm text-muted mt-1">
                    Guest: {booking.userId?.firstName} {booking.userId?.lastName} ({booking.userId?.email})
                  </p>
                  <p className="text-sm text-muted mt-1">
                    Host: {booking.hostId?.firstName} {booking.hostId?.lastName} ({booking.hostId?.email})
                  </p>
                </div>
                <BookingStatusBadge status={booking.status} />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-muted">Check-in</p>
                  <p className="text-on-dark font-medium">
                    {formatDate(booking.checkInDate)}
                  </p>
                </div>
                <div>
                  <p className="text-muted">Check-out</p>
                  <p className="text-on-dark font-medium">
                    {formatDate(booking.checkOutDate)}
                  </p>
                </div>
                <div>
                  <p className="text-muted">Guests</p>
                  <p className="text-on-dark font-medium">{booking.guests}</p>
                </div>
                <div>
                  <p className="text-muted">Total</p>
                  <p className="text-on-dark font-bold text-[#C63A07]">
                    Rs {booking.totalPrice}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                <select
                  value={booking.status}
                  onChange={(e) => handleStatusUpdate(booking._id, e.target.value)}
                  disabled={isPending}
                  className="h-10 border border-hairline bg-surface-card px-3 text-sm text-on-dark outline-none focus:border-[#C63A07] rounded disabled:opacity-50"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="rejected">Rejected</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between text-sm text-muted">
        <span>
          Page {page} of {totalPages}
        </span>
        <div className="flex gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setQuery({ page: page - 1 })}
            className="h-9 border border-hairline px-3 text-xs uppercase tracking-[1px] text-body transition-colors hover:border-[#C63A07] hover:text-on-dark disabled:opacity-40 rounded"
          >
            Prev
          </button>
          <button
            disabled={page >= totalPages}
            onClick={() => setQuery({ page: page + 1 })}
            className="h-9 border border-hairline px-3 text-xs uppercase tracking-[1px] text-body transition-colors hover:border-[#C63A07] hover:text-on-dark disabled:opacity-40 rounded"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
