/**
 * Google Analytics 4 (GA4) Tracker & Telemetry System
 * Supports live gtag.js injection & structured in-app telemetry dispatch.
 */

export interface AnalyticsEvent {
  id: string;
  eventName: string;
  category: string;
  label?: string;
  value?: number;
  params?: Record<string, any>;
  timestamp: string;
}

// In-memory event log for live dev/user inspection
const eventBuffer: AnalyticsEvent[] = [];
const listeners: Array<(event: AnalyticsEvent) => void> = [];

export function trackEvent(
  eventName: string,
  category: string,
  label?: string,
  value?: number,
  params?: Record<string, any>
) {
  const event: AnalyticsEvent = {
    id: 'evt_' + Math.random().toString(36).substr(2, 9),
    eventName,
    category,
    label,
    value,
    params,
    timestamp: new Date().toLocaleTimeString(),
  };

  eventBuffer.unshift(event);
  if (eventBuffer.length > 50) eventBuffer.pop();

  // If window.gtag exists (production GA4)
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, {
      event_category: category,
      event_label: label,
      value: value,
      ...params,
    });
  }

  // Notify listeners
  listeners.forEach(fn => fn(event));

  // Console log in development
  if (import.meta.env.DEV) {
    console.log(`[GA4 Track] ${eventName} (${category}):`, { label, value, ...params });
  }
}

export function trackPageView(pathname: string, title?: string) {
  trackEvent('page_view', 'Navigation', pathname, undefined, {
    page_location: window.location.href,
    page_title: title || document.title,
  });
}

export function trackCTAClick(ctaName: string, location: string) {
  trackEvent('cta_click', 'Conversion', ctaName, undefined, { cta_location: location });
}

export function trackDemoBooking(data: { name: string; email: string; organization?: string }) {
  trackEvent('demo_booking_submitted', 'Lead', data.email, undefined, {
    org: data.organization || 'Individual',
  });
}

export function trackFAQExpand(question: string) {
  trackEvent('faq_expanded', 'Engagement', question);
}

export function subscribeToAnalytics(listener: (event: AnalyticsEvent) => void) {
  listeners.push(listener);
  return () => {
    const idx = listeners.indexOf(listener);
    if (idx !== -1) listeners.splice(idx, 1);
  };
}

export function getRecentEvents(): AnalyticsEvent[] {
  return [...eventBuffer];
}
