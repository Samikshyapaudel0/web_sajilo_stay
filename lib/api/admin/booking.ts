import axiosInstance from "../axios_instance";
import { API } from "../endpoints";

export const getAllBookings = async (params: {
  page?: number;
  limit?: number;
}) => {
  try {
    const response = await axiosInstance.get(API.ADMIN.BOOKINGS.GET_ALL, {
      params,
    });
    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message ||
        error.message ||
        "Failed to fetch bookings",
    );
  }
};

export const updateBookingStatus = async (id: string, status: string) => {
  try {
    const response = await axiosInstance.put(
      API.ADMIN.BOOKINGS.UPDATE_STATUS(id),
      { status },
    );
    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to update booking status",
    );
  }
};
