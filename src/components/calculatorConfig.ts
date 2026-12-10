import type { LucideIcon } from 'lucide-react';
import { DraftingCompass, Building2, Factory, Landmark } from 'lucide-react';

export type ServiceOption = {
  id: string;
  label: string;
  pricePerSqm: [number, number];
  minBase: number;
  hint: string;
};

export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: 'Проектирование',
    label: 'Проектирование',
    pricePerSqm: [800, 1600],
    minBase: 150_000,
    hint: 'Архитектурные и конструктивные решения, инженерные разделы, сметы',
  },
  {
    id: 'Инженерные изыскания',
    label: 'Инженерные изыскания',
    pricePerSqm: [120, 300],
    minBase: 120_000,
    hint: 'Геодезия, геология, экология — полный комплекс для участка',
  },
  {
    id: 'Строительство (генподряд)',
    label: 'Строительство (генподряд)',
    pricePerSqm: [35_000, 70_000],
    minBase: 3_000_000,
    hint: 'Полный цикл СМР от нулевого цикла до ввода в эксплуатацию',
  },
  {
    id: 'Реставрация / ОКН',
    label: 'Реставрация / ОКН',
    pricePerSqm: [25_000, 60_000],
    minBase: 1_500_000,
    hint: 'Обследования, КНИ, научно-проектная документация, согласования КГИОП',
  },
];

export type ObjectTypeOption = {
  id: string;
  label: string;
  icon: LucideIcon;
  coefficient: number;
};

export const OBJECT_TYPES: ObjectTypeOption[] = [
  { id: 'Жилое здание', label: 'Жилое здание', icon: Building2, coefficient: 1 },
  { id: 'Общественное здание', label: 'Общественное здание', icon: DraftingCompass, coefficient: 1.15 },
  { id: 'Промышленный объект', label: 'Промышленный объект', icon: Factory, coefficient: 1.3 },
  { id: 'Памятник архитектуры', label: 'Памятник архитектуры', icon: Landmark, coefficient: 1.5 },
];

export type StageOption = {
  id: string;
  label: string;
  share: number;
};

export const STAGE_OPTIONS: StageOption[] = [
  { id: 'Концепция и эскизный проект', label: 'Концепция и эскизный проект', share: 0.15 },
  { id: 'Проектная документация (стадия П)', label: 'Проектная документация (стадия П)', share: 0.45 },
  { id: 'Рабочая документация (стадия Р)', label: 'Рабочая документация (стадия Р)', share: 0.35 },
  { id: 'Согласования и экспертиза', label: 'Согласования и экспертиза', share: 0.2 },
];

export type CalculatorState = {
  service: ServiceOption;
  objectType: ObjectTypeOption;
  area: number;
  stages: StageOption[];
};

export type Estimate = { min: number; max: number };

export function calculateEstimate(state: CalculatorState): Estimate {
  const { service, objectType, area, stages } = state;
  const areaFactor = Math.max(0.6, 1 - Math.log10(Math.max(area, 1)) * 0.08);
  const stageShare = stages.length
    ? stages.reduce((sum, s) => sum + s.share, 0)
    : 1;
  const base = service.pricePerSqm[0] * area * areaFactor * objectType.coefficient * stageShare;
  const top = service.pricePerSqm[1] * area * areaFactor * objectType.coefficient * stageShare;
  const floor = service.minBase * stageShare * objectType.coefficient;
  const min = Math.max(Math.round(base / 10_000) * 10_000, Math.round(floor / 10_000) * 10_000);
  const max = Math.max(Math.round(top / 10_000) * 10_000, min + 10_000);
  return { min, max };
}

export function formatRub(value: number): string {
  return new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(value) + ' ₽';
}

export function areaPresetLabel(area: number): string {
  if (area >= 10_000) return `${new Intl.NumberFormat('ru-RU').format(Math.round(area / 1000))} тыс. м²`;
  return `${new Intl.NumberFormat('ru-RU').format(area)} м²`;
}
