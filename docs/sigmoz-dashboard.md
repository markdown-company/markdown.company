# SigNoz Dashboard Specification

## Overview

Dashboard for tracking website usage and feedback on Markdown.company.

**Service Name**: `markdown-company-site`

---

## Span Attributes Reference

| Attribute | Type | Description |
|-----------|------|-------------|
| `session.id` | string | Anonymous session identifier |
| `user.id` | string | Same as session.id (anonymous) |
| `page.path` | string | Page URL path |
| `page.type` | string | Navigation type (navigate, reload, back_forward) |
| `page.duration_ms` | number | Page load time in milliseconds |
| `feedback.type` | string | "star_rating" or "something_missing" |
| `feedback.rating` | number | 1-5 rating |
| `feedback.page` | string | Page URL where feedback was submitted |
| `feedback.reason` | string | User's explanation (for ratings < 4) |
| `feedback.email` | string | Optional contact email |

---

## Metrics to Create

### 1. Page Views (Total)
```
Metric: Count of spans
Filter: span.name = "page_load"
Panel Type: Line chart
```

### 2. Unique Sessions
```
Metric: Count(distinct session.id)
Filter: span.name = "page_load"
Panel Type: Single value
```

### 3. Page Views Over Time
```
Metric: Count of spans
Filter: span.name = "page_load"
Group by: interval (1 hour)
Panel Type: Line chart
Time range: Last 24 hours
```

### 4. Top Pages
```
Metric: Count of spans
Filter: span.name = "page_load"
Group by: page.path
Panel Type: Table or Bar chart
Limit: Top 10
```

### 5. Average Page Load Time
```
Metric: Avg(page.duration_ms)
Filter: span.name = "page_load"
Panel Type: Line chart
```

### 6. Page Load Time (p50, p95, p99)
```
Metric: Quantile(page.duration_ms, 0.5), Quantile(page.duration_ms, 0.95), Quantile(page.duration_ms, 0.99)
Filter: span.name = "page_load"
Panel Type: Line chart (multi-series)
```

---

## Feedback Metrics

### 7. Feedback Submissions (Total)
```
Metric: Count of spans
Filter: span.name = "feedback.submit"
Panel Type: Single value
```

### 8. Feedback Over Time
```
Metric: Count of spans
Filter: span.name = "feedback.submit"
Group by: interval (1 day)
Panel Type: Line chart
Time range: Last 7 days
```

### 9. Feedback by Rating
```
Metric: Count of spans
Filter: span.name = "feedback.submit"
Group by: feedback.rating
Panel Type: Bar chart (horizontal)
```

### 10. Feedback by Type
```
Metric: Count of spans
Filter: span.name = "feedback.submit"
Group by: feedback.type
Panel Type: Pie chart
```

### 11. Feedback Volume by Page
```
Metric: Count of spans
Filter: span.name = "feedback.submit"
Group by: feedback.page
Panel Type: Table
Limit: Top 10
```

### 12. Average Rating
```
Metric: Avg(feedback.rating)
Filter: span.name = "feedback.submit"
Panel Type: Single value
```

---

## Dashboard Layout

```
┌─────────────────────────────────────────────────────────────────┐
│  Page Views: XXX    │  Unique Sessions: XXX  │  Avg Load: XXX  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Page Views Over Time (Line Chart)                             │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Top Pages (Bar Chart)          │  Avg Load Time p50/p95/p99  │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Feedback Submissions: XXX    │    Average Rating: X.X         │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Feedback Over Time (Line Chart)                                │
│                                                                 │
├──────────────────────────────┬──────────────────────────────────┤
│                              │                                  │
│  Feedback by Rating         │  Feedback by Type                 │
│  (Bar Chart)                 │  (Pie Chart)                    │
│                              │                                  │
└──────────────────────────────┴──────────────────────────────────┘
```

---

## Query Examples (SigNoz PromQL)

### Page Views
```promql
sum(rate(signoz_span_duration_milliseconds_bucket{service_name="markdown-company-site", span_name="page_load"}[5m]))
```

### Unique Sessions (approximate)
```promql
count(distinct(signoz_span_duration_milliseconds_bucket{service_name="markdown-company-site", span_name="page_load"}[24h] without (span_name)))
```

### Top Pages
```promql
topk(10, sum by (page_path) (rate(signoz_span_duration_milliseconds_bucket{service_name="markdown-company-site", span_name="page_load"}[24h])))
```

### Feedback Count
```promql
sum(rate(signoz_span_duration_milliseconds_bucket{service_name="markdown-company-site", span_name="feedback.submit"}[24h]))
```

### Average Rating
```promql
avg(feedback_rating{service_name="markdown-company-site"})
```

> **Note**: SigNoz UI may have different query builder options. Use the Metrics section above as a guide for building queries visually.

---

## Next Steps

1. Open SigNoz dashboard
2. Create new dashboard: "Markdown.company - Website Analytics"
3. Add panels using the metrics above
4. Set appropriate time ranges (default: Last 24 hours)
5. Save dashboard

---

## Future Enhancements

- Error rate tracking (filter for error spans)
- Session duration (time between first and last page_load)
- User flow analysis (sequence of pages per session)
- Conversion tracking (page_path → feedback.submit)
