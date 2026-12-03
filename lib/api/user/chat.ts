import axiosInstance from "../axios_instance";
import { API } from "../endpoints";

export const sendMessage = async (message: string) => {
  try {
    const response = await axiosInstance.post(API.USER.CHAT.SEND, {
      message,
    });
    return response.data;
  } catch (error: Error | any) {
    console.log("Chat error:", error);
    return {
      success: false,
      message: error?.response?.data?.message || "Failed to send message",
      data: null,
    };
  }
};
