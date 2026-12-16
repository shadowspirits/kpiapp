  -- Insert Excel KPI data (Jan to Aug 2026) into kpi_monthly_entries
  -- Columns: kpi_id, period_month, numerator_value, denominator_value, calculated_score

  USE kpi_master;

  -- ---------------- Dispatch ----------------
  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('DIS-01', '2026-01',  988,   1648, 59.95),
    ('DIS-01', '2026-02',  70.08, 100,  70.08),
    ('DIS-01', '2026-03',  819,   1514, 54.10),
    ('DIS-01', '2026-04',  699,   1326, 52.71),
    ('DIS-01', '2026-05',  450,   600,  75.00),
    ('DIS-01', '2026-06',  856,   1633, 52.42),
    ('DIS-01', '2026-07',  704,   1534, 45.89),
    ('DIS-01', '2026-08',  1075,  1784, 60.26);

  -- ---------------- QMS ----------------
  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('QMS-01', '2026-01', 15,  19,  78.95),
    ('QMS-01', '2026-02', 1,   1,   100.00),
    ('QMS-01', '2026-03', 1,   1,   100.00),
    ('QMS-01', '2026-04', 100, 100, 100.00),
    ('QMS-01', '2026-05', 100, 100, 100.00),
    ('QMS-01', '2026-06', 100, 100, 100.00),
    ('QMS-01', '2026-07', 100, 100, 100.00),
    ('QMS-01', '2026-08', 5,   6,   83.33);

  -- ---------------- Purchase ----------------
  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('PUR-01', '2026-01', 90,  100, 90.00),
    ('PUR-01', '2026-02', 100, 100, 100.00),
    ('PUR-01', '2026-03', 100, 100, 100.00),
    ('PUR-01', '2026-04', 100, 100, 100.00),
    ('PUR-01', '2026-05', 100, 100, 100.00),
    ('PUR-01', '2026-06', 101, 101, 100.00),
    ('PUR-01', '2026-07', 95,  98,  96.94),
    ('PUR-01', '2026-08', 103, 106, 97.17);

  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('PUR-02', '2026-01', 100, 100, 100.00),
    ('PUR-02', '2026-02', 100, 100, 100.00),
    ('PUR-02', '2026-03', 100, 100, 100.00),
    ('PUR-02', '2026-04', 100, 100, 100.00),
    ('PUR-02', '2026-05', 100, 100, 100.00),
    ('PUR-02', '2026-06', 184, 184, 100.00),
    ('PUR-02', '2026-07', 164, 169, 97.04),
    ('PUR-02', '2026-08', 166, 175, 94.86);

  -- ---------------- Development ----------------
  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('DEV-01', '2026-01', 11, 13, 84.62),
    ('DEV-01', '2026-02', 1,  1,  100.00),
    ('DEV-01', '2026-03', 13, 19, 68.42),
    ('DEV-01', '2026-04', 13, 16, 81.25),
    ('DEV-01', '2026-05', 11, 17, 64.71),
    ('DEV-01', '2026-06', 24, 26, 92.31),
    ('DEV-01', '2026-07', 23, 33, 69.70),
    ('DEV-01', '2026-08', 10, 18, 55.56);

  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('DEV-02', '2026-01', 11, 11, 100.00),
    ('DEV-02', '2026-02', 1,  1,  100.00),
    ('DEV-02', '2026-03', 12, 19, 63.16),
    ('DEV-02', '2026-04', 12, 16, 75.00),
    ('DEV-02', '2026-05', 11, 17, 64.71),
    ('DEV-02', '2026-06', 26, 26, 100.00),
    ('DEV-02', '2026-07', 31, 33, 93.94),
    ('DEV-02', '2026-08', 15, 18, 83.33);

  -- ---------------- Production ----------------
  -- PROD-01 (OEE): Excel has no denominator, so 100 is used (score = OEE %)
  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('PROD-01', '2026-01', 69.37, 100, 69.37),
    ('PROD-01', '2026-02', 69.00, 100, 69.00),
    ('PROD-01', '2026-03', 66.00, 100, 66.00),
    ('PROD-01', '2026-04', 72.72, 100, 72.72),
    ('PROD-01', '2026-05', 65.00, 100, 65.00),
    ('PROD-01', '2026-06', 71.87, 100, 71.87),
    ('PROD-01', '2026-07', 72.00, 100, 72.00),
    ('PROD-01', '2026-08', 70.15, 100, 70.15);

  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('PROD-02', '2026-01', 156507, 213726, 73.23),
    ('PROD-02', '2026-02', 126123, 170016, 74.18),
    ('PROD-02', '2026-03', 116999, 169775, 68.91),
    ('PROD-02', '2026-04', 184190, 242652, 75.91),
    ('PROD-02', '2026-05', 175841, 231426, 75.98),
    ('PROD-02', '2026-06', 172345, 229488, 75.10),
    ('PROD-02', '2026-07', 228381, 298374, 76.54),
    ('PROD-02', '2026-08', 228465, 308598, 74.03);

  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('PROD-03', '2026-01', 21626, 22500, 96.12),
    ('PROD-03', '2026-02', 17212, 18155, 94.81),
    ('PROD-03', '2026-03', 18392, 19063, 96.48),
    ('PROD-03', '2026-04', 19343, 20166, 95.92),
    ('PROD-03', '2026-05', 20266, 23957, 84.59),
    ('PROD-03', '2026-06', 21208, 22147, 95.76),
    ('PROD-03', '2026-07', 32764, 36607, 89.50),
    ('PROD-03', '2026-08', 30816, 35264, 87.39);

  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('PROD-04', '2026-01', 20616, 20626, 99.95),
    ('PROD-04', '2026-02', 17198, 17212, 99.92),
    ('PROD-04', '2026-03', 18385, 18392, 99.96),
    ('PROD-04', '2026-04', 19323, 19343, 99.90),
    ('PROD-04', '2026-05', 20214, 20264, 99.75),
    ('PROD-04', '2026-06', 22147, 22172, 99.89),
    ('PROD-04', '2026-07', 32751, 32764, 99.96),
    ('PROD-04', '2026-08', 30816, 30837, 99.93);

  -- ---------------- Maintenance ----------------
  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('MNT-01', '2026-01', 4.5,  3, 1.50),
    ('MNT-01', '2026-02', 12,   3, 4.00),
    ('MNT-01', '2026-03', 0,    0, 0.00),
    ('MNT-01', '2026-04', 18.3, 4, 4.58),
    ('MNT-01', '2026-05', 5,    3, 1.67),
    ('MNT-01', '2026-06', 6.5,  3, 2.17),
    ('MNT-01', '2026-07', 8,    5, 1.60),
    ('MNT-01', '2026-08', 17.5, 3, 5.83);

  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('MNT-02', '2026-01', 75, 77, 97.40),
    ('MNT-02', '2026-02', 72, 73, 98.63),
    ('MNT-02', '2026-03', 75, 77, 97.40),
    ('MNT-02', '2026-04', 75, 76, 98.68),
    ('MNT-02', '2026-05', 80, 82, 97.56),
    ('MNT-02', '2026-06', 56, 76, 73.68),
    ('MNT-02', '2026-07', 73, 75, 97.33),
    ('MNT-02', '2026-08', 57, 77, 74.03);

  -- ---------------- Quality ----------------
  -- QA-01: June rejection (1563) was worked out from the score 1289.41, please check
  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('QA-01', '2026-01', 5761, 1063265, 5418.22),
    ('QA-01', '2026-02', 6514, 1000562, 6510.34),
    ('QA-01', '2026-03', 5573, 987224,  5645.12),
    ('QA-01', '2026-04', 1388, 1009432, 1375.03),
    ('QA-01', '2026-05', 1970, 1150878, 1711.74),
    ('QA-01', '2026-06', 1563, 1212186, 1289.41),
    ('QA-01', '2026-07', 2127, 1095395, 1941.77),
    ('QA-01', '2026-08', 1858, 1163006, 1597.58);

  -- QA-02: Jan, Feb, May skipped (0 / 0 in Excel, no production)
  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('QA-02', '2026-03', 748, 361592,  2068.63),
    ('QA-02', '2026-04', 711, 1085624, 654.92),
    ('QA-02', '2026-06', 537, 1085624, 494.65),
    ('QA-02', '2026-07', 307, 155487,  1974.44),
    ('QA-02', '2026-08', 355, 436808,  812.73);

  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('QA-03', '2026-01', 60,   383127,  156.61),
    ('QA-03', '2026-02', 1111, 1103297, 1006.98),
    ('QA-03', '2026-03', 130,  1123456, 115.71),
    ('QA-03', '2026-04', 274,  1045378, 262.11),
    ('QA-03', '2026-05', 60,   383127,  156.61),
    ('QA-03', '2026-06', 221,  138562,  1594.95),
    ('QA-03', '2026-07', 817,  148083,  5517.18),
    ('QA-03', '2026-08', 17,   414967,  40.97);

  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('QA-04', '2026-01', 5,  5,  100.00),
    ('QA-04', '2026-02', 8,  8,  100.00),
    ('QA-04', '2026-03', 3,  3,  100.00),
    ('QA-04', '2026-04', 4,  4,  100.00),
    ('QA-04', '2026-05', 14, 14, 100.00),
    ('QA-04', '2026-06', 67, 67, 100.00),
    ('QA-04', '2026-07', 5,  5,  100.00),
    ('QA-04', '2026-08', 1,  1,  100.00);

  -- QA-05: July skipped (blank in Excel)
  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('QA-05', '2026-01', 312000,  40252458, 0.78),
    ('QA-05', '2026-02', 385960,  40152000, 0.96),
    ('QA-05', '2026-03', 917726,  38029565, 2.41),
    ('QA-05', '2026-04', 686350,  47040634, 1.46),
    ('QA-05', '2026-05', 305083,  46266898, 0.66),
    ('QA-05', '2026-06', 476534,  50349183, 0.95),
    ('QA-05', '2026-08', 1082706, 75887157, 1.43);

  -- ---------------- Sales ----------------
  -- SAL-01: denominator is the sale target 48000000
  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('SAL-01', '2026-01', 0,           48000000, 0.00),
    ('SAL-01', '2026-02', 0,           48000000, 0.00),
    ('SAL-01', '2026-03', 38029565,    48000000, 79.23),
    ('SAL-01', '2026-04', 47040634,    48000000, 98.00),
    ('SAL-01', '2026-05', 46266898.71, 48000000, 96.39),
    ('SAL-01', '2026-06', 50349183.83, 48000000, 104.89),
    ('SAL-01', '2026-07', 52041873.98, 48000000, 108.42),
    ('SAL-01', '2026-08', 65643426.02, 48000000, 136.76);

  INSERT INTO kpi_monthly_entries
    (kpi_id, period_month, numerator_value, denominator_value, calculated_score)
  VALUES
    ('SAL-02', '2026-01', 1184, 3948, 29.99),
    ('SAL-02', '2026-02', 1268, 3911, 32.42),
    ('SAL-02', '2026-03', 1228, 3700, 33.19),
    ('SAL-02', '2026-04', 1801, 3969, 45.38),
    ('SAL-02', '2026-05', 1912, 4121, 46.40),
    ('SAL-02', '2026-06', 1661, 4511, 36.82),
    ('SAL-02', '2026-07', 1744, 4844, 36.00),
    ('SAL-02', '2026-08', 1814, 4310, 42.09);
