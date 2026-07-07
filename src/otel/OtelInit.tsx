import { useEffect } from 'react';
import { trace } from '@opentelemetry/api';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { registerInstrumentations } from '@opentelemetry/instrumentation';
import { FetchInstrumentation } from '@opentelemetry/instrumentation-fetch';
import { XMLHttpRequestInstrumentation } from '@opentelemetry/instrumentation-xml-http-request';
import { BatchSpanProcessor, WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { resourceFromAttributes } from '@opentelemetry/resources';

let initialized = false;

// Session ID for anonymous user tracking
function getOrCreateSessionId(): string {
  const key = 'otel_session_id';
  let sessionId = sessionStorage.getItem(key);
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem(key, sessionId);
  }
  return sessionId;
}

// Export tracer for custom spans in other components
export const tracer = trace.getTracer('markdown-company-site');

export function getSessionId(): string {
  return getOrCreateSessionId();
}

export default function OtelInit() {
  useEffect(() => {
    const endpoint = import.meta.env.PUBLIC_OTEL_EXPORTER_OTLP_TRACES_ENDPOINT;
    if (!endpoint || initialized) {
      return;
    }

    const exporter = new OTLPTraceExporter({ url: endpoint });
    const sessionId = getOrCreateSessionId();
    const provider = new WebTracerProvider({
      resource: resourceFromAttributes({
        'session.id': sessionId,
        'user.id': sessionId, // anonymous until auth added
      }),
      spanProcessors: [new BatchSpanProcessor(exporter)],
    });

    provider.register();
    registerInstrumentations({
      instrumentations: [
        new FetchInstrumentation({ propagateTraceHeaderCorsUrls: [/.*/] }),
        new XMLHttpRequestInstrumentation({ propagateTraceHeaderCorsUrls: [/.*/] }),
      ],
    });

    const navigationEntry = window.performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const span = tracer.startSpan('page_load', {
      attributes: {
        'session.id': sessionId,
        'page.path': window.location.pathname,
        'page.type': navigationEntry?.type ?? 'navigate',
        'page.duration_ms': navigationEntry?.duration ?? 0,
      },
    });
    span.end();

    initialized = true;
  }, []);

  return null;
}
