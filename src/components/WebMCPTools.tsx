"use client";

/**
 * WebMCP tool registration for AI agents.
 * Exposes site tools via the browser's toolManager or modelContext API.
 * @see https://webmachinelearning.github.io/webmcp/
 */

import { useEffect } from "react";

// Type declarations for WebMCP APIs (not yet in standard TypeScript)
declare global {
  interface Window {
    toolManager?: {
      registerTool: (tool: WebMCPTool, options?: { signal?: AbortSignal }) => Promise<void>;
    };
  }
  interface Document {
    modelContext?: {
      registerTool: (tool: FlatWebMCPTool, options?: { signal?: AbortSignal }) => Promise<void>;
    };
  }
}

interface WebMCPTool {
  name: string;
  execute: (input: Record<string, unknown>) => Promise<unknown>;
  naturalLanguageProperties: {
    title?: string;
    description: string;
    inputSchema: Record<string, unknown>;
    outputSchema?: Record<string, unknown>;
    annotations?: Record<string, unknown>;
  };
}

interface FlatWebMCPTool {
  name: string;
  title?: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown>;
}

/**
 * Register a tool with the WebMCP API.
 * Tries window.toolManager first (spec), falls back to document.modelContext (Chrome).
 */
async function registerTool(tool: WebMCPTool, signal?: AbortSignal): Promise<boolean> {
  try {
    if (typeof window !== "undefined" && window.toolManager) {
      await window.toolManager.registerTool(tool, { signal });
      return true;
    }

    if (typeof document !== "undefined" && document.modelContext) {
      const flatTool: FlatWebMCPTool = {
        name: tool.name,
        title: tool.naturalLanguageProperties.title,
        description: tool.naturalLanguageProperties.description,
        inputSchema: tool.naturalLanguageProperties.inputSchema,
        annotations: tool.naturalLanguageProperties.annotations,
        execute: tool.execute,
      };
      await document.modelContext.registerTool(flatTool, { signal });
      return true;
    }

    return false;
  } catch (error) {
    console.debug("WebMCP registration failed:", error);
    return false;
  }
}

/**
 * WebMCP tools component - registers site tools on mount.
 */
export default function WebMCPTools() {
  useEffect(() => {
    const controller = new AbortController();

    async function registerTools() {
      // Tool 1: Get week number for a date
      await registerTool(
        {
          name: "getWeekNumber",
          execute: async (input) => {
            const fecha = input.fecha as string;
            const response = await fetch(`/api/v1/semana?fecha=${encodeURIComponent(fecha)}`);
            return response.json();
          },
          naturalLanguageProperties: {
            title: "Obtener número de semana",
            description: "Obtiene el número de semana ISO 8601 para una fecha dada",
            inputSchema: {
              type: "object",
              properties: {
                fecha: {
                  type: "string",
                  format: "date",
                  description: "Fecha en formato YYYY-MM-DD",
                },
              },
              required: ["fecha"],
            },
            outputSchema: {
              type: "object",
              properties: {
                fecha: { type: "string", description: "La fecha de entrada" },
                semana: { type: "integer", description: "Número de semana ISO (1-53)" },
                anio: { type: "integer", description: "Año ISO de la semana" },
                sistema: { type: "string", description: "Sistema de numeración" },
              },
            },
          },
        },
        controller.signal
      );

      // Tool 2: Get holidays for a year
      await registerTool(
        {
          name: "getHolidays",
          execute: async (input) => {
            const year = input.year as number;
            const response = await fetch(`/api/v1/festivos?year=${year}`);
            return response.json();
          },
          naturalLanguageProperties: {
            title: "Obtener festivos de España",
            description: "Obtiene la lista de festivos nacionales de España para un año",
            inputSchema: {
              type: "object",
              properties: {
                year: {
                  type: "integer",
                  minimum: 2020,
                  maximum: 2035,
                  description: "Año (2020-2035)",
                },
              },
              required: ["year"],
            },
            outputSchema: {
              type: "object",
              properties: {
                year: { type: "integer", description: "Año solicitado" },
                festivos: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      date: { type: "string", description: "Fecha del festivo" },
                      name: { type: "string", description: "Nombre del festivo" },
                      scope: { type: "string", description: "Ámbito" },
                      type: { type: "string", description: "Tipo" },
                    },
                  },
                },
              },
            },
          },
        },
        controller.signal
      );

      // Tool 3: Search the site
      await registerTool(
        {
          name: "searchSite",
          execute: async (input) => {
            const query = input.query as string;
            const response = await fetch(`/.well-known/search?q=${encodeURIComponent(query)}`);
            const text = await response.text();
            return { markdown: text };
          },
          naturalLanguageProperties: {
            title: "Buscar en el sitio",
            description: "Busca contenido en NumeroSemanas (semanas, calendarios, festivos)",
            inputSchema: {
              type: "object",
              properties: {
                query: {
                  type: "string",
                  description: "Término de búsqueda",
                },
              },
              required: ["query"],
            },
            outputSchema: {
              type: "object",
              properties: {
                markdown: { type: "string", description: "Resultados en formato Markdown" },
              },
            },
          },
        },
        controller.signal
      );
    }

    registerTools();

    return () => {
      controller.abort();
    };
  }, []);

  return null;
}
