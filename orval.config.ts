import { defineConfig } from "orval";

export default defineConfig({
  api: {
    input: {
      target: "./openapi/openapi.yaml",
    },
    output: {
      target: "./src/generated/orval/pets-api.ts",
      schemas: "./src/generated/orval/model",
      client: "react-query",
      httpClient: "fetch",
      mode: "tags-split",
      override: {
        mutator: {
          path: "./src/shared/api/http-client.ts",
          name: "httpClient",
        },
        query: {
          useQuery: true,
          useInfinite: true,
        },
        fetch: {
          includeHttpResponseReturnType: false,
        },
      },
    },
  },
  apiZod: {
    input: {
      target: "./openapi/openapi.yaml",
    },
    output: {
      target: "./src/generated/orval/pets-api.zod.ts",
      client: "zod",
      mode: "tags-split",
      fileExtension: ".zod.ts",
    },
  },
});
