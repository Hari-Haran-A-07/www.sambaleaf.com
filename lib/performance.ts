export type WebVitalName = 'FCP' | 'LCP' | 'CLS' | 'INP' | string;
export type WebVitalRating = 'good' | 'needs-improvement' | 'poor';

export interface PerformanceMetric {
  name: WebVitalName;
  value: number;
  rating: WebVitalRating;
  timestamp: number;
}

const METRIC_HISTORY: PerformanceMetric[] = [];
const MAX_METRICS = 30;

export function rateWebVital(name: WebVitalName, value: number): WebVitalRating {
  if (name === 'FCP') {
    if (value > 3000) return 'poor';
    if (value > 1800) return 'needs-improvement';
  } else if (name === 'LCP') {
    if (value > 4000) return 'poor';
    if (value > 2500) return 'needs-improvement';
  } else if (name === 'CLS') {
    if (value > 0.25) return 'poor';
    if (value > 0.1) return 'needs-improvement';
  } else if (name === 'INP') {
    if (value > 500) return 'poor';
    if (value > 200) return 'needs-improvement';
  }
  return 'good';
}

export function logMetric(name: WebVitalName, value: number): PerformanceMetric {
  const safeValue = Number.isFinite(value) ? Math.max(0, value) : 0;
  const rating = rateWebVital(name, safeValue);

  const metric: PerformanceMetric = {
    name,
    value: name === 'CLS' ? +safeValue.toFixed(4) : +safeValue.toFixed(2),
    rating,
    timestamp: Date.now()
  };

  METRIC_HISTORY.push(metric);
  if (METRIC_HISTORY.length > MAX_METRICS) {
    METRIC_HISTORY.shift();
  }

  if (typeof window !== 'undefined' && process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.debug(`[SAMBALEAF Web Vital] ${name}: ${metric.value} (${rating})`);
  }

  return metric;
}

export function getRecordedMetrics(): ReadonlyArray<PerformanceMetric> {
  return [...METRIC_HISTORY];
}

export function clearRecordedMetrics(): void {
  METRIC_HISTORY.length = 0;
}

export function getWebVitalsBudgetStatus(
  metrics: ReadonlyArray<PerformanceMetric> = METRIC_HISTORY
): {
  status: 'healthy' | 'needs-attention';
  good: number;
  needsImprovement: number;
  poor: number;
} {
  let good = 0;
  let needsImprovement = 0;
  let poor = 0;

  for (const m of metrics) {
    if (m.rating === 'good') good += 1;
    else if (m.rating === 'needs-improvement') needsImprovement += 1;
    else poor += 1;
  }

  return {
    status: poor > 0 || needsImprovement > 1 ? 'needs-attention' : 'healthy',
    good,
    needsImprovement,
    poor
  };
}

export function initWebVitalsObserver(): void {
  if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;

  try {
    const paintObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'paint' && entry.name === 'first-contentful-paint') {
          logMetric('FCP', entry.startTime);
        }
      }
    });
    paintObserver.observe({ type: 'paint', buffered: true });
  } catch {
    // Paint observer unsupported
  }

  try {
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const last = entries[entries.length - 1];
      if (last) {
        logMetric('LCP', last.startTime);
      }
    });
    lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
  } catch {
    // LCP observer unsupported
  }
}
