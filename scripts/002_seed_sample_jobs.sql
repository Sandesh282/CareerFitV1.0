-- Insert sample jobs for testing
INSERT INTO public.jobs (title, company, location, salary_min, salary_max, description, requirements, skills_required, job_type, remote) VALUES
('Senior Frontend Developer', 'TechCorp Inc', 'San Francisco, CA', 120000, 160000, 'We are looking for a senior frontend developer to join our team and build amazing user experiences.', 
 '["5+ years experience", "React expertise", "TypeScript knowledge"]'::jsonb, 
 '["React", "TypeScript", "JavaScript", "HTML", "CSS", "Next.js"]'::jsonb, 'full-time', true),

('Full Stack Engineer', 'StartupXYZ', 'New York, NY', 100000, 140000, 'Join our fast-growing startup as a full stack engineer. You will work on both frontend and backend systems.',
 '["3+ years experience", "Node.js", "React", "Database design"]'::jsonb,
 '["React", "Node.js", "JavaScript", "PostgreSQL", "MongoDB", "Express"]'::jsonb, 'full-time', false),

('DevOps Engineer', 'CloudTech Solutions', 'Austin, TX', 110000, 150000, 'We need a DevOps engineer to help us scale our infrastructure and improve our deployment processes.',
 '["4+ years experience", "AWS/Azure", "Docker", "Kubernetes"]'::jsonb,
 '["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "Linux"]'::jsonb, 'full-time', true),

('Product Manager', 'InnovateCorp', 'Seattle, WA', 130000, 170000, 'Lead product strategy and work with engineering teams to deliver exceptional products.',
 '["5+ years PM experience", "Technical background", "Agile methodology"]'::jsonb,
 '["Product Management", "Agile", "Scrum", "Analytics", "User Research"]'::jsonb, 'full-time', true),

('Data Scientist', 'DataDriven Inc', 'Boston, MA', 115000, 155000, 'Analyze large datasets and build machine learning models to drive business insights.',
 '["PhD or Masters in related field", "Python", "Machine Learning", "Statistics"]'::jsonb,
 '["Python", "Machine Learning", "Statistics", "SQL", "Pandas", "Scikit-learn"]'::jsonb, 'full-time', false),

('UX Designer', 'DesignStudio', 'Los Angeles, CA', 90000, 120000, 'Create beautiful and intuitive user experiences for our digital products.',
 '["3+ years UX experience", "Figma/Sketch", "User research", "Prototyping"]'::jsonb,
 '["UX Design", "Figma", "Sketch", "Prototyping", "User Research", "Wireframing"]'::jsonb, 'full-time', true),

('Backend Developer', 'ServerTech', 'Chicago, IL', 95000, 130000, 'Build scalable backend systems and APIs to support our growing platform.',
 '["4+ years backend experience", "Python/Java", "Database design", "API development"]'::jsonb,
 '["Python", "Java", "PostgreSQL", "Redis", "API Development", "Microservices"]'::jsonb, 'full-time', false),

('Mobile Developer', 'AppMakers', 'Miami, FL', 100000, 135000, 'Develop native mobile applications for iOS and Android platforms.',
 '["3+ years mobile development", "React Native or Flutter", "App Store deployment"]'::jsonb,
 '["React Native", "Flutter", "iOS", "Android", "JavaScript", "Dart"]'::jsonb, 'full-time', true);
