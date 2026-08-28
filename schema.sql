-- Create ENUM types for Devices
CREATE TYPE device_status AS ENUM ('registered', 'collected', 'in_transit', 'processed', 'recycled');
CREATE TYPE device_condition AS ENUM ('working', 'damaged', 'scrap');

-- 1. Agents Table
CREATE TABLE agents (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    assigned_zone VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Devices Table
CREATE TABLE devices (
    id SERIAL PRIMARY KEY,
    type VARCHAR(50) NOT NULL,       -- e.g., 'Laptop', 'Smartphone'
    brand VARCHAR(50) NOT NULL,      -- e.g., 'Dell', 'Apple'
    status device_status DEFAULT 'registered',
    condition device_condition NOT NULL,
    agent_id INT REFERENCES agents(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Collections Table
CREATE TABLE collections (
    id SERIAL PRIMARY KEY,
    device_id INT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    agent_id INT NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
    pickup_address TEXT NOT NULL,
    notes TEXT,
    collected_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);