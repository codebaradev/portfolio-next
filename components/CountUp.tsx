import { useCallback, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

interface CountUpProps {
  to: number;
  from?: number;
  direction?: 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  startWhen?: boolean;
  separator?: string;
  onStart?: () => void;
  onEnd?: () => void;
}

export default function CountUp({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  startWhen = true,
  separator = '',
  onStart,
  onEnd
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const getDecimalPlaces = (num: number): number => {
    const str = num.toString();
    if (str.includes('.')) {
      const decimals = str.split('.')[1];
      if (parseInt(decimals) !== 0) {
        return decimals.length;
      }
    }
    return 0;
  };

  const maxDecimals = Math.max(getDecimalPlaces(from), getDecimalPlaces(to));

  const formatValue = useCallback(
    (latest: number) => {
      const hasDecimals = maxDecimals > 0;

      const options: Intl.NumberFormatOptions = {
        useGrouping: !!separator,
        minimumFractionDigits: hasDecimals ? maxDecimals : 0,
        maximumFractionDigits: hasDecimals ? maxDecimals : 0
      };

      const formattedNumber = Intl.NumberFormat('en-US', options).format(latest);

      return separator ? formattedNumber.replace(/,/g, separator) : formattedNumber;
    },
    [maxDecimals, separator]
  );

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const startValue = direction === 'down' ? to : from;
      const endValue = direction === 'down' ? from : to;
      el.textContent = formatValue(startValue);

      if (!startWhen) return;

      const counter = { value: startValue };
      const tl = gsap.timeline({
        paused: true,
        delay,
        onStart: () => onStart?.(),
        onComplete: () => onEnd?.()
      });

      tl.to(counter, {
        value: endValue,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = formatValue(counter.value);
        }
      });

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        el.textContent = formatValue(endValue);
        onStart?.();
        onEnd?.();
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: () => tl.play()
        });
        return () => st.kill();
      });

      return () => {
        tl.kill();
        mm.revert();
      };
    },
    {
      scope: ref,
      dependencies: [to, from, direction, delay, duration, startWhen, formatValue, onStart, onEnd],
      revertOnUpdate: true
    }
  );

  return <span className={className} ref={ref} />;
}
