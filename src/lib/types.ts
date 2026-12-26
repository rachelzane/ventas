export type ListingStatus = "pending" | "published" | "rejected" | "rented";
export type PropertyType = "Apartamento" | "Casa" | "Habitación" | "Apartaestudio" | "Local" | "Finca";
export type Listing = {
  id: string; title: string; description: string; propertyType: PropertyType; price: number;
  municipality: string; neighborhood: string; bedrooms: number; bathrooms: number;
  area: number; parking: number; images: string[]; whatsapp: string; publisherName: string;
  publisherType: "particular" | "inmobiliaria"; sellerId: string; status: ListingStatus;
  createdAt?: unknown; featured?: boolean; address?: string;
};
