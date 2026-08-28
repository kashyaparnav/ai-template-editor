import type { TemplateModel } from "@/types/template";

export const initialTemplate: TemplateModel = {
  templateId: "starter-business-template",
  name: "Modern Business",
  version: 1,

  elements: [
    {
      id: "hero-section",
      type: "section",

      props: {},

      base: {
        x: 0,
        y: 0,
        width: 100,
        height: 55,
        backgroundColor: "#f7f7f7",
        zIndex: 1,
      },

      overrides: {},

      revision: 1,
    },

    {
      id: "hero-title",
      type: "heading",

      props: {
        text: "Build your business online",
      },

      base: {
        x: 8,
        y: 14,
        width: 55,
        height: 12,

        fontSize: 48,
        fontWeight: 700,
        color: "#111111",

        zIndex: 2,
      },

      overrides: {
        tablet: {
          fontSize: 40,
          width: 70,
        },

        mobile: {
          fontSize: 32,
          width: 84,
        },
      },

      revision: 1,
    },

    {
      id: "hero-description",
      type: "text",

      props: {
        text: "Create a beautiful website without writing complex code.",
      },

      base: {
        x: 8,
        y: 28,
        width: 48,
        height: 8,

        fontSize: 18,
        fontWeight: 400,
        color: "#555555",

        zIndex: 2,
      },

      overrides: {
        tablet: {
          width: 65,
          fontSize: 17,
        },

        mobile: {
          width: 84,
          fontSize: 16,
        },
      },

      revision: 1,
    },

    {
      id: "hero-button",
      type: "button",

      props: {
        text: "Get Started",
        href: "#contact",
      },

      base: {
        x: 8,
        y: 39,
        width: 18,
        height: 7,

        fontSize: 15,
        fontWeight: 600,
        color: "#ffffff",
        backgroundColor: "#111111",

        padding: 12,
        borderRadius: 8,

        zIndex: 2,
      },

      overrides: {
        tablet: {
          width: 24,
        },

        mobile: {
          width: 42,
        },
      },

      revision: 1,
    },

    {
      id: "features-section",
      type: "section",

      props: {},

      base: {
        x: 0,
        y: 55,
        width: 100,
        height: 45,

        backgroundColor: "#ffffff",

        zIndex: 1,
      },

      overrides: {},

      revision: 1,
    },

    {
      id: "features-title",
      type: "heading",

      props: {
        text: "Everything you need to grow",
      },

      base: {
        x: 8,
        y: 63,
        width: 60,
        height: 8,

        fontSize: 32,
        fontWeight: 700,
        color: "#111111",

        zIndex: 2,
      },

      overrides: {
        tablet: {
          fontSize: 28,
          width: 75,
        },

        mobile: {
          fontSize: 25,
          width: 84,
        },
      },

      revision: 1,
    },

    {
      id: "feature-text",
      type: "text",

      props: {
        text: "Simple tools, responsive layouts and safe editing for your website.",
      },

      base: {
        x: 8,
        y: 74,
        width: 55,
        height: 10,

        fontSize: 17,
        color: "#666666",

        zIndex: 2,
      },

      overrides: {
        mobile: {
          width: 84,
          fontSize: 16,
        },
      },

      revision: 1,
    },
  ],
};
