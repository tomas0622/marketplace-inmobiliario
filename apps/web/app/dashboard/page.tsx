import Link from 'next/link';
import { Plus, Home, Shield, CreditCard, MessageSquare, User } from 'lucide-react';

const actions = [
  {
    title: 'Publicar Propiedad',
    description: 'Añade una nueva propiedad al catálogo',
    icon: Plus,
    href: '/dashboard/properties/new',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Mis Propiedades',
    description: 'Gestiona tus propiedades publicadas',
    icon: Home,
    href: '/dashboard/properties',
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    title: 'Verificación KYC',
    description: 'Verifica tu identidad para mayor seguridad',
    icon: Shield,
    href: '/dashboard/kyc',
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Pagos',
    description: 'Revisa tu historial de pagos y facturas',
    icon: CreditCard,
    href: '/dashboard/payments',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    title: 'Mensajes',
    description: 'Comunícate con interesados o propietarios',
    icon: MessageSquare,
    href: '#',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Mi Perfil',
    description: 'Actualiza tu información personal',
    icon: User,
    href: '#',
    color: 'bg-slate-100 text-slate-600',
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 font-[family-name:var(--font-playfair)]">
            Bienvenido, Usuario
          </h1>
          <p className="mt-2 text-lg text-slate-600">¿Qué te gustaría hacer hoy?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link key={index} href={action.href} className="block group">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-full transition-all duration-200 hover:shadow-md hover:border-primary-300">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg ${action.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">
                        {action.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">{action.description}</p>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
