-- Sample data for development and testing
-- This script populates the database with sample job postings and skills

-- Insert sample job postings
INSERT INTO job_postings (
  external_id, title, company, location, salary_min, salary_max, 
  job_type, description, requirements, benefits, company_size, 
  industry, posted_date, source_url
) VALUES 
(
  'techcorp-001',
  'Senior Frontend Developer',
  'TechCorp',
  'San Francisco, CA',
  120000,
  160000,
  'full-time',
  'We''re looking for a Senior Frontend Developer to join our team and help build the next generation of web applications. You''ll work with React, TypeScript, and modern web technologies to create exceptional user experiences.',
  '["React", "TypeScript", "Node.js", "GraphQL", "AWS", "5+ years experience"]',
  '["Health insurance", "401k matching", "Flexible PTO", "Remote work", "Stock options", "Learning budget"]',
  '100-500 employees',
  'Technology',
  NOW() - INTERVAL '2 days',
  'https://techcorp.com/jobs/senior-frontend-developer'
),
(
  'startupxyz-001',
  'Full Stack Engineer',
  'StartupXYZ',
  'Remote',
  100000,
  140000,
  'full-time',
  'Join our fast-growing startup as a Full Stack Engineer. You''ll work on both frontend and backend systems using modern technologies like React, Node.js, and PostgreSQL.',
  '["React", "Node.js", "PostgreSQL", "Docker", "Python", "3+ years experience"]',
  '["Equity", "Health insurance", "Remote work", "Learning budget", "Flexible hours"]',
  '10-50 employees',
  'Fintech',
  NOW() - INTERVAL '1 week',
  'https://startupxyz.com/careers/full-stack-engineer'
),
(
  'bigtech-001',
  'Software Engineer II',
  'BigTech Inc',
  'Seattle, WA',
  130000,
  180000,
  'full-time',
  'We''re seeking a Software Engineer II to work on large-scale distributed systems. Experience with cloud platforms and microservices architecture is preferred.',
  '["Java", "Spring Boot", "Kubernetes", "AWS", "Microservices", "3+ years experience"]',
  '["Stock options", "Health insurance", "401k", "Gym membership", "Cafeteria"]',
  '1000+ employees',
  'Technology',
  NOW() - INTERVAL '3 days',
  'https://bigtech.com/jobs/software-engineer-ii'
),
(
  'webagency-001',
  'React Developer',
  'WebAgency',
  'Austin, TX',
  80000,
  110000,
  'full-time',
  'Looking for a React Developer to build beautiful, responsive web applications for our clients. Strong CSS and design skills are a plus.',
  '["React", "JavaScript", "CSS", "HTML", "Figma", "2+ years experience"]',
  '["Health insurance", "Flexible hours", "Professional development", "Creative environment"]',
  '50-100 employees',
  'Digital Agency',
  NOW() - INTERVAL '5 days',
  'https://webagency.com/careers/react-developer'
),
(
  'ecommerce-001',
  'Frontend Engineer',
  'E-commerce Co',
  'New York, NY',
  110000,
  150000,
  'full-time',
  'Join our e-commerce platform team as a Frontend Engineer. You''ll work on high-traffic applications serving millions of users daily.',
  '["React", "Redux", "TypeScript", "Webpack", "Jest", "4+ years experience"]',
  '["Health insurance", "Stock options", "Unlimited PTO", "Lunch provided", "Transit benefits"]',
  '500-1000 employees',
  'E-commerce',
  NOW() - INTERVAL '1 day',
  'https://ecommerce.com/jobs/frontend-engineer'
),
(
  'datatech-001',
  'Python Developer',
  'DataTech',
  'Boston, MA',
  95000,
  130000,
  'full-time',
  'We''re looking for a Python Developer to work on data processing pipelines and machine learning applications. Experience with Django and data science libraries preferred.',
  '["Python", "Django", "PostgreSQL", "Pandas", "NumPy", "3+ years experience"]',
  '["Health insurance", "401k", "Remote work options", "Conference budget", "Learning stipend"]',
  '100-500 employees',
  'Data Analytics',
  NOW() - INTERVAL '4 days',
  'https://datatech.com/careers/python-developer'
);

-- Insert job skills for the sample jobs
INSERT INTO job_skills (job_id, skill_name, is_required, importance_level)
SELECT 
  jp.id,
  skill.skill_name,
  skill.is_required,
  skill.importance_level
FROM job_postings jp
CROSS JOIN (
  VALUES 
    ('React', true, 'critical'),
    ('TypeScript', true, 'high'),
    ('Node.js', false, 'medium'),
    ('GraphQL', false, 'medium'),
    ('AWS', false, 'medium')
) AS skill(skill_name, is_required, importance_level)
WHERE jp.external_id = 'techcorp-001'

UNION ALL

SELECT 
  jp.id,
  skill.skill_name,
  skill.is_required,
  skill.importance_level
FROM job_postings jp
CROSS JOIN (
  VALUES 
    ('React', true, 'critical'),
    ('Node.js', true, 'critical'),
    ('PostgreSQL', true, 'high'),
    ('Docker', false, 'medium'),
    ('Python', false, 'low')
) AS skill(skill_name, is_required, importance_level)
WHERE jp.external_id = 'startupxyz-001'

UNION ALL

SELECT 
  jp.id,
  skill.skill_name,
  skill.is_required,
  skill.importance_level
FROM job_postings jp
CROSS JOIN (
  VALUES 
    ('Java', true, 'critical'),
    ('Spring Boot', true, 'high'),
    ('Kubernetes', false, 'high'),
    ('AWS', true, 'high'),
    ('Microservices', false, 'medium')
) AS skill(skill_name, is_required, importance_level)
WHERE jp.external_id = 'bigtech-001'

UNION ALL

SELECT 
  jp.id,
  skill.skill_name,
  skill.is_required,
  skill.importance_level
FROM job_postings jp
CROSS JOIN (
  VALUES 
    ('React', true, 'critical'),
    ('JavaScript', true, 'critical'),
    ('CSS', true, 'high'),
    ('HTML', true, 'high'),
    ('Figma', false, 'medium')
) AS skill(skill_name, is_required, importance_level)
WHERE jp.external_id = 'webagency-001'

UNION ALL

SELECT 
  jp.id,
  skill.skill_name,
  skill.is_required,
  skill.importance_level
FROM job_postings jp
CROSS JOIN (
  VALUES 
    ('React', true, 'critical'),
    ('Redux', true, 'high'),
    ('TypeScript', true, 'high'),
    ('Webpack', false, 'medium'),
    ('Jest', false, 'medium')
) AS skill(skill_name, is_required, importance_level)
WHERE jp.external_id = 'ecommerce-001'

UNION ALL

SELECT 
  jp.id,
  skill.skill_name,
  skill.is_required,
  skill.importance_level
FROM job_postings jp
CROSS JOIN (
  VALUES 
    ('Python', true, 'critical'),
    ('Django', true, 'high'),
    ('PostgreSQL', true, 'high'),
    ('Pandas', false, 'medium'),
    ('NumPy', false, 'medium')
) AS skill(skill_name, is_required, importance_level)
WHERE jp.external_id = 'datatech-001';
