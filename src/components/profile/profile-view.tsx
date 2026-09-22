"use client"

import { useTheme } from "next-themes"
import { signOut } from "next-auth/react"
import { toast } from "sonner"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Moon, Sparkles, LogOut, Settings, Building2 } from "lucide-react"
import Link from "next/link"
import { DeveloperCredits } from "@/components/dashboard/developer-credits"
import { ProfileForm } from "./profile-form"
import { PasswordForm } from "./password-form"
import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import packageJson from "../../../package.json"

export function ProfileView({ user, activeCompanyId }: { user: any, activeCompanyId?: string | null }) {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Columna Izquierda: Datos del Usuario */}
      <div className="lg:col-span-2 space-y-8">
        <ProfileForm user={user} />
      </div>

      {/* Columna Derecha: Apariencia y Sistema */}
      <div className="space-y-8">
        <Card className="bg-black/40 border-white/10 backdrop-blur-md shadow-2xl">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-500" />
              Apariencia
            </CardTitle>
            <CardDescription className="text-zinc-400">
              Personaliza el tema visual de la aplicación.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <button
              onClick={() => setTheme("dark")}
              className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                mounted && theme === "dark" 
                  ? "bg-white/10 border-white/20 text-white" 
                  : "bg-transparent border-white/5 text-zinc-400 hover:bg-white/5"
              }`}
            >
              <div className="flex items-center gap-3">
                <Moon className="w-4 h-4" />
                <span className="font-medium">Oscuro</span>
              </div>
              {mounted && theme === "dark" && <span className="text-xs font-bold">Activo</span>}
            </button>
            <button
              onClick={() => setTheme("aurora")}
              className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                mounted && theme === "aurora" 
                  ? "bg-purple-500/20 border-purple-500/50 text-purple-100" 
                  : "bg-transparent border-white/5 text-zinc-400 hover:bg-white/5"
              }`}
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="font-medium text-purple-300">Aurora</span>
              </div>
              {mounted && theme === "aurora" && <span className="text-xs font-bold text-purple-400">Activo</span>}
            </button>
          </CardContent>
        </Card>

        <PasswordForm />

        <Card className="bg-black/40 border-white/10 backdrop-blur-md shadow-2xl">
          <CardHeader>
            <CardTitle className="text-xl text-red-400">Zona de Peligro</CardTitle>
            <CardDescription className="text-zinc-400">
              Cierra tu sesión de forma segura.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              variant="destructive" 
              className="w-full bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/50 transition-colors"
              onClick={async () => {
                const toastId = toast.loading("Cerrando sesión...")
                await signOut({ callbackUrl: '/login' })
                toast.dismiss(toastId)
              }}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar Sesión
            </Button>
          </CardContent>
        </Card>

        <DeveloperCredits variant="card" />

        <div className="text-center pt-2">
          <span className="text-xs font-black tracking-tighter text-zinc-500">Factur<span className="text-blue-500">.</span></span>
          <span className="text-[10px] text-zinc-600 ml-1">v{packageJson.version}</span>
        </div>
      </div>
    </div>
  )
}
