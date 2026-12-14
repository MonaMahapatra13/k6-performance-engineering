import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Trend, Counter } from 'k6/metrics';

const quotesDuration = new Trend('quotes_duration');
const failedChecks = new Counter('failed_checks');

export const options = {
  vus: 3,
  duration: '30s',
  thresholds: {
    quotes_duration: ['p(95)<1000'],
    failed_checks: ['count<5'],
  },
};

export default function () {
  group('homepage', () => {
    const res = http.get('https://quickpizza.grafana.com');
    const ok = check(res, { 'homepage 200': (r) => r.status === 200 });
    if (!ok) failedChecks.add(1);
  });

  group('quotes api', () => {
    const res = http.get('https://quickpizza.grafana.com/api/quotes');
    quotesDuration.add(res.timings.duration);
    const ok = check(res, { 'quotes 200': (r) => r.status === 200 });
    if (!ok) failedChecks.add(1);
  });

  sleep(1);
}
