import { Card } from "@/components/ui/card";
import { Star, Filter, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  inStock: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: "AOVE Premium Manzanilla Cacereña 500ml",
    description: "Botella 500ml | Extracción en frío | Cosecha temprana",
    price: 24.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472463520/UrWALuoxxHgTs65DouEnwK/aceite_premium_bodegon-iLMTUesXFSQvD7A2tPGipG.webp",
    rating: 5,
    reviews: 24,
    category: "Manzanilla",
    inStock: true
  },
  {
    id: 2,
    name: "AOVE Premium Cornicabra 500ml",
    description: "Botella 500ml | Extracción en frío | Sabor intenso",
    price: 26.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472463520/UrWALuoxxHgTs65DouEnwK/aceite_en_plato-47kodN8rcVoEBzA3wBTG9U.webp",
    rating: 5,
    reviews: 18,
    category: "Cornicabra",
    inStock: true
  },
  {
    id: 3,
    name: "AOVE Premium Picual 500ml",
    description: "Botella 500ml | Extracción en frío | Robusto y equilibrado",
    price: 23.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472463520/UrWALuoxxHgTs65DouEnwK/aceite_premium_bodegon-iLMTUesXFSQvD7A2tPGipG.webp",
    rating: 5,
    reviews: 31,
    category: "Picual",
    inStock: true
  },
  {
    id: 4,
    name: "Pack Degustación Variedades 3x250ml",
    description: "3 botellas 250ml | Manzanilla, Cornicabra, Picual",
    price: 34.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472463520/UrWALuoxxHgTs65DouEnwK/aceite_en_plato-47kodN8rcVoEBzA3wBTG9U.webp",
    rating: 5,
    reviews: 42,
    category: "Packs",
    inStock: true
  },
  {
    id: 5,
    name: "Garrafa Premium 5L",
    description: "Formato familiar | Envase vidrio protegido | Ideal para cocina diaria",
    price: 89.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472463520/UrWALuoxxHgTs65DouEnwK/aceite_premium_bodegon-iLMTUesXFSQvD7A2tPGipG.webp",
    rating: 5,
    reviews: 15,
    category: "Garrafas",
    inStock: true
  },
  {
    id: 6,
    name: "Pack Regalo Lujo 2x500ml",
    description: "Estuche premium | 2 botellas 500ml | Presentación elegante",
    price: 54.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472463520/UrWALuoxxHgTs65DouEnwK/aceite_en_plato-47kodN8rcVoEBzA3wBTG9U.webp",
    rating: 5,
    reviews: 28,
    category: "Packs",
    inStock: true
  }
];

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = selectedCategory
    ? products.filter(p => p.category === selectedCategory)
    : products;

  const categories = ["Manzanilla", "Cornicabra", "Picual", "Packs", "Garrafas"];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold">🫒</span>
            </div>
            <h1 className="text-xl font-bold text-primary">Aceite Villuercas</h1>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm hover:text-primary transition">Inicio</Link>
            <a href="#" className="text-sm text-primary font-semibold">Tienda</a>
            <Link href="/origen" className="text-sm hover:text-primary transition">Nuestro Origen</Link>
            <Link href="/aceite" className="text-sm hover:text-primary transition">El Aceite</Link>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 py-12 border-b border-border">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nuestro Catálogo</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Descubre nuestra selección completa de aceites de oliva virgen extra premium.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="container py-20">
        <div className="grid md:grid-cols-4 gap-8">
          {/* SIDEBAR - FILTERS */}
          <div className="md:col-span-1">
            <div className="sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="w-5 h-5" />
                <h3 className="text-lg font-bold">Filtrar por Variedad</h3>
              </div>
              
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition ${
                    selectedCategory === null
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  Todos los Productos
                </button>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition ${
                      selectedCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* PRODUCTS GRID */}
          <div className="md:col-span-3">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <Card key={product.id} className="overflow-hidden border-border hover:shadow-xl transition-all duration-300 group">
                  <div className="h-64 bg-muted overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(product.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                      ))}
                      <span className="text-xs text-muted-foreground ml-2">({product.reviews})</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2 line-clamp-2">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {product.description}
                    </p>
                    <p className="text-2xl font-bold text-primary mb-4">{product.price.toFixed(2)} €</p>
                    <div className="text-sm">
                      {product.inStock ? (
                        <span className="text-green-600 font-semibold">En Stock</span>
                      ) : (
                        <span className="text-red-600 font-semibold">Agotado</span>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">No hay productos en esta categoría.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* INFO SECTION */}
      <section className="bg-primary/5 py-16 border-t border-border">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-xl font-bold mb-2">Calidad Premium</h3>
              <p className="text-muted-foreground">Todos nuestros productos son aceites de oliva virgen extra certificados.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Origen Garantizado</h3>
              <p className="text-muted-foreground">Producidos en el Geoparque UNESCO Villuercas-Ibores-Jara.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Tradición Artesanal</h3>
              <p className="text-muted-foreground">Elaborados con métodos tradicionales y extracción en frío.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground/5 border-t border-border py-12 mt-20">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Sobre Nosotros</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/origen" className="hover:text-primary transition">Nuestra Historia</Link></li>
                <li><a href="#" className="hover:text-primary transition">Sostenibilidad</a></li>
                <li><a href="#" className="hover:text-primary transition">Certificaciones</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Tienda</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">Productos</a></li>
                <li><a href="#" className="hover:text-primary transition">Packs Especiales</a></li>
                <li><a href="#" className="hover:text-primary transition">Suscripción</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Recursos</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">Blog de Recetas</a></li>
                <li><Link href="/aceite" className="hover:text-primary transition">Guía de Cata</Link></li>
                <li><Link href="/aceite" className="hover:text-primary transition">Maridaje</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Contacto</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="mailto:info@aceitevilluercas.es" className="hover:text-primary transition">info@aceitevilluercas.es</a></li>
                <li><a href="tel:+34927123456" className="hover:text-primary transition">+34 927 123 456</a></li>
                <li>Cáceres, Extremadura</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
            <p>&copy; 2026 Aceite Villuercas Ibores Jara. Todos los derechos reservados.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition">Política de Privacidad</a>
              <a href="#" className="hover:text-primary transition">Términos de Servicio</a>
              <a href="#" className="hover:text-primary transition">Política de Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
