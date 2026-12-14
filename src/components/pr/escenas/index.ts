import type React from 'react';
import { PortadaPR } from './PortadaPR';
import { ClaridadPR } from './ClaridadPR';
import { PlanPR } from './PlanPR';
import { ConsecuenciasPR } from './ConsecuenciasPR';
import { CreativaPR } from './CreativaPR';
import { AbcdePR } from './AbcdePR';
import { AreasPR } from './AreasPR';
import { ParetoPR } from './ParetoPR';
import { TresPR } from './TresPR';
import { PreparaPR } from './PreparaPR';
import { PasoPR } from './PasoPR';
import { HabilidadesPR } from './HabilidadesPR';
import { LimitacionPR } from './LimitacionPR';
import { PresionPR } from './PresionPR';
import { OptimismoPR } from './OptimismoPR';
import { UrgenciaPR } from './UrgenciaPR';
import { AtencionPR } from './AtencionPR';
import { RebanaPR } from './RebanaPR';
import { UnavezPR } from './UnavezPR';
import { BloquesPR } from './BloquesPR';
import { MaestroPR } from './MaestroPR';
import { SirvientePR } from './SirvientePR';
import { SintesisPR } from './SintesisPR';

/* Escena propia de cada página de «Productividad inteligente» (id de página → componente). */
export const ESCENAS_PR: Record<string, React.FC<any>> = {
  'pr-portada': PortadaPR,
  'pr-claridad': ClaridadPR,
  'pr-plan': PlanPR,
  'pr-consecuencias': ConsecuenciasPR,
  'pr-creativa': CreativaPR,
  'pr-abcde': AbcdePR,
  'pr-areas': AreasPR,
  'pr-pareto': ParetoPR,
  'pr-tres': TresPR,
  'pr-prepara': PreparaPR,
  'pr-paso': PasoPR,
  'pr-habilidades': HabilidadesPR,
  'pr-limitacion': LimitacionPR,
  'pr-presion': PresionPR,
  'pr-optimismo': OptimismoPR,
  'pr-urgencia': UrgenciaPR,
  'pr-atencion': AtencionPR,
  'pr-rebana': RebanaPR,
  'pr-unavez': UnavezPR,
  'pr-bloques': BloquesPR,
  'pr-maestro': MaestroPR,
  'pr-sirviente': SirvientePR,
  'pr-sintesis': SintesisPR,
};
