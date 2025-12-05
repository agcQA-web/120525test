import type { Meta, StoryObj } from "@storybook/react";
import { PropertyCard } from "./PropertyCard";

const meta = {
  title: "Components/PropertyCard",
  component: PropertyCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    property: {
      description: "Property object containing all property details",
    },
    onFavoriteToggle: {
      description: "Callback when favorite button is toggled",
      action: "favoriteToggled",
    },
    onClick: {
      description: "Callback when card is clicked",
      action: "cardClicked",
    },
  },
} satisfies Meta<typeof PropertyCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LuxuryProperty: Story = {
  args: {
    property: {
      id: "luxury-1",
      title: "Luxury Beachfront Villa",
      location: "Malibu, California",
      images: [
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
        "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      ],
      rating: 4.95,
      reviewCount: 127,
      availableDates: "Jun 15 - 20",
      pricePerNight: 450,
      isFavorited: false,
    },
    onFavoriteToggle: (propertyId, isFavorited) =>
      console.log("Favorite toggled:", propertyId, isFavorited),
    onClick: (propertyId) => console.log("Property clicked:", propertyId),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Showcases a luxury property with multiple high-quality images, premium pricing, and excellent ratings",
      },
    },
  },
};

export const BudgetOption: Story = {
  args: {
    property: {
      id: "budget-1",
      title: "Charming Cottage by the Lake",
      location: "Lake Tahoe, Nevada",
      images: [
        "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&q=80",
        "https://images.unsplash.com/photo-1464146072230-91cabc968266?w=800&q=80",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      ],
      rating: 4.89,
      reviewCount: 94,
      availableDates: "Oct 1 - 8",
      pricePerNight: 195,
      isFavorited: false,
    },
    onFavoriteToggle: (propertyId, isFavorited) =>
      console.log("Favorite toggled:", propertyId, isFavorited),
    onClick: (propertyId) => console.log("Property clicked:", propertyId),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates an affordable property option with lower pricing but still good ratings",
      },
    },
  },
};

export const FavoritedProperty: Story = {
  args: {
    property: {
      id: "favorited-1",
      title: "Modern Loft in Downtown",
      location: "New York, New York",
      images: [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      ],
      rating: 4.87,
      reviewCount: 89,
      availableDates: "Jul 1 - 7",
      pricePerNight: 320,
      isFavorited: true,
    },
    onFavoriteToggle: (propertyId, isFavorited) =>
      console.log("Favorite toggled:", propertyId, isFavorited),
    onClick: (propertyId) => console.log("Property clicked:", propertyId),
  },
  parameters: {
    docs: {
      description: {
        story: "Shows the favorited state with the heart icon filled",
      },
    },
  },
};

export const LongTextContent: Story = {
  args: {
    property: {
      id: "long-text-1",
      title:
        "Extraordinarily Beautiful and Luxurious Oceanfront Estate with Panoramic Views",
      location:
        "San Francisco Bay Area, Northern California, United States of America",
      images: [
        "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      ],
      rating: 4.98,
      reviewCount: 1247,
      availableDates: "Available year-round with seasonal pricing",
      pricePerNight: 899,
      isFavorited: false,
    },
    onFavoriteToggle: (propertyId, isFavorited) =>
      console.log("Favorite toggled:", propertyId, isFavorited),
    onClick: (propertyId) => console.log("Property clicked:", propertyId),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Tests how the component handles very long text content and ensures proper truncation",
      },
    },
  },
};

export const SingleImageProperty: Story = {
  args: {
    property: {
      id: "single-image-1",
      title: "Cozy Studio Apartment",
      location: "Portland, Oregon",
      images: [
        "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80",
      ],
      rating: 4.65,
      reviewCount: 23,
      availableDates: "Dec 1 - 15",
      pricePerNight: 85,
      isFavorited: false,
    },
    onFavoriteToggle: (propertyId, isFavorited) =>
      console.log("Favorite toggled:", propertyId, isFavorited),
    onClick: (propertyId) => console.log("Property clicked:", propertyId),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Tests the image carousel component with only a single image, ensuring navigation controls behave appropriately",
      },
    },
  },
};
