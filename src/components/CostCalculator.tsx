import { useMemo, useState } from 'react';
import { Calculator, CheckCircle2 } from 'lucide-react';
import {
  SERVICE_OPTIONS,
  OBJECT_TYPES,
  STAGE_OPTIONS,
  calculateEstimate,
  formatRub,
  areaPresetLabel,
} from '@/components/calculatorConfig';

export type CalculatorResult = {
  serviceType: string;
  objectType: string;
  areaSqm: number;
  stages: string;
  estimateMin: number;
  estimateMax: number;
};

type Props = {
  value: CalculatorResult | null;
  onChange: (result: CalculatorResult) => void;
};

const AREA_PRESETS = [500, 1000, 5000, 20000];

export default function CostCalculator({ value, onChange }: Props) {
  const [serviceId, setServiceId] = useState('Проектирование');
  const [objectTypeId, setObjectTypeId] = useState('Жилое здание');
  const [area, setArea] = useState(1000);
  const [stageIds, setStageIds] = useState<string[]>(['Проектная документация (стадия П)']);

  const service = SERVICE_OPTIONS.find((s) => s.id === serviceId) ?? SERVICE_OPTIONS[0];
  const objectType = OBJECT_TYPES.find((o) => o.id === objectTypeId) ?? OBJECT_TYPES[0];
  const stages = STAGE_OPTIONS.filter((s) => stageIds.includes(s.id));

  const estimate = useMemo(
    () => calculateEstimate({ service, objectType, area, stages }),
    [service, objectType, area, stages]
  );

  const result: CalculatorResult = {
    serviceType: service.id,
    objectType: objectType.id,
    areaSqm: area,
    stages: stages.map((s) => s.id).join(', '),
    estimateMin: estimate.min,
    estimateMax: estimate.max,
  };

  const pushChange = (next: CalculatorResult) => onChange(next);

  const selectService = (id: string) => {
    setServiceId(id);
    const nextService = SERVICE_OPTIONS.find((s) => s.id === id) ?? SERVICE_OPTIONS[0];
    const nextEstimate = calculateEstimate({ service: nextService, objectType, area, stages });
    pushChange({
      ...result,
      serviceType: id,
      estimateMin: nextEstimate.min,
      estimateMax: nextEstimate.max,
    });
  };

  const selectObjectType = (id: string) => {
    setObjectTypeId(id);
    const nextObject = OBJECT_TYPES.find((o) => o.id === id) ?? OBJECT_TYPES[0];
    const nextEstimate = calculateEstimate({ service, objectType: nextObject, area, stages });
    pushChange({
      ...result,
      objectType: id,
      estimateMin: nextEstimate.min,
      estimateMax: nextEstimate.max,
    });
  };

  const selectArea = (nextArea: number) => {
    setArea(nextArea);
    const nextEstimate = calculateEstimate({ service, objectType, area: nextArea, stages });
    pushChange({ ...result, areaSqm: nextArea, estimateMin: nextEstimate.min, estimateMax: nextEstimate.max });
  };

  const toggleStage = (id: string) => {
    let nextIds: string[];
    if (stageIds.includes(id)) {
      nextIds = stageIds.length > 1 ? stageIds.filter((s) => s !== id) : stageIds;
    } else {
      nextIds = [...stageIds, id];
    }
    setStageIds(nextIds);
    const nextStages = STAGE_OPTIONS.filter((s) => nextIds.includes(s.id));
    const nextEstimate = calculateEstimate({ service, objectType, area, stages: nextStages });
    pushChange({
      ...result,
      stages: nextStages.map((s) => s.id).join(', '),
      estimateMin: nextEstimate.min,
      estimateMax: nextEstimate.max,
    });
  };

  return (
    <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-accent-400">
          <Calculator size={18} />
        </span>
        <div>
          <h4 className="font-heading text-base font-semibold leading-tight">Предварительный расчёт</h4>
          <p className="text-xs text-stone-500">Выберите параметры — оценка обновится автоматически</p>
        </div>
      </div>

      {/* Service type */}
      <fieldset className="mt-5">
        <legend className="text-sm font-medium text-stone-700">Услуга</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {SERVICE_OPTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => selectService(s.id)}
              className={`rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-all ${
                serviceId === s.id
                  ? 'border-accent-600 bg-accent-600/5 text-navy-900 shadow-sm'
                  : 'border-stone-300 bg-white text-stone-600 hover:border-stone-400'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-stone-500">{service.hint}</p>
      </fieldset>

      {/* Object type */}
      <fieldset className="mt-4">
        <legend className="text-sm font-medium text-stone-700">Тип объекта</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {OBJECT_TYPES.map((o) => {
            const Icon = o.icon;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => selectObjectType(o.id)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-all ${
                  objectTypeId === o.id
                    ? 'border-accent-600 bg-accent-600/5 text-navy-900 shadow-sm'
                    : 'border-stone-300 bg-white text-stone-600 hover:border-stone-400'
                }`}
              >
                <Icon size={16} className={objectTypeId === o.id ? 'text-accent-600' : 'text-stone-400'} />
                {o.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Area */}
      <fieldset className="mt-4">
        <legend className="text-sm font-medium text-stone-700">
          Площадь объекта: <span className="font-semibold text-navy-900">{areaPresetLabel(area)}</span>
        </legend>
        <input
          type="range"
          min={100}
          max={50000}
          step={100}
          value={area}
          onChange={(e) => selectArea(Number(e.target.value))}
          className="mt-3 w-full accent-[#c26616]"
          aria-label="Площадь объекта"
        />
        <div className="mt-2 flex flex-wrap gap-2">
          {AREA_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => selectArea(preset)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                area === preset
                  ? 'border-accent-600 bg-accent-600 text-white'
                  : 'border-stone-300 bg-white text-stone-600 hover:border-stone-400'
              }`}
            >
              {areaPresetLabel(preset)}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Stages */}
      <fieldset className="mt-4">
        <legend className="text-sm font-medium text-stone-700">Этапы работ</legend>
        <div className="mt-2 space-y-2">
          {STAGE_OPTIONS.map((s) => {
            const checked = stageIds.includes(s.id);
            return (
              <label
                key={s.id}
                className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                  checked ? 'border-accent-600 bg-accent-600/5' : 'border-stone-300 bg-white'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleStage(s.id)}
                  className="h-4 w-4 accent-[#c26616]"
                />
                <span className="font-medium text-stone-700">{s.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Estimate */}
      <div className="mt-5 rounded-lg bg-navy-900 p-4 text-center">
        <p className="text-xs uppercase tracking-widest text-stone-400">Предварительная стоимость</p>
        <p className="mt-1 font-heading text-xl font-bold text-accent-400 sm:text-2xl">
          {formatRub(estimate.min)} — {formatRub(estimate.max)}
        </p>
        <p className="mt-1 text-xs text-stone-400">
          Точная стоимость определяется после изучения исходных данных
        </p>
      </div>

      {value === null && (
        <p className="mt-3 flex items-center gap-1.5 text-xs text-stone-500">
          <CheckCircle2 size={14} className="text-accent-600" />
          Расчёт приложится к вашей заявке автоматически
        </p>
      )}
    </div>
  );
}
