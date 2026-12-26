import Link from "next/link";
import { BedDouble, Bath, MapPin, Ruler } from "lucide-react";
import type { Listing } from "@/lib/types";
import { money } from "@/lib/format";
export default function ListingCard({ item }: { item: Listing }) {
 const image = item.images?.[0] || "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80";
 return <article className="listing"><Link href={`/inmueble/${item.id}`}><div className="listing-image"><img src={image} alt={item.title}/>{item.featured && <span className="featured-tag">DESTACADO</span>}</div><div className="listing-body"><span className="property-type">{item.propertyType}</span><h3>{item.title}</h3><div className="price">{money(item.price)} <small>/ mes</small></div><div className="meta"><MapPin size={14}/>{item.neighborhood ? `${item.neighborhood}, ` : ""}{item.municipality}</div><div className="features">{item.bedrooms > 0 && <span><BedDouble size={14}/>{item.bedrooms}</span>}{item.bathrooms > 0 && <span><Bath size={14}/>{item.bathrooms}</span>}{item.area > 0 && <span><Ruler size={14}/>{item.area} m²</span>}</div></div></Link></article>;
}
