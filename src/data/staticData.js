import { ar } from "./langs/ar";
import { en } from "./langs/en";
import { services as serviceMetadata } from "./services";
import { projects as projectMetadata } from "./projects";

function createLanguageData(languageData) {
  return {
    ...languageData,
    services: {
      ...languageData.services,
      items: serviceMetadata.map((service) => ({
        ...service,
        ...languageData.services.items.find((item) => item.id === service.id),
      })),
    },
    projects: {
      ...languageData.projects,
      items: projectMetadata.map((project) => ({
        ...project,
        ...languageData.projects.items.find((item) => item.id === project.id),
      })),
    },
  };
}

export const staticData = {
  ar: createLanguageData(ar),
  en: createLanguageData(en),
};