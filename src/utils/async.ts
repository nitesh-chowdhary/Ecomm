import { AxiosResponse } from 'axios';
import { ApiResult } from '@types';

export const safeAsyncApi = async <T>(
  promise: Promise<AxiosResponse<T>>,
): Promise<ApiResult<T>> => {
  try {
    const response = await promise;
    return { success: true, data: response.data };
  } catch (error: any) {
    return {
      success: false,
      error: {
        message: error?.response?.data?.message ?? error.message,
        status: error?.response?.status ?? 'failed',
      },
    };
  }
};
