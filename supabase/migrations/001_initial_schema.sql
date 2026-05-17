-- ============================================================
-- Pádel Park Gran Jardín — Schema inicial
-- Ejecutar en Supabase SQL Editor
-- ============================================================

-- -----------------------------------------------
-- Perfiles (extiende auth.users)
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name   TEXT,
  phone       TEXT,
  avatar_url  TEXT,
  role        TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------
-- Canchas
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS courts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  description TEXT,
  status      TEXT NOT NULL DEFAULT 'available'
              CHECK (status IN ('available', 'occupied', 'maintenance')),
  image_url   TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------
-- Reservas
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS reservations (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  court_id    UUID NOT NULL REFERENCES courts(id),
  date        DATE NOT NULL,
  start_time  TIME NOT NULL,
  end_time    TIME NOT NULL,
  status      TEXT NOT NULL DEFAULT 'confirmed'
              CHECK (status IN ('confirmed', 'cancelled', 'completed')),
  notes       TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(court_id, date, start_time)
);

-- -----------------------------------------------
-- Horarios bloqueados
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS blocked_slots (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  court_id    UUID REFERENCES courts(id) ON DELETE CASCADE,
  date        DATE NOT NULL,
  start_time  TIME NOT NULL,
  end_time    TIME NOT NULL,
  reason      TEXT,
  created_by  UUID REFERENCES profiles(id),
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------
-- Cuentas de lealtad (una por usuario)
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS loyalty_accounts (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  points          INT NOT NULL DEFAULT 0,
  level           TEXT NOT NULL DEFAULT 'bronze'
                  CHECK (level IN ('bronze', 'silver', 'gold', 'platinum')),
  total_checkins  INT NOT NULL DEFAULT 0,
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------
-- Transacciones de puntos (ledger append-only)
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS points_transactions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  points          INT NOT NULL,
  reason          TEXT NOT NULL, -- 'checkin' | 'reservation' | 'reward_redeem' | 'manual'
  reservation_id  UUID REFERENCES reservations(id) ON DELETE SET NULL,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------
-- Check-ins (escaneos de QR por admin)
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS check_ins (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  scanned_by      UUID REFERENCES profiles(id),
  reservation_id  UUID REFERENCES reservations(id) ON DELETE SET NULL,
  points_awarded  INT NOT NULL DEFAULT 100,
  scanned_at      TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------
-- Recompensas
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS rewards (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title            TEXT NOT NULL,
  description      TEXT,
  points_cost      INT NOT NULL,
  discount_percent INT,
  is_active        BOOLEAN DEFAULT TRUE,
  image_url        TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------
-- Canjes de recompensas
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS reward_redemptions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  reward_id   UUID NOT NULL REFERENCES rewards(id),
  status      TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'used', 'expired')),
  code        TEXT UNIQUE DEFAULT gen_random_uuid()::text,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  expires_at  TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '30 days')
);

-- -----------------------------------------------
-- Promociones / Flyers
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS promotions (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  description  TEXT,
  image_url    TEXT,
  is_published BOOLEAN DEFAULT FALSE,
  starts_at    TIMESTAMPTZ,
  ends_at      TIMESTAMPTZ,
  created_by   UUID REFERENCES profiles(id),
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------
-- Eventos / Torneos
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS events (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title            TEXT NOT NULL,
  description      TEXT,
  event_date       TIMESTAMPTZ NOT NULL,
  image_url        TEXT,
  registration_url TEXT,
  is_published     BOOLEAN DEFAULT FALSE,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------
-- Galería de imágenes
-- -----------------------------------------------
CREATE TABLE IF NOT EXISTS gallery_images (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url          TEXT NOT NULL,
  caption      TEXT,
  sort_order   INT DEFAULT 0,
  uploaded_by  UUID REFERENCES profiles(id),
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TRIGGERS
-- ============================================================

-- Crear perfil y cuenta de lealtad al registrarse
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO loyalty_accounts (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Actualizar nivel de lealtad automáticamente
CREATE OR REPLACE FUNCTION update_loyalty_level()
RETURNS TRIGGER AS $$
BEGIN
  NEW.level = CASE
    WHEN NEW.points >= 5000 THEN 'platinum'
    WHEN NEW.points >= 2000 THEN 'gold'
    WHEN NEW.points >= 500  THEN 'silver'
    ELSE 'bronze'
  END;
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS loyalty_level_trigger ON loyalty_accounts;
CREATE TRIGGER loyalty_level_trigger
  BEFORE UPDATE ON loyalty_accounts
  FOR EACH ROW EXECUTE FUNCTION update_loyalty_level();

-- ============================================================
-- HELPER FUNCTIONS para RLS
-- ============================================================

CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE courts ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE loyalty_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE points_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE check_ins ENABLE ROW LEVEL SECURITY;
ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE reward_redemptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE promotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "profiles_select_own" ON profiles FOR SELECT TO authenticated USING (auth.uid() = id OR is_admin());
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Courts (public read)
CREATE POLICY "courts_select_all" ON courts FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "courts_admin_all"  ON courts FOR ALL TO authenticated USING (is_admin());

-- Reservations
CREATE POLICY "reservations_select_own" ON reservations FOR SELECT TO authenticated USING (auth.uid() = user_id OR is_admin());
CREATE POLICY "reservations_insert_own" ON reservations FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "reservations_update_own" ON reservations FOR UPDATE TO authenticated USING (auth.uid() = user_id OR is_admin());
CREATE POLICY "reservations_admin_delete" ON reservations FOR DELETE TO authenticated USING (is_admin());

-- Blocked slots (admin only write, public read)
CREATE POLICY "blocked_slots_select" ON blocked_slots FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "blocked_slots_admin"  ON blocked_slots FOR ALL TO authenticated USING (is_admin());

-- Loyalty accounts
CREATE POLICY "loyalty_select_own" ON loyalty_accounts FOR SELECT TO authenticated USING (auth.uid() = user_id OR is_admin());
CREATE POLICY "loyalty_update_service" ON loyalty_accounts FOR UPDATE TO authenticated USING (is_admin());

-- Points transactions
CREATE POLICY "points_select_own" ON points_transactions FOR SELECT TO authenticated USING (auth.uid() = user_id OR is_admin());
CREATE POLICY "points_insert_admin" ON points_transactions FOR INSERT TO authenticated WITH CHECK (is_admin());

-- Check-ins
CREATE POLICY "checkins_select_own" ON check_ins FOR SELECT TO authenticated USING (auth.uid() = user_id OR is_admin());
CREATE POLICY "checkins_insert_admin" ON check_ins FOR INSERT TO authenticated WITH CHECK (is_admin());

-- Rewards (public read)
CREATE POLICY "rewards_select_active" ON rewards FOR SELECT TO anon, authenticated USING (is_active = true OR is_admin());
CREATE POLICY "rewards_admin_all"     ON rewards FOR ALL TO authenticated USING (is_admin());

-- Reward redemptions
CREATE POLICY "redemptions_select_own" ON reward_redemptions FOR SELECT TO authenticated USING (auth.uid() = user_id OR is_admin());
CREATE POLICY "redemptions_insert_own" ON reward_redemptions FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

-- Promotions (public read if published)
CREATE POLICY "promotions_select_published" ON promotions FOR SELECT TO anon, authenticated USING (is_published = true OR is_admin());
CREATE POLICY "promotions_admin_all"        ON promotions FOR ALL TO authenticated USING (is_admin());

-- Events (public read if published)
CREATE POLICY "events_select_published" ON events FOR SELECT TO anon, authenticated USING (is_published = true OR is_admin());
CREATE POLICY "events_admin_all"        ON events FOR ALL TO authenticated USING (is_admin());

-- Gallery (public read)
CREATE POLICY "gallery_select_all"  ON gallery_images FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "gallery_admin_all"   ON gallery_images FOR ALL TO authenticated USING (is_admin());

-- ============================================================
-- DATOS INICIALES
-- ============================================================

INSERT INTO courts (name, description) VALUES
  ('Cancha 1', 'Cancha principal con césped sintético profesional y iluminación LED'),
  ('Cancha 2', 'Cancha con vidrios panorámicos e iluminación de alta intensidad'),
  ('Cancha 3', 'Cancha con vista al jardín, ideal para principiantes')
ON CONFLICT DO NOTHING;

INSERT INTO rewards (title, description, points_cost, discount_percent) VALUES
  ('1 hora gratis en cancha', 'Disfruta una hora de pádel sin costo', 500, null),
  ('20% descuento en membresía', '20% de descuento en tu próxima membresía mensual', 800, 20),
  ('Kit de pádel básico', 'Pelotas y overgrip de regalo', 1500, null),
  ('Inscripción a torneo gratis', 'Participa gratis en el próximo torneo', 2000, null),
  ('5 horas de cancha', 'Paquete de 5 horas para usar cuando quieras', 2500, null)
ON CONFLICT DO NOTHING;
