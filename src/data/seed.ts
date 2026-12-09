import type { Profile, Project } from '../types/content'

export const profile: Profile = {
  name: 'Mansoor Ali',
  headline: 'Technology Delivery & Operations Leader | Senior Project & Programme Management | Engineering Leadership | Business–Technology Transformation',
  heroStatement: 'Turning technology strategy into reliable delivery and measurable business outcomes.',
  intro: '25+ years of experience across software engineering, technical leadership, project and programme delivery, product management and IT operations. Experienced in leading cross-functional teams, managing global client engagements, improving operational reliability, modernising applications and aligning technology execution with business priorities.',
  location: 'Ahmedabad, Gujarat, India',
  email: 'mansooralia@yahoo.com',
  phone: '+91 94085 73923',
  linkedin: 'https://www.linkedin.com/in/mansooralia/',
  website: 'https://mansooralia.com',
  showAvailability: false,
  availabilityText: 'Open to senior leadership and delivery opportunities',
}

export const metrics = [
  ['25+', 'Years of IT experience'],
  ['30,000+', 'Users on the Belocum platform'],
  ['~30', 'Cross-functional team at Belocum'],
  ['40+', 'Team members on Westside Kia ERP'],
  ['2 years', 'Westside Kia ERP programme'],
]

export const expertise = [
  ['Technology Project & Programme Delivery', 'Scope, milestones, dependencies, risks, governance and reporting.'],
  ['Engineering & Technology Leadership', 'Technical direction, architecture decisions, engineering coordination and modernisation.'],
  ['IT Operations & Service Reliability', 'Production operations, incident coordination, uptime, MTTR, database performance and release coordination.'],
  ['Global Client & Stakeholder Management', 'Client communication, executive updates and business–technology alignment.'],
  ['Commercial & Financial Management', 'Project P&L, budgets, cost monitoring, optimisation and support for account growth / upselling.'],
  ['Agile & Delivery Excellence', 'Sprint planning, backlog coordination, stand-ups, reviews and retrospectives.'],
  ['Platform Modernisation & Architecture', 'API-led architecture, application modernisation, database optimisation and phased migration planning.'],
  ['AI-enabled Engineering Enablement', 'Support for AI-centric engineering direction, chatbot integration initiatives and practical AI-tool adoption.'],
]

export const experience = [
  { role: 'Senior Project Manager / Senior IT Project Manager', company: 'Belocum', date: 'October 2024 – Present', details: ['Lead India technology delivery and operational coordination for a Canada-based healthcare staffing platform with 30,000+ users.', 'Coordinate a cross-functional team of approximately 30 across delivery, releases, Agile practices and production operations.', 'Track uptime, MTTR and deployment efficiency; coordinate production incident response.', 'Coordinated response to an AWS RDS incident at approximately 99% utilisation, bringing it under control in around two hours.', 'Improved MySQL performance through query optimisation, indexes, stored procedures and views.', 'Led technology-stack selection and architecture decisions for phased modernisation; moved eligible business logic into backend APIs.', 'Support AI-centric engineering direction and chatbot integration initiatives.'] },
  { role: 'Senior Technical Project Manager', company: 'MindDeft', date: 'February 2024 – October 2024', details: ['Managed technical project execution and coordination across engineering teams.', 'Aligned delivery priorities, stakeholder expectations and dependencies.'] },
  { role: 'Project Manager', company: 'Codezeros', date: 'April 2021 – February 2024', details: ['Managed end-to-end software project delivery, client engagement and planning.', 'Managed project P&L and budgets; monitored costs and identified optimisation opportunities.', 'Worked with clients to understand additional needs and support upselling / account growth.', 'Coordinated scope, timelines, resource needs, risks and stakeholder communication.'] },
  { role: 'Project / Product Manager', company: 'TNM Software Solutions', date: 'June 2018 – April 2020', details: ['Managed software project and product delivery; coordinated requirements, schedules, teams and client communication.'] },
  { role: 'Project Manager', company: 'Sigma Solve', date: 'December 2016 – May 2018', details: ['Coordinated project execution, customer communication, schedules and development teams.'] },
  { role: 'Chief Technology Officer', company: 'HRP Software', date: 'February 2014 – November 2016', details: ['Led a two-year Dealership Management ERP programme for Westside Kia in Houston, USA.', 'Coordinated a cross-functional team of 40+ across requirements, planning, development, integration, testing and rollout.', 'Modules included sales, service, inventory and finance/accounts.', 'Managed programme governance, client communication, resources, scope changes and executive reporting.'] },
]

export const projects: Project[] = [
  { id: 'belocum', title: 'Belocum – Healthcare Staffing Platform', slug: 'belocum-healthcare-staffing', summary: 'Technology delivery, platform operations and phased modernisation for a Canada-based healthcare staffing platform.', context: 'Canada-based platform connecting healthcare centres with temporary healthcare professionals; 30,000+ users.', challenge: 'Coordinate delivery and operational reliability while supporting platform modernisation.', role: 'Senior Project Manager – India technology delivery and operational coordination.', scale: 'Approximately 30 cross-functional team members.', approach: ['Coordinate delivery planning, releases and stakeholder communication.', 'Coordinate response to a critical AWS RDS incident at approximately 99% utilisation; brought it under control in around two hours.', 'Improve MySQL performance through query optimisation, indexes, stored procedures and views.', 'Support API-led architecture improvements and phased modernisation.'], technology: ['AWS RDS', 'MySQL', 'Backend APIs', 'Mobile applications'], outcome: 'Improved database performance and enabled selected business logic changes through backend APIs without republishing mobile applications.', isPublished: true, sortOrder: 1 },
  { id: 'westside-kia', title: 'Westside Kia – Dealership Management ERP', slug: 'westside-kia-dealership-erp', summary: 'Two-year dealership ERP programme for a client in Houston, USA.', context: 'Dealership Management ERP programme for Westside Kia in Houston, USA.', challenge: 'Deliver an integrated dealership management programme spanning core dealership functions.', role: 'Chief Technology Officer / programme delivery leadership.', scale: 'Two-year programme; 40+ cross-functional team members.', approach: ['Led requirements and delivery planning.', 'Coordinated development, integration, testing and rollout.', 'Managed governance, client communication, resources and scope changes.'], technology: ['Sales', 'Service', 'Inventory', 'Finance / Accounts'], outcome: 'Programme delivered across sales, service, inventory and finance/accounts modules.', isPublished: true, sortOrder: 2 },
  { id: 'uk-logistics', title: 'UK Logistics Management System', slug: 'uk-logistics-management-system', summary: 'Software delivery coordination and stakeholder requirements for a UK client.', context: 'Logistics management system for a UK client.', challenge: 'Coordinate software delivery requirements and stakeholder expectations.', role: 'Software delivery coordination and stakeholder requirements.', scale: 'Not specified.', approach: ['Coordinated software delivery activities.', 'Worked with stakeholders on requirements.'], outcome: 'Delivery coordination for the client’s logistics management system.', isPublished: true, sortOrder: 3 },
  { id: 'c4-scheme', title: 'C4 Scheme Generation System', slug: 'c4-scheme-generation-system', summary: 'Digitisation of approvals and work orders for Ahmedabad Electricity Company.', context: 'C4 Scheme Generation System for Ahmedabad Electricity Company.', challenge: 'Digitise approvals and work orders.', role: 'Study, design, development, testing and deployment coordination.', scale: 'Not specified.', approach: ['Supported study and design.', 'Coordinated development, testing and deployment.'], outcome: 'Digitised approvals and work orders.', isPublished: true, sortOrder: 4 },
]

export const leadershipSteps = [
  'Understand business goals and success measures.',
  'Define scope, architecture, budget and delivery plan.',
  'Align teams, ownership, dependencies and risks.',
  'Execute through structured delivery and Agile practices.',
  'Monitor delivery health, financials and operational KPIs.',
  'Release, stabilise, learn and improve.',
]
export const techGroups = [
  ['Languages & frameworks', '.NET/C#, PHP/Laravel, Node.js, Python, React, Angular, React Native, Flutter'],
  ['Databases', 'SQL Server, Oracle, MySQL, PostgreSQL, MongoDB'],
  ['Cloud & platforms', 'AWS, Azure, GCP'],
  ['Containers', 'Docker, Kubernetes (working knowledge)'],
  ['Delivery tools', 'Jira, Confluence, Azure DevOps, Git, Trello, Slack, Zoho, Notion, MS Project'],
  ['Architecture & operations', 'REST APIs, API-led application design, database optimisation, production incident coordination, phased modernisation'],
]
export const education = [
  'Higher Diploma in Software Engineering — APTECH, Ahmedabad (1997)',
  'MCP — Microsoft SQL Server 7.0',
  'Brainbench Certifications — ASP and Visual Basic',
  '.NET / C# Training (2012)',
]
