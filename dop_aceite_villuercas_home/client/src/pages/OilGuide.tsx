import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, Heart, Zap, Utensils } from "lucide-react";
import { Link } from "wouter";

export default function OilGuide() {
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
            <Link href="/origen" className="text-sm hover:text-primary transition">Nuestro Origen</Link>
            <a href="#" className="text-sm text-primary font-semibold">El Aceite</a>
          </nav>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 py-16 border-b border-border">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Guía Completa del Aceite</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Aprende todo sobre nuestro AOVE: características, beneficios para la salud, técnicas de cata y maridaje perfecto.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="container py-20">
        <div className="max-w-4xl mx-auto space-y-20">
          {/* SECTION 1: HEALTH BENEFITS */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-4xl font-bold">Beneficios para la Salud</h2>
            </div>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              El aceite de oliva virgen extra es mucho más que un condimento. Es un alimento medicinal que ha sido valorado durante milenios por sus propiedades para la salud. Nuestro AOVE de Villuercas-Ibores-Jara concentra todos estos beneficios.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Protección Cardiovascular",
                  description: "Rico en ácidos grasos monoinsaturados y polifenoles que protegen el corazón y reducen el colesterol malo."
                },
                {
                  title: "Antioxidantes Naturales",
                  description: "Contiene polifenoles que combaten el estrés oxidativo y retrasan el envejecimiento celular."
                },
                {
                  title: "Propiedades Antiinflamatorias",
                  description: "Los polifenoles del AOVE tienen efectos antiinflamatorios que benefician la salud general."
                },
                {
                  title: "Salud Cerebral",
                  description: "Estudios demuestran que el consumo regular de AOVE mejora la función cognitiva y la memoria."
                },
                {
                  title: "Digestión Saludable",
                  description: "Facilita la digestión y promueve la salud del sistema digestivo de manera natural."
                },
                {
                  title: "Longevidad",
                  description: "Componente clave de la dieta mediterránea, asociada con una vida más larga y saludable."
                }
              ].map((benefit, idx) => (
                <Card key={idx} className="p-6 border-border">
                  <h3 className="font-bold mb-2 text-lg">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* SECTION 2: TASTING GUIDE */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="text-4xl font-bold">Cómo Catar un AOVE</h2>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Catar un aceite de oliva virgen extra es un arte. Aquí te enseñamos cómo hacerlo como un experto:
            </p>

            <div className="space-y-6">
              {[
                {
                  step: "Paso 1: Observación Visual",
                  description: "Vierte el aceite en una copa de vidrio. Observa su color: desde verde intenso hasta dorado. El color indica la variedad y el momento de cosecha."
                },
                {
                  step: "Paso 2: Análisis del Aroma",
                  description: "Acerca la copa a tu nariz. Identifica los aromas: hierba recién cortada, almendra, plátano, manzana. Respira profundamente para captar todas las notas."
                },
                {
                  step: "Paso 3: Prueba en Boca",
                  description: "Toma un pequeño sorbo. Deja que el aceite recorra tu paladar. Identifica los sabores: frutado, amargo, picante. El picor es señal de calidad."
                },
                {
                  step: "Paso 4: Evaluación Final",
                  description: "Observa el retrogusto. Un buen AOVE deja una sensación persistente y agradable en la boca. Nota la persistencia de los sabores."
                }
              ].map((item, idx) => (
                <Card key={idx} className="p-6 border-border">
                  <h3 className="font-bold mb-2 text-lg">{item.step}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </Card>
              ))}
            </div>

            <div className="mt-8 bg-primary/5 p-6 rounded-lg border border-border">
              <p className="text-muted-foreground leading-relaxed">
                <strong>Consejo:</strong> Cata el aceite a temperatura ambiente, preferiblemente entre 18-20°C. Usa una copa de vidrio blanco o azul para apreciar mejor el color. Evita catar después de comer alimentos con sabor fuerte.
              </p>
            </div>
          </section>

          {/* SECTION 3: PAIRING GUIDE */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Utensils className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-4xl font-bold">Maridaje Perfecto</h2>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Cada variedad de nuestro AOVE tiene un maridaje ideal. Descubre cómo sacar el máximo partido a cada una:
            </p>

            <div className="space-y-8">
              {[
                {
                  variety: "Manzanilla Cacereña",
                  characteristics: "Suave, equilibrado, delicado",
                  pairings: [
                    "Ensaladas de tomate y mozzarella",
                    "Pescados blancos al horno",
                    "Tostadas con jamón ibérico",
                    "Sopas frías (gazpacho, salmorejo)",
                    "Desayuno con pan tostado"
                  ]
                },
                {
                  variety: "Cornicabra",
                  characteristics: "Intenso, robusto, frutado",
                  pairings: [
                    "Carnes rojas a la parrilla",
                    "Verduras amargas (espinacas, berros)",
                    "Legumbres y potajes",
                    "Quesos curados",
                    "Platos de cuchara"
                  ]
                },
                {
                  variety: "Picual",
                  characteristics: "Completo, versátil, equilibrado",
                  pairings: [
                    "Alta cocina y platos gourmet",
                    "Conservación de alimentos",
                    "Cocina diaria de todas las comidas",
                    "Marinadas y adobos",
                    "Postres (helados, chocolate)"
                  ]
                }
              ].map((item, idx) => (
                <Card key={idx} className="p-8 border-border">
                  <h3 className="text-2xl font-bold mb-2">{item.variety}</h3>
                  <p className="text-muted-foreground mb-4">{item.characteristics}</p>
                  <div>
                    <p className="font-semibold mb-3">Maridaje recomendado:</p>
                    <ul className="space-y-2">
                      {item.pairings.map((pairing, pidx) => (
                        <li key={pidx} className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-primary font-bold mt-1">•</span>
                          <span>{pairing}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* SECTION 4: STORAGE & CONSERVATION */}
          <section className="bg-primary/5 p-12 rounded-lg border border-border">
            <h2 className="text-3xl font-bold mb-6">Conservación y Almacenamiento</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <strong>Temperatura:</strong> Guarda el aceite en un lugar fresco, entre 13-18°C. Evita temperaturas extremas que puedan afectar sus propiedades.
              </p>
              <p>
                <strong>Luz:</strong> La luz es enemiga del aceite. Nuestras botellas de vidrio oscuro protegen el aceite de la oxidación causada por la luz UV.
              </p>
              <p>
                <strong>Aire:</strong> Mantén las botellas bien cerradas para evitar la oxidación. Una vez abierta, consume el aceite en 2-3 meses.
              </p>
              <p>
                <strong>Duración:</strong> El AOVE tiene una vida útil de 18-24 meses desde la cosecha. Busca la fecha de cosecha en la etiqueta.
              </p>
              <p>
                <strong>Congelación:</strong> No recomendamos congelar el aceite, ya que puede afectar su sabor y textura.
              </p>
            </div>
          </section>

          {/* CTA SECTION */}
          <section className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-12 rounded-lg border border-border text-center">
            <h2 className="text-3xl font-bold mb-4">Experimenta la Diferencia</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Ahora que conoces todo sobre nuestro AOVE, es hora de probarlo. Cada botella es una experiencia única.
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
