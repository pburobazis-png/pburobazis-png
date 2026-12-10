import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { supabase } from '@/lib/supabase';
import CostCalculator, { type CalculatorResult } from '@/components/CostCalculator';

type Props = {
  open: boolean;
  onClose: () => void;
};

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function RequestModal({ open, onClose }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [calc, setCalc] = useState<CalculatorResult | null>(null);
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = useCallback(() => {
    onClose();
    setStatus('idle');
    setName('');
    setPhone('');
    setMessage('');
    setCalc(null);
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('contact_requests').insert({
      name: name.trim(),
      phone: phone.trim(),
      message: message.trim() || null,
      ...(calc && {
        service_type: calc.serviceType,
        object_type: calc.objectType,
        area_sqm: calc.areaSqm,
        stages: calc.stages || null,
        estimate_min: calc.estimateMin,
        estimate_max: calc.estimateMax,
      }),
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/70 backdrop-blur-sm"
      onClick={close}
    >
      <div
        className="relative my-auto max-h-[calc(100vh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:max-w-lg sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={close}
          aria-label="Закрыть"
          className="absolute top-4 right-4 text-stone-400 hover:text-navy-900 transition-colors"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {status === 'success' ? (
          <div className="py-4 text-center sm:py-6">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent-100">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent-600">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h3 className="font-heading text-2xl font-semibold text-navy-900">Заявка отправлена</h3>
            {calc && (
              <p className="mt-1 text-sm text-stone-600">
                Предварительная оценка: {new Intl.NumberFormat('ru-RU').format(calc.estimateMin)} —{' '}
                {new Intl.NumberFormat('ru-RU').format(calc.estimateMax)} ₽
              </p>
            )}
            <p className="mt-2 text-stone-600 leading-relaxed">
              Мы свяжемся с вами в ближайшее время, ответим на вопросы и рассчитаем стоимость проекта.
            </p>
            <button
              onClick={close}
              className="mt-6 w-full rounded-lg bg-navy-900 px-6 py-3 text-white font-medium hover:bg-navy-800 transition-colors"
            >
              Хорошо
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-heading text-xl font-semibold text-navy-900 sm:text-2xl">Рассчитать стоимость</h3>
            <p className="mt-1 text-sm text-stone-600">
              Выберите параметры объекта — мы подготовим точное предложение.
            </p>

            <form onSubmit={submit} className="mt-4 space-y-4 sm:mt-6">
              <CostCalculator value={calc} onChange={setCalc} />
              <input
                type="text"
                required
                placeholder="Ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-navy-900 placeholder-stone-400 outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-100 transition"
              />
              <input
                type="tel"
                required
                placeholder="Телефон"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-navy-900 placeholder-stone-400 outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-100 transition"
              />
              <textarea
                placeholder="Опишите вашу задачу (необязательно)"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-none rounded-lg border border-stone-300 px-4 py-3 text-navy-900 placeholder-stone-400 outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-100 transition"
              />
              {status === 'error' && (
                <p className="text-sm text-error">
                  Не удалось отправить заявку. Позвоните нам: +7 (812) 616-75-69.
                </p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded-lg bg-accent-600 px-6 py-3 font-medium text-white hover:bg-accent-700 disabled:opacity-60 transition-colors"
              >
                {status === 'sending' ? 'Отправляем…' : 'Отправить заявку с расчётом'}
              </button>
              <p className="text-xs text-stone-400 leading-relaxed">
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
              </p>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
