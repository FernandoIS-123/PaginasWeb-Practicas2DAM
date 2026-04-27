import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, MapPin, Users, Leaf } from "lucide-react";
import { Link } from "wouter";

export default function Origin() {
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
            <Link href="/tienda" className="text-sm hover:text-primary transition">Tienda</Link>
            <a href="#" className="text-sm text-primary font-semibold">Nuestro Origen</a>
            <Link href="/aceite" className="text-sm hover:text-primary transition">El Aceite</Link>
          </nav>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative h-[500px] overflow-hidden">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663472463520/UrWALuoxxHgTs65DouEnwK/hero_olivares_amanecer-VAfMPSHqeUjy6VdkMd8nEz.webp"
          alt="Geoparque Villuercas"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        
        <div className="relative h-full flex items-center">
          <div className="container max-w-2xl">
            <div className="space-y-4 text-white">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Nuestro Origen
              </h1>
              <p className="text-xl md:text-2xl font-light text-white/90 max-w-xl">
                El Geoparque UNESCO Villuercas-Ibores-Jara: donde la tierra, la tradición y la pasión convergen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="container py-20">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* SECTION 1: GEOPARQUE */}
          <section>
            <h2 className="text-4xl font-bold mb-6">El Geoparque UNESCO Villuercas-Ibores-Jara</h2>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              En el corazón de Extremadura se encuentra uno de los paisajes más singulares de España: el Geoparque UNESCO Villuercas-Ibores-Jara. Con una extensión de 4,500 km², este territorio abarca 19 municipios y 8 pedanías que comparten una historia geológica fascinante y una tradición olivarera milenaria.
            </p>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Este microclima excepcional, caracterizado por sus montañas escarpadas, sus valles profundos y sus suelos ricos en minerales, crea las condiciones perfectas para el cultivo de aceitunas de la más alta calidad. Aquí, la naturaleza y la mano del hombre trabajan en armonía para producir un aceite de oliva virgen extra incomparable.
            </p>
          </section>

          {/* SECTION 2: CERTIFICATION */}
          <section className="bg-primary/5 p-8 rounded-lg border border-border">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Certificación de Calidad Premium</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Aceite Villuercas-Ibores-Jara es un reconocimiento oficial de la Unión Europea que garantiza la autenticidad, la calidad y el origen de nuestro aceite. Solo los productores que cumplen con los más rigurosos estándares de producción pueden llevar este sello de garantía.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: VARIETIES */}
          <section>
            <h2 className="text-4xl font-bold mb-8">Nuestras Variedades</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-8 border-border">
                <h3 className="text-2xl font-bold mb-4">Manzanilla Cacereña</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Originaria de Extremadura, esta variedad destaca por su doble aptitud (mesa y aceite). Produce un aceite suave, equilibrado y muy agradable al paladar. Notas de hierba recién cortada y un final delicado.
                </p>
                <p className="text-sm font-semibold text-primary">Ideal para: Ensaladas, pescados blancos, pan tostado</p>
              </Card>

              <Card className="p-8 border-border">
                <h3 className="text-2xl font-bold mb-4">Cornicabra</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Una variedad con carácter e intensidad. Produce un aceite con cuerpo, con notas verdes y un frutado intenso. Sabor robusto con un final ligeramente picante que despierta los sentidos.
                </p>
                <p className="text-sm font-semibold text-primary">Ideal para: Carnes, verduras amargas, guisos</p>
              </Card>

              <Card className="p-8 border-border">
                <h3 className="text-2xl font-bold mb-4">Picual</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  La variedad más completa y versátil. Produce un aceite con mucho cuerpo, resistente a la oxidación y con un excelente sabor. Equilibrio perfecto entre amargo, picante y dulce.
                </p>
                <p className="text-sm font-semibold text-primary">Ideal para: Alta cocina, conservación, cocina diaria</p>
              </Card>
            </div>
          </section>

          {/* SECTION 4: PRODUCTION PROCESS */}
          <section>
            <h2 className="text-4xl font-bold mb-8">Nuestro Proceso de Producción</h2>
            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Selección Cuidadosa",
                  description: "Recolectamos las aceitunas en el momento óptimo de maduración, garantizando la máxima calidad y sabor."
                },
                {
                  step: "2",
                  title: "Transporte Rápido",
                  description: "Las aceitunas se transportan inmediatamente a la almazara para preservar todas sus propiedades."
                },
                {
                  step: "3",
                  title: "Extracción en Frío",
                  description: "Utilizamos tecnología de extracción en frío que mantiene intactos todos los polifenoles y antioxidantes."
                },
                {
                  step: "4",
                  title: "Control de Calidad",
                  description: "Cada lote es analizado y certificado para garantizar que cumple con los estándares de calidad más exigentes."
                },
                {
                  step: "5",
                  title: "Envasado Premium",
                  description: "Envasamos en botellas de vidrio oscuro que protegen el aceite de la luz y la oxidación."
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 5: PRODUCERS */}
          <section className="bg-secondary/5 p-8 rounded-lg border border-border">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Nuestros Productores</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Aceite Villuercas-Ibores-Jara está formada por cooperativas y almazaras familiares que han transmitido sus conocimientos de generación en generación. Cada productor es un guardián de la tradición olivarera extremeña.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Nuestras marcas adheridas incluyen productores de excelencia que comparten nuestro compromiso con la calidad, la sostenibilidad y la autenticidad.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 6: SUSTAINABILITY */}
          <section>
            <h2 className="text-4xl font-bold mb-8">Compromiso con la Sostenibilidad</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              En Aceite Villuercas-Ibores-Jara, entendemos que la producción de aceite de calidad va de la mano con el respeto al medio ambiente. Nuestros productores practican métodos sostenibles que preservan la biodiversidad del Geoparque UNESCO.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-6 border-border">
                <h3 className="font-bold mb-3">Agricultura Responsable</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Utilizamos prácticas agrícolas que minimizan el impacto ambiental y mantienen la salud del suelo para futuras generaciones.
                </p>
              </Card>
              <Card className="p-6 border-border">
                <h3 className="font-bold mb-3">Energía Renovable</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Muchas de nuestras almazaras utilizan energía renovable para reducir su huella de carbono.
                </p>
              </Card>
              <Card className="p-6 border-border">
                <h3 className="font-bold mb-3">Biodiversidad</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Protegemos los ecosistemas locales y promovemos la convivencia entre la producción agrícola y la naturaleza.
                </p>
              </Card>
              <Card className="p-6 border-border">
                <h3 className="font-bold mb-3">Economía Local</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Apoyamos a las comunidades locales y garantizamos empleos dignos en el territorio.
                </p>
              </Card>
            </div>
          </section>

          {/* CTA SECTION */}
          <section className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-12 rounded-lg border border-border text-center">
            <h2 className="text-3xl font-bold mb-4">Descubre el Sabor de Nuestra Tierra</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Cada botella de nuestro AOVE es una invitación a descubrir la riqueza del Geoparque UNESCO y el legado de generaciones de productores.
            </p>
            <Link href="/tienda">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8">
                Comprar Ahora
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </section>
        </div>
      </div>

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
