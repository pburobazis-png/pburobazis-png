/*
# Add calculator fields to contact_requests

1. Modified Tables
- `contact_requests`
  - `service_type` (text, nullable) — выбранный в калькуляторе вид услуг (например «Проектирование»).
  - `object_type` (text, nullable) — тип объекта (жилой, общественный, промышленный, памятник ОКН).
  - `area_sqm` (integer, nullable) — площадь объекта из калькулятора, м².
  - `stages` (text, nullable) — выбранные этапы работ (перечень через запятую).
  - `estimate_min` (bigint, nullable) — нижняя граница предварительной оценки, руб.
  - `estimate_max` (bigint, nullable) — верхняя граница предварительной оценки, руб.
2. Security
- No policy changes: existing insert-only RLS for anon, authenticated stays.
- Existing table-level INSERT grant already covers the new columns.
*/

ALTER TABLE contact_requests
  ADD COLUMN IF NOT EXISTS service_type text,
  ADD COLUMN IF NOT EXISTS object_type text,
  ADD COLUMN IF NOT EXISTS area_sqm integer,
  ADD COLUMN IF NOT EXISTS stages text,
  ADD COLUMN IF NOT EXISTS estimate_min bigint,
  ADD COLUMN IF NOT EXISTS estimate_max bigint;
