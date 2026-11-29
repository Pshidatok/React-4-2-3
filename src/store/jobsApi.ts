import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { getJobs } from "../api/jobs";
import type { Filters, JobsResponse } from "../types";

export const jobsApi = createApi({
  reducerPath: "jobsApi",
  baseQuery: fakeBaseQuery<{
    status: "CUSTOM_ERROR";
    error: string;
  }>(),
  endpoints: builder => ({
    getJobs: builder.query<JobsResponse, Filters>({
      queryFn: async (filters: Filters, { signal }) => {
        try {
          const data = await getJobs(filters, signal);
          return { data };
        } catch {
          return {
            error: {
              status: "CUSTOM_ERROR",
              error: "Не удалось загрузить вакансии",
            },
          };
        }
      },
    }),
  }),
});

export const { useGetJobsQuery } = jobsApi;