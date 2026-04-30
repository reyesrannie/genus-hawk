import { serverAPI } from "../request/serverAPI";

export const keywordAPI = serverAPI.injectEndpoints({
  endpoints: (builder) => ({
    keyword: builder.query({
      transformResponse: (response) => response,
      query: (payload) => ({
        url: `/keyword`,
        method: "GET",
        params: payload,
      }),
      providesTags: ["KeyWord"],
    }),
    createKeyWord: builder.mutation({
      query: (payload) => ({
        url: `/keyword`,
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["KeyWord"],
    }),
    updateKeyWord: builder.mutation({
      query: (payload) => ({
        url: `/keyword/${payload?.id}`,
        method: "PUT",
        body: payload,
      }),
      invalidatesTags: ["KeyWord"],
    }),
    archiveKeyWord: builder.mutation({
      query: (payload) => ({
        url: `/keyword/${payload?.id}`,
        method: "DELETE",
        body: payload,
      }),
      invalidatesTags: ["KeyWord"],
    }),
    importKeyWord: builder.mutation({
      query: (payload) => ({
        url: `/import/keyword`,
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["KeyWord"],
    }),
  }),
});

export const {
  useKeywordQuery,
  useLazyKeywordQuery,
  useCreateKeyWordMutation,
  useUpdateKeyWordMutation,
  useArchiveKeyWordMutation,
  useImportKeyWordMutation,
} = keywordAPI;
