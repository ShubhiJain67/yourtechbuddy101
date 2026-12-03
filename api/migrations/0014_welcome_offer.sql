-- Which offer a purchase used ('welcome' = bought within the first minutes after signing up). Coupon codes stay in coupon_code.
ALTER TABLE purchases ADD COLUMN offer TEXT;
