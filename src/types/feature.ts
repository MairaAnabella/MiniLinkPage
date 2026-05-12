import { BarChart3, Link2, Shield, type LucideIcon } from "lucide-react"

 type Feature = {
  title: string
  description: string
  icon: LucideIcon
}


export const features:Feature[] = [
    {
        title: 'Enlaces Inteligentes',
        description: 'Acorta URLs largas en segundos con nuestro algoritmo optimizado.',
        icon: Link2,
    },
    {
        title: 'Alias Personalizados',
        description: 'Utilice sus propios eslóganes para la imagen de marca y para que sean más fáciles de recordar.',
        icon: BarChart3,
    },
  
    {
        title: 'Seguridad Premium',
        description: 'Realiza un seguimiento de los clics y protege los datos del usuario con configuraciones predeterminadas que priorizan la privacidad.',
        icon: Shield,
    },
    
]