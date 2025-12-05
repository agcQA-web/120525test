import type { Meta, StoryObj } from "@storybook/react";
import { Test } from "./Test";

const meta = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    header1Text: {
      control: { type: "text" },
      description: "Text content for the main header (h1)",
    },
    header2Text: {
      control: { type: "text" },
      description: "Text content for the secondary header (h2)",
    },
    header3Text: {
      control: { type: "text" },
      description: "Text content for the tertiary header (h3)",
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    header1Text: "Header 1",
    header2Text: "Header 2",
    header3Text: "Header 3",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows the component with its default header text values. This demonstrates the standard hierarchy and styling of the three header levels.",
      },
    },
  },
};

export const CustomText: Story = {
  args: {
    header1Text: "Welcome to Our Platform",
    header2Text: "Getting Started Guide",
    header3Text: "Step-by-Step Instructions",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the component with realistic, meaningful header content that shows how it would appear in a real application context.",
      },
    },
  },
};

export const LongTextHandling: Story = {
  args: {
    header1Text:
      "This is a very long header that demonstrates how the component handles extensive text content that might wrap or overflow",
    header2Text:
      "Another lengthy secondary header to test text overflow and wrapping behavior in the h2 element",
    header3Text:
      "A long tertiary header that shows how the component manages extended text content in the smallest header size",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Tests the component's behavior with long text content. Note that the component has fixed height (h-[40px]) which may cause text overflow with very long content.",
      },
    },
  },
};
