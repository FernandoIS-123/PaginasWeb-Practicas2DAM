import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, Leaf, Heart, Droplet, ChevronRight } from "lucide-react";
import { Link } from "wouter";

/**
 * DESIGN PHILOSOPHY: Premium Gourmet Olive Oil Brand
 * 
 * This Home page embodies the essence of artisanal, high-end olive oil production:
 * - Warm earth tones (olive green, terracotta, cream) evoke Mediterranean heritage
 * - Serif typography (Playfair Display) for titles conveys elegance and tradition
 * - Generous whitespace and refined imagery create a luxury aesthetic
 * - Sensory language and storytelling connect emotionally with the customer
 * - Clear CTAs guide the user toward purchase without aggressive sales tactics
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Droplet className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-primary">Aceite Villuercas</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/tienda" className="text-sm hover:text-primary transition">Tienda</Link>
            <Link href="/origen" className="text-sm hover:text-primary transition">Nuestro Origen</Link>
            <Link href="/aceite" className="text-sm hover:text-primary transition">El Aceite</Link>
            <a href="#" className="text-sm hover:text-primary transition">Blog</a>
          </nav>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663472463520/UrWALuoxxHgTs65DouEnwK/hero_olivares_amanecer-VAfMPSHqeUjy6VdkMd8nEz.webp"
          alt="Olivares del Geoparque Villuercas"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        
        <div className="relative h-full flex items-center">
          <div className="container max-w-2xl">
            <div className="space-y-6 text-white">
              <div className="inline-block bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full border border-accent/50">
                <p className="text-sm font-medium text-accent">Denominación de Origen Protegida</p>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                El Oro Líquido de Extremadura
              </h1>
              
              <p className="text-xl md:text-2xl font-light text-white/90 max-w-xl">
                Tradición, pureza y sabor inconfundible. Descubre el aceite de oliva virgen extra premium nacido en el corazón del Geoparque UNESCO.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/origen">
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  Descubrir la Historia
                </Button>
              </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST & AUTHORITY SECTION */}
      <section className="bg-primary/5 py-8 border-b border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Certificado de Calidad</p>
                <p className="text-sm text-muted-foreground">Garantía de Origen y Calidad</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">100% Artesanal</p>
                <p className="text-sm text-muted-foreground">Producción Cuidada y Sostenible</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Salud Premium</p>
                <p className="text-sm text-muted-foreground">Rico en Polifenoles y Antioxidantes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY BENEFITS SECTION */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              ¿Por Qué Elegir Nuestro AOVE?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cada botella encapsula generaciones de tradición olivarera y el compromiso con la excelencia.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <Card className="p-8 border-border hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Leaf className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Origen Único</h3>
              <p className="text-muted-foreground leading-relaxed">
                Cultivado en el microclima excepcional del Geoparque UNESCO Villuercas-Ibores-Jara, donde la tierra, el clima y la tradición convergen para crear un aceite incomparable.
              </p>
            </Card>

            {/* Benefit 2 */}
            <Card className="p-8 border-border hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Salud y Bienestar</h3>
              <p className="text-muted-foreground leading-relaxed">
                Rico en polifenoles y antioxidantes naturales. Protege la salud cardiovascular y contribuye a una vida más larga y saludable. Cada gota es medicina líquida.
              </p>
            </Card>

            {/* Benefit 3 */}
            <Card className="p-8 border-border hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Droplet className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Sabor Inconfundible</h3>
              <p className="text-muted-foreground leading-relaxed">
                El equilibrio perfecto de nuestras variedades Manzanilla Cacereña, Cornicabra y Picual. Notas de hierba recién cortada, frutado intenso y un final ligeramente picante.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section className="py-20 bg-secondary/5">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Nuestros Productos Destacados
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Selecciona entre nuestras variedades premium y formatos exclusivos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <Card className="overflow-hidden border-border hover:shadow-xl transition-all duration-300 group">
              <div className="h-64 bg-muted overflow-hidden relative">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663472463520/UrWALuoxxHgTs65DouEnwK/aceite_premium_bodegon-iLMTUesXFSQvD7A2tPGipG.webp"
                  alt="AOVE Premium Manzanilla Cacereña"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}  
                </div>
                <h3 className="text-xl font-bold mb-2">AOVE Premium Manzanilla Cacereña</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Botella 500ml | Extracción en frío | Cosecha temprana
                </p>
                <p className="text-2xl font-bold text-primary mb-4">24,90 €</p>
                <Link href="/tienda">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Ver en Tienda
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Product 2 */}
            <Card className="overflow-hidden border-border hover:shadow-xl transition-all duration-300 group">
              <div className="h-64 bg-muted overflow-hidden relative">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663472463520/UrWALuoxxHgTs65DouEnwK/aceite_en_plato-47kodN8rcVoEBzA3wBTG9U.webp"
                  alt="Pack Degustación Variedades"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-2">Pack Degustación Variedades</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  3 botellas 250ml | Manzanilla, Cornicabra, Picual
                </p>
                <p className="text-2xl font-bold text-primary mb-4">34,90 €</p>
                <Link href="/tienda">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Ver en Tienda
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Product 3 */}
            <Card className="overflow-hidden border-border hover:shadow-xl transition-all duration-300 group">
              <div className="h-64 bg-muted overflow-hidden relative">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <Droplet className="w-24 h-24 text-primary/40" />
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-2">Garrafa Premium 5L</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Formato familiar | Envase vidrio protegido | Ideal para cocina diaria
                </p>
                <p className="text-2xl font-bold text-primary mb-4">89,90 €</p>
                <Link href="/tienda">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Ver en Tienda
                  </Button>
                </Link>
              </div>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/tienda">
              <Button 
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5"
              >
                Ver Todos los Productos
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* STORYTELLING SECTION */}
      <section className="py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Más que un Aceite, es un Legado
              </h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                Cada gota de nuestro AOVE encierra el esfuerzo de generaciones de familias olivareras. En los 19 municipios del Geoparque UNESCO Villuercas-Ibores-Jara, la tradición y la innovación se encuentran para crear un producto único.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Desde la selección cuidadosa de las aceitunas hasta la extracción en frío, cada paso es un acto de amor por la excelencia. Porque no vendemos aceite, vendemos la experiencia de probar el verdadero sabor de la tierra extremeña.
              </p>
              <Link href="/origen">
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/5"
                >
                  Conoce Nuestra Historia
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663472463520/UrWALuoxxHgTs65DouEnwK/hero_olivares_amanecer-VAfMPSHqeUjy6VdkMd8nEz.webp"
                alt="Olivares del Geoparque"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-20 bg-primary/5">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Lo que Dicen Nuestros Clientes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Historias reales de personas que han descubierto el verdadero sabor del aceite premium.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "María González",
                role: "Chef Profesional",
                text: "El mejor aceite que he probado. La calidad es incomparable y el sabor eleva cualquier plato a la categoría de alta cocina.",
                rating: 5
              },
              {
                name: "Juan Rodríguez",
                role: "Sommelier",
                text: "Un AOVE que merece estar en la mejor mesa. Notas complejas, equilibrio perfecto. Envío rápido y presentación impecable.",
                rating: 5
              },
              {
                name: "Isabel Martínez",
                role: "Amante de la Gastronomía",
                text: "Compré como regalo y fue un éxito. La botella es hermosa, el aceite delicioso. Ahora soy cliente habitual.",
                rating: 5
              }
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-8 border-border">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-t border-b border-border">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Listo para Descubrir el Oro Líquido?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Envío gratuito a partir de 60€. Garantía de satisfacción 100%. Entrega en 24-48 horas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tienda">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
              >
                Ver Catálogo
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground/5 border-t border-border py-12">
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
                <li><Link href="/tienda" className="hover:text-primary transition">Productos</Link></li>
                <li><a href="#" className="hover:text-primary transition">Packs Especiales</a></li>
                <li><a href="#" className="hover:text-primary transition">Suscripción</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Recursos</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">Blog de Recetas</a></li>
                <li><a href="#" className="hover:text-primary transition">Guía de Cata</a></li>
                <li><a href="#" className="hover:text-primary transition">Maridaje</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Contacto</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="mailto:info@dopvilluercas.es" className="hover:text-primary transition">info@dopvilluercas.es</a></li>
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
