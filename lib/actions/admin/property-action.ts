"use server";
import {
  deleteProperty,
  updatePropertyStatus,
} from "@/lib/api/admin/property";
import { revalidatePath } from "next/cache";

export const handleDeleteProperty = async (id: string) => {
  try {
    const result = await deleteProperty(id);
    if (result.success) {
      await revalidatePath("/admin/properties");
      return {
        success: true,
        message: "Property deleted successfully",
      };
    } else {
      return {
        success: false,
        message: result.message || "Failed to delete property",
      };
    }
  } catch (error: Error | any) {
    return {
      success: false,
      message: error?.message || "Failed to delete property",
    };
  }
};

export const handleUpdatePropertyStatus = async (
  id: string,
  status: string,
) => {
  try {
    const result = await updatePropertyStatus(id, status);
    if (result.success) {
      await revalidatePath("/admin/properties");
      return {
        success: true,
        message: "Property status updated successfully",
      };
    } else {
      return {
        success: false,
        message: result.message || "Failed to update property status",
      };
    }
  } catch (error: Error | any) {
    return {
      success: false,
      message: error?.message || "Failed to update property status",
    };
  }
};
