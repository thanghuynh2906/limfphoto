import { type SchemaTypeDefinition } from "sanity";
import { siteSettings } from "./siteSettings";
import { profile } from "./profile";
import { service } from "./service";
import { project } from "./project";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [siteSettings, profile, service, project],
};