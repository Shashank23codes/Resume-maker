
export const roleTemplates = [
    {
        id: 'web-dev',
        role: 'Full Stack Web Developer',
        description: 'Modern stack focused on React, Node.js, and Cloud services.',
        data: {
            personal: {
                fullName: 'Alex Dev',
                title: 'Senior Full Stack Developer',
                email: 'alex.dev@example.com',
                phone: '+1 234 567 8900',
                link: 'github.com/alexdev',
                address: 'San Francisco, CA'
            },
            education: [
                { id: 1, school: 'Tech University', degree: 'B.S. Computer Science', start: '2015', end: '2019' }
            ],
            experience: [
                { id: 1, company: 'TechFlow Inc.', role: 'Senior Developer', start: '2021', end: 'Present', description: '• Architected a microservices-based e-commerce platform handling 50k+ daily users.\n• Led a team of 4 developers, conducting code reviews and implementing CI/CD pipelines.\n• Optimized database queries reduced latency by 40%.' },
                { id: 2, company: 'StartUpify', role: 'Frontend Developer', start: '2019', end: '2021', description: '• Developed responsive UI components using React and Tailwind CSS.\n• Integrated Stripe API for payment processing.\n• Improved site accessibility to WCAG 2.1 AA standards.' }
            ],
            skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'Docker', 'GraphQL', 'PostgreSQL', 'Tailwind CSS'],
            custom: { title: 'Projects', items: [{ id: 1, title: 'E-Commerce Dashboard', subtitle: '2023', description: 'Real-time analytics dashboard using Next.js and socket.io.' }] }
        }
    },
    {
        id: 'ui-ux',
        role: 'UI/UX Designer',
        description: 'User-centered design focus with Figma and prototyping expertise.',
        data: {
            personal: {
                fullName: 'Jordan Lee',
                title: 'Product Designer',
                email: 'jordan.design@example.com',
                phone: '+1 987 654 3210',
                link: 'dribbble.com/jordanlee',
                address: 'New York, NY'
            },
            education: [
                { id: 1, school: 'Design Academy', degree: 'B.A. Interaction Design', start: '2016', end: '2020' }
            ],
            experience: [
                { id: 1, company: 'Creative Studio', role: 'UI/UX Designer', start: '2020', end: 'Present', description: '• Designed high-fidelity mockups for comprehensive mobile banking apps.\n• Conducted user research and usability testing sessions with 30+ participants.\n• Created a comprehensive design system used across 5 distinct products.' }
            ],
            skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'Wireframing', 'HTML/CSS', 'Motion Design'],
            custom: { title: 'Portfolio', items: [{ id: 1, title: 'Fintech App Redesign', subtitle: '2022', description: 'Complete overhaul of user flow resulting in 25% increase in conversion.' }] }
        }
    },
    {
        id: 'csa',
        role: 'Customer Service Associate',
        description: 'Client-facing role emphasizing communication and problem solving.',
        data: {
            personal: {
                fullName: 'Casey Smith',
                title: 'Customer Success Specialist',
                email: 'casey.smith@example.com',
                phone: '+1 555 123 4567',
                link: 'linkedin.com/in/caseysmith',
                address: 'Chicago, IL'
            },
            education: [
                { id: 1, school: 'State College', degree: 'B.A. Communication', start: '2017', end: '2021' }
            ],
            experience: [
                { id: 1, company: 'Global Retail', role: 'Senior CSA', start: '2021', end: 'Present', description: '• Resolved average of 60+ customer inquiries daily via phone and email.\n• Maintained a 98% customer satisfaction score (CSAT).\n• Trained 10 new hires on CRM software and company policies.' }
            ],
            skills: ['Communication', 'CRM (Salesforce)', 'Conflict Resolution', 'Time Management', 'Data Entry', 'Empathy'],
            custom: { title: 'Awards', items: [{ id: 1, title: 'Employee of the Month', subtitle: 'Aug 2022', description: 'Recognized for outstanding handling of critical escalations.' }] }
        }
    },
    {
        id: 'graphic-designer',
        role: 'Graphic Designer',
        description: 'Visual branding, typography, and marketing material expert.',
        data: {
            personal: {
                fullName: 'Jamie Rivera',
                title: 'Senior Graphic Designer',
                email: 'jamie.art@example.com',
                phone: '+1 333 444 5555',
                link: 'behance.net/jamierivera',
                address: 'Austin, TX'
            },
            education: [
                { id: 1, school: 'Art Institute', degree: 'B.F.A. Graphic Design', start: '2014', end: '2018' }
            ],
            experience: [
                { id: 1, company: 'Brand Agency', role: 'Visual Designer', start: '2019', end: 'Present', description: '• Orchestrated rebranding campaigns for 3 major tech startups.\n• Designed marketing assets for social media, print, and web.\n• Collaborated with copywriters to produce compelling ad creatives.' }
            ],
            skills: ['Adobe Photoshop', 'Illustrator', 'InDesign', 'Branding', 'Typography', 'Print Design', 'After Effects'],
            custom: { title: 'Exhibitions', items: [{ id: 1, title: 'Modern Type Showcase', subtitle: '2021', description: 'Featured artist at Austin Design Week.' }] }
        }
    },
    {
        id: 'data-scientist',
        role: 'Data Scientist',
        description: 'Analytical role focused on Python, ML models, and big data.',
        data: {
            personal: {
                fullName: 'Dr. Sam Chen',
                title: 'Lead Data Scientist',
                email: 'sam.data@example.com',
                phone: '+1 222 333 4444',
                link: 'github.com/samdata',
                address: 'Boston, MA'
            },
            education: [
                { id: 1, school: 'MIT', degree: 'Ph.D. Statistics', start: '2015', end: '2019' }
            ],
            experience: [
                { id: 1, company: 'FinTech Corp', role: 'Data Scientist', start: '2019', end: 'Present', description: '• Develop predictive models for credit risk using XGBoost and LightGBM.\n• Automated data extraction pipelines saving 20 hours/week.\n• Visualized key business metrics using Tableau and Matplotlib.' }
            ],
            skills: ['Python', 'SQL', 'Machine Learning', 'TensorFlow', 'Pandas', 'Tableau', 'Big Data'],
            custom: { title: 'Publications', items: [{ id: 1, title: 'Optimizing Neural Nets', subtitle: '2020', description: 'Published in Journal of Data Science.' }] }
        }
    },
    {
        id: 'product-manager',
        role: 'Product Manager',
        description: 'Strategic role bridging engineering, design, and business.',
        data: {
            personal: {
                fullName: 'Morgan Taylor',
                title: 'Senior Product Manager',
                email: 'morgan.pm@example.com',
                phone: '+1 777 888 9999',
                link: 'linkedin.com/in/morgantaylor',
                address: 'Seattle, WA'
            },
            education: [
                { id: 1, school: 'Business School', degree: 'MBA', start: '2016', end: '2018' }
            ],
            experience: [
                { id: 1, company: 'SaaS Solutions', role: 'Product Manager', start: '2018', end: 'Present', description: '• Defined product roadmap and vision for a flagship CRM tool.\n• Increased user retention by 15% through iterative feature releases.\n• Facilitated cross-functional sprint planning with engineering and design.' }
            ],
            skills: ['Product Strategy', 'Agile/Scrum', 'Jira', 'User Stories', 'A/B Testing', 'Stakeholder Management'],
            custom: { title: 'Certifications', items: [{ id: 1, title: 'PMP Certified', subtitle: '2019', description: 'Project Management Professional certification.' }] }
        }
    },
    {
        id: 'digital-marketer',
        role: 'Digital Marketer',
        description: 'SEO, SEM, and content strategy focus.',
        data: {
            personal: {
                fullName: 'Taylor Reid',
                title: 'Digital Marketing Manager',
                email: 'taylor.growth@example.com',
                phone: '+1 666 555 4444',
                link: 'taylorgrowth.com',
                address: 'Los Angeles, CA'
            },
            education: [
                { id: 1, school: 'University of Marketing', degree: 'B.S. Marketing', start: '2015', end: '2019' }
            ],
            experience: [
                { id: 1, company: 'Growth Agency', role: 'Social Media Manager', start: '2019', end: 'Present', description: '• Managed $50k monthly ad spend across Facebook and Google Ads.\n• Grew organic social media following by 200% in 12 months.\n• Implemented SEO strategies that boosted web traffic by 35%.' }
            ],
            skills: ['SEO', 'Google Analytics', 'Content Marketing', 'Copywriting', 'Social Media Strategy', 'Email Marketing'],
            custom: { title: 'Campaigns', items: [{ id: 1, title: 'Summer Sale Viral', subtitle: '2021', description: 'Campaign generated $100k revenue in 48 hours.' }] }
        }
    },
    {
        id: 'backend-dev',
        role: 'Backend Engineer',
        description: 'Server-side logic, API design, and database architecture.',
        data: {
            personal: {
                fullName: 'Chris Code',
                title: 'Backend Systems Engineer',
                email: 'chris.backend@example.com',
                phone: '+1 111 222 3333',
                link: 'github.com/chriscode',
                address: 'Remote'
            },
            education: [
                { id: 1, school: 'Tech Institute', degree: 'B.S. Computer Engineering', start: '2016', end: '2020' }
            ],
            experience: [
                { id: 1, company: 'Cloud Systems', role: 'Backend Developer', start: '2020', end: 'Present', description: '• Designed RESTful APIs serving mobile and web clients.\n• Migrated legacy monolithic architecture to Golang microservices.\n• Implemented Redis caching layers to improve API response times by 50%.' }
            ],
            skills: ['Golang', 'Java', 'Docker', 'Kubernetes', 'System Design', 'NoSQL', 'gRPC'],
            custom: { title: 'Open Source', items: [{ id: 1, title: 'Go-Router', subtitle: 'Maintainer', description: 'Active contributor to popular varied routing library.' }] }
        }
    },
    {
        id: 'sales-rep',
        role: 'Sales Representative',
        description: 'B2B sales, lead generation, and closing expertise.',
        data: {
            personal: {
                fullName: 'Jordan Belf',
                title: 'Regional Sales Manager',
                email: 'jordan.sales@example.com',
                phone: '+1 999 000 1111',
                link: 'linkedin.com/in/jordansales',
                address: 'Denver, CO'
            },
            education: [
                { id: 1, school: 'Business College', degree: 'B.A. Business Admin', start: '2013', end: '2017' }
            ],
            experience: [
                { id: 1, company: 'Enterprise Soft', role: 'Account Executive', start: '2017', end: 'Present', description: '• Exceeded sales quota by 125% for 3 consecutive years.\n• Generated $2M in new business revenue through strategic prospecting.\n• Managed relationships with 50+ key enterprise accounts.' }
            ],
            skills: ['B2B Sales', 'Negotiation', 'Salesforce', 'Cold Calling', 'Presentation', 'Relationship Building'],
            custom: { title: 'Achievements', items: [{ id: 1, title: 'President\'s Club', subtitle: '2020, 2021', description: 'Top 5% of sales performers company-wide.' }] }
        }
    },
    {
        id: 'content-writer',
        role: 'Content Writer',
        description: 'Copywriting, blogging, and editorial content creation.',
        data: {
            personal: {
                fullName: 'Avery Write',
                title: 'Senior Content Strategist',
                email: 'avery.writes@example.com',
                phone: '+1 444 555 6666',
                link: 'averywrites.com',
                address: 'Portland, OR'
            },
            education: [
                { id: 1, school: 'Liberal Arts Univ', degree: 'B.A. English Literature', start: '2015', end: '2019' }
            ],
            experience: [
                { id: 1, company: 'Media House', role: 'Staff Writer', start: '2019', end: 'Present', description: '• Authored 100+ articles on technology and culture trends.\n• Collaborated with editors to refine brand voice and style guide.\n• Conducted interviews with industry leaders for feature stories.' }
            ],
            skills: ['Copywriting', 'SEO', 'Editing', 'WordPress', 'Research', 'Storytelling'],
            custom: { title: 'Publications', items: [{ id: 1, title: 'Tech Weekly Feature', subtitle: '2022', description: 'Cover story on the future of AI in creative writing.' }] }
        }
    }
];
