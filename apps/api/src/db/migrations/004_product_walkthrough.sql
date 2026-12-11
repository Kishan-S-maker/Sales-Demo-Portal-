ALTER TABLE products
  ADD COLUMN IF NOT EXISTS how_to_use_access_url TEXT,
  ADD COLUMN IF NOT EXISTS how_to_use_prerequisites TEXT;

CREATE TABLE IF NOT EXISTS product_walkthrough_steps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  image_path TEXT,
  tip TEXT,
  role VARCHAR(120),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_product_walkthrough_steps_order
  ON product_walkthrough_steps (product_id, display_order);
