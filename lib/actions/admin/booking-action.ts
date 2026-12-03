"use server";
import { updateBookingStatus } from "@/lib/api/admin/booking";
import { revalidatePath } from "next/cache";

export const handleUpdateBookingStatus = async (id: string, status: string) => {
  try {
    const result = await updateBookingStatus(id, status);
    if (result.success) {
      await revalidatePath("/admin/bookings");
      return {
        success: true,
        message: "Booking status updated successfully",
      };
    } else {
      return {
        success: false,
        message: result.message || "Failed to update booking status",
      };
    }
  } catch (error: Error | any) {
    return {
      success: false,
      message: error?.message || "Failed to update booking status",
    };
  }
};
