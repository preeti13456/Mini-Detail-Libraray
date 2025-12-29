CREATE DATABASE Piaxis_local;
\c Piaxis_local;

CREATE TABLE details (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    tags TEXT NOT NULL,
    description TEXT NOT NULL
);

CREATE TABLE detail_usage_rules (
    id SERIAL PRIMARY KEY,
    detail_id INT REFERENCES details(id),
    host_element TEXT NOT NULL,
    adjacent_element TEXT NOT NULL,
    exposure TEXT NOT NULL
);

INSERT INTO details (id, title, category, tags, description) VALUES
(1, 'External Wall – Slab Junction Waterproofing', 'Wall',
 'wall,slab,waterproofing,external',
 'Waterproof membrane continuity at external wall and slab junction'),
(2, 'Window Sill Detail with Drip', 'Window',
 'window,sill,drip,external',
 'External window sill detail with drip groove'),
(3, 'Internal Wall – Floor Junction', 'Wall',
 'wall,floor,internal',
 'Junction detail between internal wall and finished floor');

INSERT INTO detail_usage_rules (id, detail_id, host_element, adjacent_element, exposure) VALUES
(1, 1, 'External Wall', 'Slab', 'External'),
(2, 2, 'Window', 'External Wall', 'External'),
(3, 3, 'Internal Wall', 'Floor', 'Internal');
