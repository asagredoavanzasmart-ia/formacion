import type { LucideIcon } from 'lucide-react';
import {
  Anchor, Brain, Building2, Coins, Cog, Contact, FlaskConical, Focus, Funnel, Gift, Handshake, Inbox, ListChecks,
  Magnet, MessageCircle, MessageCircleQuestionMark, MessageSquareHeart, MessagesSquare, Microscope, Network, Orbit,
  Presentation, Rocket, Route, Scale, Send, ShieldCheck, Sparkles, TrendingUp, Megaphone, Users, Waves,
} from 'lucide-react';
import type { ClaseIconKey } from '../data/catalogoClases';

/**
 * Ícono propio de cada clase o formación (lucide), elegido por su tema. Si una clase nueva no
 * figura aquí, se usa el genérico de su `iconKey`.
 */
const ICONOS: Record<string, LucideIcon> = {
  'cold-email-b2b': Send, // sistema de prospección outbound: enviar
  'cold-email': Inbox, // llegar a la bandeja de entrada
  'comunicacion-efectiva': MessagesSquare,
  'comunicacion-1': MessageCircle,
  'comunicacion-2': Building2,
  'feedback-equipos': MessageSquareHeart, // dar y recibir con cuidado
  esencialismo: Focus, // lo vital frente a lo trivial
  'ventas-b2b': Handshake,
  'ventas-complejas': Route, // la propuesta que viaja por cada parada
  'secretos-brunson': Funnel, // embudos
  adquisicion: Gift, // oferta con bonos y garantías
  'crm-pymes': Contact,
  'metodologias-venta': FlaskConical, // la venta como ciencia
  'arquitectura-equipos': Network, // roles, tramo de control y pods
  meddpicc: ListChecks, // calificar criterio por criterio
  'spin-selling': MessageCircleQuestionMark, // preguntar para vender
  kahneman: Brain,
  'influencia-persuasion': Magnet,
  negociacion: Scale,
  'proteccion-datos': ShieldCheck,
  'oceano-azul': Waves,
  'lean-startup': Rocket,
  'enamorate-problema': Microscope, // estudiar el problema antes que la solución
  challenger: Presentation, // la enseñanza comercial
  'trampas-deseo': Anchor, // anclas y señuelos
  revops: Cog, // la operación que mueve los ingresos
  'compensacion-comercial': Coins,
  'sales-enablement': Orbit, // el ecosistema en torno al prospecto
};

const GENERICOS: Record<ClaseIconKey, LucideIcon> = {
  ventas: TrendingUp,
  marketing: Megaphone,
  liderazgo: Users,
  general: Sparkles,
};

export const iconoDe = (id: string, iconKey: ClaseIconKey): LucideIcon => ICONOS[id] ?? GENERICOS[iconKey] ?? Sparkles;
