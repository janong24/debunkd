import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "os1po6he",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});