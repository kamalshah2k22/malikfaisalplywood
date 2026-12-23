-- PROVISIONAL category structure — NOT confirmed by Malik Faisal Plywood.
-- These are common plywood-industry categories used as a starting structure only.
-- Descriptions describe each panel type in general terms (no claims about the
-- business). Delete or rename any category the business does not supply
-- before going live. No products are seeded: real products, grades and
-- specifications must come from the business owner via the admin panel.

insert into public.product_categories (name, slug, description, sort_order) values
  ('Commercial Plywood', 'commercial-plywood',
   'General-purpose plywood for interior furniture, cabinetry, partitions and panelling, where the panel will be laminated, veneered or painted.', 10),
  ('Shuttering Plywood', 'shuttering-plywood',
   'Construction-grade panels used as formwork for casting concrete slabs, columns and walls on site.', 20),
  ('Marine & Water Resistant Plywood', 'marine-plywood',
   'Plywood with moisture resistant bonding for kitchens, bathrooms and other humid areas. Ask us which grade suits your job.', 30),
  ('Flexible Plywood', 'flexible-plywood',
   'Thin, bendable plywood for curved furniture, columns, counters and architectural details.', 40),
  ('Block Board & Particle Board', 'block-board',
   'Solid-core and particle-core boards for doors, shelving, tables and long-span furniture components.', 50),
  ('Veneers', 'veneers',
   'Thin decorative wood sheets for finishing furniture, doors and wall panelling with a natural grain surface.', 60)
on conflict (slug) do nothing;
