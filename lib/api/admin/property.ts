import axiosInstance from "../axios_instance";
import { API } from "../endpoints";

export const getAllProperties = async (params: {
  page?: number;
  limit?: number;
  search?: string;
}) => {
  try {
    const response = await axiosInstance.get(API.ADMIN.PROPERTIES.GET_ALL, {
      params,
    });
    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message ||
        error.message ||
        "Failed to fetch properties",
    );
  }
};

export const getPropertyById = async (id: string) => {
  try {
    const response = await axiosInstance.get(API.ADMIN.PROPERTIES.GET_BY_ID(id));
    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to fetch property",
    );
  }
};

export const updatePropertyStatus = async (id: string, status: string) => {
  try {
    const response = await axiosInstance.put(
      API.ADMIN.PROPERTIES.UPDATE_STATUS(id),
      { status },
    );
    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to update property status",
    );
  }
};

export const deleteProperty = async (id: string) => {
  try {
    const response = await axiosInstance.delete(API.ADMIN.PROPERTIES.DELETE(id));
    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to delete property",
    );
  }
};
