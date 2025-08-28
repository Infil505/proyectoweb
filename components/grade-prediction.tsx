"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { HardHat, Wrench, Cone, Clock, ArrowLeft, Mail } from "lucide-react"
import { motion } from "framer-motion"

export default function GradePrediction() {
  const progress = 55 // Ajusta el porcentaje si lo deseas

  return (
    <div className="min-h-[70vh] grid place-items-center p-6">
      <Card className="w-full max-w-3xl border-dashed">
        <CardContent className="p-8">
          {/* Badge */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-sky-500 px-3 py-1 text-white text-xs font-semibold">
              <Cone className="h-4 w-4" /> En construcción
            </span>
          </div>

          {/* Header */}
          <div className="mt-6 flex flex-col items-center text-center">
            <motion.div
              initial={{ rotate: -10 }}
              animate={{ rotate: 10 }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.6, ease: "easeInOut" }}
              className="mb-4"
            >
              <HardHat className="h-14 w-14" />
            </motion.div>

            <h1 className="text-3xl font-bold tracking-tight">Predicción de Calificaciones</h1>
            <p className="mt-2 text-muted-foreground max-w-prose">
              Estamos preparando el módulo inteligente para <strong>análisis de rendimiento</strong>,
              <strong> predicciones de GPA</strong>, <strong>alertas de riesgo</strong> y
              <strong> recomendaciones personalizadas</strong>.
            </p>

            {/* Barra de progreso */}
            <div className="mt-6 w-full">
              <div className="h-2 w-full rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="h-2 rounded-full bg-gradient-to-r from-teal-500 to-sky-500"
                />
              </div>
              <div className="mt-2 text-xs text-muted-foreground">{progress}% de avance estimado</div>
            </div>

            {/* Cinta animada (decoración) */}
            <motion.div
              aria-hidden
              className="mt-8 h-10 w-full rounded-xl"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, #fbbf24 0, #fbbf24 12px, #111827 12px, #111827 24px)",
              }}
              animate={{ backgroundPositionX: ["0px", "48px"] }}
              transition={{ repeat: Infinity, duration: 2.4, ease: "linear" }}
            />

            {/* Acciones */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild className="hover:bg-blue-600">
                <a href="/">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Volver al inicio
                </a>
              </Button>
              <Button variant="outline" asChild className="hover:text-blue-600">
                <a href="mailto:soporte@tuapp.com?subject=Soporte%20Prediccion%20de%20Calificaciones">
                  <Mail className="mr-2 h-4 w-4" /> Contactar soporte
                </a>
              </Button>
            </div>

            {/* Qué viene pronto */}
            <div className="mt-10 grid w-full grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-xl border p-4">
                <div className="flex items-center gap-2 font-semibold">
                  <Wrench className="h-4 w-4" /> Modelos de IA
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Predicción de notas y explicación de factores.</p>
              </div>
              <div className="rounded-xl border p-4">
                <div className="flex items-center gap-2 font-semibold">
                  <Clock className="h-4 w-4" /> Próximamente
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Alertas de riesgo y recordatorios de exámenes.</p>
              </div>
              <div className="rounded-xl border p-4">
                <div className="flex items-center gap-2 font-semibold">
                  <HardHat className="h-4 w-4" /> Recomendaciones
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Planes de estudio personalizados por materia.</p>
              </div>
            </div>

            {/* Footer */}
            <p className="mt-10 text-xs text-muted-foreground">
              © {new Date().getFullYear()} Tu App. Todos los derechos reservados.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
