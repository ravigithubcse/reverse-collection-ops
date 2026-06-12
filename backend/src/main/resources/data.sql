-- ============================================================
-- REVERSE Collection Ops - Sample Data (H2 compatible)
-- ============================================================

-- BOOKINGS (20 records, mix of statuses and priorities)
INSERT INTO bookings (customer_name, phone_number, email, address, collection_type, estimated_package_count, preferred_collection_date, notes, status, priority, created_at, updated_at)
VALUES
('Aarav Sharma',     '+91-9876543210', 'aarav@example.com',   '12 MG Road, Bengaluru 560001',          'HOUSEHOLD',       45,  '2026-06-20', 'Please call before arriving',    'PENDING',   'NORMAL', NOW() - INTERVAL '20' DAY, NOW() - INTERVAL '20' DAY),
('Priya Nair',       '+91-9845012345', 'priya@example.com',   '5th Block, Koramangala, Bengaluru',      'APARTMENT',       80,  '2026-06-21', 'Gate code: 1234',               'PENDING',   'NORMAL', NOW() - INTERVAL '18' DAY, NOW() - INTERVAL '18' DAY),
('Rohan Mehta',      '+91-9900123456', 'rohan@example.com',   'Whitefield, Bengaluru 560066',           'OFFICE',          120, '2026-06-18', 'Loading dock at rear entrance', 'ASSIGNED',  'HIGH',   NOW() - INTERVAL '15' DAY, NOW() - INTERVAL '15' DAY),
('Sneha Iyer',       '+91-9012345678', 'sneha@example.com',   'HSR Layout, Bengaluru 560102',           'RETAIL_STORE',    60,  '2026-06-22', NULL,                            'PENDING',   'NORMAL', NOW() - INTERVAL '14' DAY, NOW() - INTERVAL '14' DAY),
('Kiran Reddy',      '+91-8123456789', 'kiran@example.com',   'Indiranagar, Bengaluru 560038',          'RESTAURANT_CAFE', 150, '2026-06-17', 'Large quantity, need big van',  'COLLECTED', 'HIGH',   NOW() - INTERVAL '12' DAY, NOW() - INTERVAL '12' DAY),
('Anjali Singh',     '+91-7890123456', 'anjali@example.com',  'Malleshwaram, Bengaluru 560003',         'HOUSEHOLD',       30,  '2026-06-23', 'Ring doorbell twice',           'PENDING',   'NORMAL', NOW() - INTERVAL '11' DAY, NOW() - INTERVAL '11' DAY),
('Vikram Patel',     '+91-9234567890', 'vikram@example.com',  'Jayanagar, Bengaluru 560041',            'APARTMENT',       200, '2026-06-16', 'Entire building collection',    'ASSIGNED',  'HIGH',   NOW() - INTERVAL '10' DAY, NOW() - INTERVAL '10' DAY),
('Deepa Krishnan',   '+91-8345678901', 'deepa@example.com',   'Electronic City, Bengaluru 560100',      'OFFICE',          95,  '2026-06-24', 'Contact security at gate',      'PENDING',   'NORMAL', NOW() - INTERVAL '9'  DAY, NOW() - INTERVAL '9'  DAY),
('Amit Verma',       '+91-7456789012', 'amit@example.com',    'BTM Layout, Bengaluru 560076',           'RETAIL_STORE',    110, '2026-06-19', 'Back of store entrance',        'COLLECTED', 'HIGH',   NOW() - INTERVAL '8'  DAY, NOW() - INTERVAL '8'  DAY),
('Meera Pillai',     '+91-9567890123', 'meera@example.com',   'Rajajinagar, Bengaluru 560010',          'RESTAURANT_CAFE', 75,  '2026-06-25', NULL,                            'CANCELLED', 'NORMAL', NOW() - INTERVAL '7'  DAY, NOW() - INTERVAL '7'  DAY),
('Suresh Kumar',     '+91-8678901234', 'suresh@example.com',  'Basavanagudi, Bengaluru 560004',         'HOUSEHOLD',       50,  '2026-06-26', 'Weekend only pickup',           'PENDING',   'NORMAL', NOW() - INTERVAL '6'  DAY, NOW() - INTERVAL '6'  DAY),
('Kavitha Rao',      '+91-7789012345', 'kavitha@example.com', 'Yelahanka, Bengaluru 560064',            'APARTMENT',       130, '2026-06-20', 'New building, 3rd floor',       'ASSIGNED',  'HIGH',   NOW() - INTERVAL '5'  DAY, NOW() - INTERVAL '5'  DAY),
('Rajesh Gupta',     '+91-9890123456', 'rajesh@example.com',  'Hebbal, Bengaluru 560024',               'OFFICE',          88,  '2026-06-27', 'Large office 4 floors',         'PENDING',   'NORMAL', NOW() - INTERVAL '4'  DAY, NOW() - INTERVAL '4'  DAY),
('Pooja Desai',      '+91-8901234567', 'pooja@example.com',   'Marathahalli, Bengaluru 560037',         'RETAIL_STORE',    160, '2026-06-21', 'Warehouse at basement',         'COLLECTED', 'HIGH',   NOW() - INTERVAL '3'  DAY, NOW() - INTERVAL '3'  DAY),
('Natasha Fernandes','+91-7012345678', 'natasha@example.com', 'Cunningham Road, Bengaluru 560052',      'RESTAURANT_CAFE', 40,  '2026-06-28', NULL,                            'PENDING',   'NORMAL', NOW() - INTERVAL '2'  DAY, NOW() - INTERVAL '2'  DAY),
('Peter Green',      '+91-9123456789', 'peter@example.com',   'Richmond Town, Bengaluru 560025',        'HOUSEHOLD',       15,  '2026-06-13', 'Call 30 minutes before',        'PENDING',   'NORMAL', NOW() - INTERVAL '2'  DAY, NOW() - INTERVAL '2'  DAY),
('Quinn Adams',      '+91-8234567890', 'quinn@example.com',   'Frazer Town, Bengaluru 560005',          'APARTMENT',       40,  '2026-06-10', NULL,                            'ASSIGNED',  'NORMAL', NOW() - INTERVAL '1'  DAY, NOW() - INTERVAL '1'  DAY),
('Rachel Baker',     '+91-7345678901', 'rachel@example.com',  'Brigade Road, Bengaluru 560025',         'OFFICE',          175, '2026-06-12', 'Multi-floor office complex',    'ASSIGNED',  'HIGH',   NOW() - INTERVAL '1'  DAY, NOW() - INTERVAL '1'  DAY),
('Sam Carter',       '+91-9456789012', 'sam@example.com',     'Church Street, Bengaluru 560001',        'RETAIL_STORE',    22,  '2026-06-16', NULL,                            'PENDING',   'NORMAL', NOW(),                     NOW()),
('Tina Davis',       '+91-8567890123', 'tina@example.com',    'MG Road, Bengaluru 560001',              'RESTAURANT_CAFE', 105, '2026-06-13', 'Urgent pickup needed',          'PENDING',   'HIGH',   NOW(),                     NOW());

-- ASSIGNMENTS (for ASSIGNED bookings: IDs 3,7,12,17,18)
INSERT INTO booking_assignments (booking_id, agent_name, vehicle_id, assigned_at)
VALUES
(3,  'Ravi Kumar',   'V001', NOW() - INTERVAL '14' DAY),
(7,  'Arjun Singh',  'V002', NOW() - INTERVAL '9'  DAY),
(12, 'Sita Ramesh',  'V003', NOW() - INTERVAL '4'  DAY),
(17, 'Mohan Das',    'V004', NOW() - INTERVAL '1'  DAY),
(18, 'Preethi Raj',  'V001', NOW() - INTERVAL '1'  DAY);

-- ACTIVITIES
-- Booking 1
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(1, 'BOOKING_CREATED', 'Booking created for Aarav Sharma', NOW() - INTERVAL '20' DAY);

-- Booking 2
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(2, 'BOOKING_CREATED', 'Booking created for Priya Nair', NOW() - INTERVAL '18' DAY);

-- Booking 3 (assigned)
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(3, 'BOOKING_CREATED', 'Booking created for Rohan Mehta — HIGH PRIORITY (120 packages)', NOW() - INTERVAL '15' DAY),
(3, 'ASSIGNED', 'Assigned to agent Ravi Kumar | Vehicle: V001', NOW() - INTERVAL '14' DAY);

-- Booking 4
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(4, 'BOOKING_CREATED', 'Booking created for Sneha Iyer', NOW() - INTERVAL '14' DAY);

-- Booking 5 (collected)
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(5, 'BOOKING_CREATED', 'Booking created for Kiran Reddy — HIGH PRIORITY (150 packages)', NOW() - INTERVAL '12' DAY),
(5, 'ASSIGNED', 'Assigned to agent Arjun Singh | Vehicle: V003', NOW() - INTERVAL '11' DAY),
(5, 'COLLECTION_COMPLETED', 'Collection completed successfully', NOW() - INTERVAL '10' DAY);

-- Booking 6
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(6, 'BOOKING_CREATED', 'Booking created for Anjali Singh', NOW() - INTERVAL '11' DAY);

-- Booking 7 (assigned, high priority)
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(7, 'BOOKING_CREATED', 'Booking created for Vikram Patel — HIGH PRIORITY (200 packages)', NOW() - INTERVAL '10' DAY),
(7, 'ASSIGNED', 'Assigned to agent Arjun Singh | Vehicle: V002', NOW() - INTERVAL '9' DAY);

-- Booking 8
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(8, 'BOOKING_CREATED', 'Booking created for Deepa Krishnan', NOW() - INTERVAL '9' DAY);

-- Booking 9 (collected)
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(9, 'BOOKING_CREATED', 'Booking created for Amit Verma — HIGH PRIORITY (110 packages)', NOW() - INTERVAL '8' DAY),
(9, 'ASSIGNED', 'Assigned to agent Sita Ramesh | Vehicle: V002', NOW() - INTERVAL '7' DAY),
(9, 'COLLECTION_COMPLETED', 'Collection completed successfully', NOW() - INTERVAL '6' DAY);

-- Booking 10 (cancelled)
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(10, 'BOOKING_CREATED', 'Booking created for Meera Pillai', NOW() - INTERVAL '7' DAY),
(10, 'BOOKING_CANCELLED', 'Booking cancelled (was: PENDING)', NOW() - INTERVAL '6' DAY);

-- Booking 11
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(11, 'BOOKING_CREATED', 'Booking created for Suresh Kumar', NOW() - INTERVAL '6' DAY);

-- Booking 12 (assigned, high priority)
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(12, 'BOOKING_CREATED', 'Booking created for Kavitha Rao — HIGH PRIORITY (130 packages)', NOW() - INTERVAL '5' DAY),
(12, 'ASSIGNED', 'Assigned to agent Sita Ramesh | Vehicle: V003', NOW() - INTERVAL '4' DAY);

-- Booking 13
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(13, 'BOOKING_CREATED', 'Booking created for Rajesh Gupta', NOW() - INTERVAL '4' DAY);

-- Booking 14 (collected, high priority)
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(14, 'BOOKING_CREATED', 'Booking created for Pooja Desai — HIGH PRIORITY (160 packages)', NOW() - INTERVAL '3' DAY),
(14, 'ASSIGNED', 'Assigned to agent Mohan Das | Vehicle: V004', NOW() - INTERVAL '2' DAY),
(14, 'COLLECTION_COMPLETED', 'Collection completed successfully', NOW() - INTERVAL '1' DAY);

-- Booking 15
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(15, 'BOOKING_CREATED', 'Booking created for Natasha Fernandes', NOW() - INTERVAL '2' DAY);

-- Booking 16
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(16, 'BOOKING_CREATED', 'Booking created for Peter Green', NOW() - INTERVAL '2' DAY);

-- Booking 17 (assigned)
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(17, 'BOOKING_CREATED', 'Booking created for Quinn Adams', NOW() - INTERVAL '1' DAY),
(17, 'ASSIGNED', 'Assigned to agent Mohan Das | Vehicle: V004', NOW() - INTERVAL '1' DAY);

-- Booking 18 (assigned, high priority)
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(18, 'BOOKING_CREATED', 'Booking created for Rachel Baker — HIGH PRIORITY (175 packages)', NOW() - INTERVAL '1' DAY),
(18, 'ASSIGNED', 'Assigned to agent Preethi Raj | Vehicle: V001', NOW() - INTERVAL '1' DAY);

-- Booking 19
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(19, 'BOOKING_CREATED', 'Booking created for Sam Carter', NOW());

-- Booking 20 (high priority pending)
INSERT INTO booking_activities (booking_id, activity_type, description, created_at) VALUES
(20, 'BOOKING_CREATED', 'Booking created for Tina Davis — HIGH PRIORITY (105 packages)', NOW());
