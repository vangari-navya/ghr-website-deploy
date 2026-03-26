export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  experience: string;
  description: string;
  type: string;
  salary?: string;
  skills: string[];
  fullDescription: string;
}

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'TechCorp Solutions',
    location: 'San Francisco, CA',
    experience: '5-7 years',
    description: 'Looking for an experienced software engineer to lead our development team in building scalable web applications.',
    type: 'Full-time',
    salary: '$120,000 - $150,000',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB'],
    fullDescription: `We are seeking a Senior Software Engineer to join our dynamic team. You will be responsible for designing, developing, and maintaining high-quality software solutions that meet our clients' needs.

Key Responsibilities:
• Lead the development of complex web applications
• Collaborate with cross-functional teams to define and implement new features
• Mentor junior developers and conduct code reviews
• Optimize applications for maximum speed and scalability
• Stay up-to-date with emerging technologies and industry trends

Requirements:
• 5-7 years of professional software development experience
• Strong proficiency in React, Node.js, and TypeScript
• Experience with cloud platforms (AWS preferred)
• Excellent problem-solving and communication skills
• Bachelor's degree in Computer Science or related field`
  },
  {
    id: '2',
    title: 'Network Administrator',
    company: 'DataNet Systems',
    location: 'Austin, TX',
    experience: '3-5 years',
    description: 'Seeking a skilled network administrator to manage and maintain our enterprise network infrastructure.',
    type: 'Full-time',
    salary: '$75,000 - $95,000',
    skills: ['Cisco', 'Network Security', 'TCP/IP', 'VPN', 'Firewall Management'],
    fullDescription: `Join our IT team as a Network Administrator where you will play a crucial role in maintaining our network infrastructure and ensuring optimal performance.

Key Responsibilities:
• Monitor and maintain network performance and security
• Configure and manage network hardware and software
• Troubleshoot network issues and provide technical support
• Implement network security measures and policies
• Document network configurations and procedures

Requirements:
• 3-5 years of experience in network administration
• Strong knowledge of Cisco networking equipment
• Experience with network security protocols and best practices
• Relevant certifications (CCNA, Network+) preferred
• Excellent troubleshooting and analytical skills`
  },
  {
    id: '3',
    title: 'Full Stack Developer',
    company: 'InnovateTech',
    location: 'Remote',
    experience: '4-6 years',
    description: 'Remote opportunity for a full stack developer to work on cutting-edge web applications.',
    type: 'Remote',
    salary: '$100,000 - $130,000',
    skills: ['JavaScript', 'Python', 'React', 'Django', 'PostgreSQL'],
    fullDescription: `We're looking for a talented Full Stack Developer to join our remote team and help build innovative web applications.

Key Responsibilities:
• Develop and maintain both frontend and backend components
• Design and implement RESTful APIs
• Work with databases and optimize queries
• Participate in agile development processes
• Collaborate with designers and product managers

Requirements:
• 4-6 years of full stack development experience
• Proficiency in JavaScript/TypeScript and Python
• Experience with React and Django frameworks
• Strong understanding of database design and SQL
• Excellent communication skills for remote collaboration`
  },
  {
    id: '4',
    title: 'Hardware Engineer',
    company: 'CircuitTech Inc',
    location: 'Boston, MA',
    experience: '2-4 years',
    description: 'Join our hardware team to design and develop next-generation computing systems.',
    type: 'Full-time',
    salary: '$85,000 - $110,000',
    skills: ['PCB Design', 'FPGA', 'Verilog', 'Signal Processing', 'Embedded Systems'],
    fullDescription: `We are seeking a Hardware Engineer to contribute to the design and development of innovative computing hardware.

Key Responsibilities:
• Design and test hardware components and systems
• Create PCB layouts and schematics
• Develop FPGA-based solutions
• Collaborate with software teams for hardware-software integration
• Conduct performance testing and validation

Requirements:
• 2-4 years of hardware engineering experience
• Strong knowledge of PCB design and FPGA development
• Experience with Verilog or VHDL
• Bachelor's degree in Electrical Engineering or related field
• Strong analytical and problem-solving skills`
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'CloudFirst Technologies',
    location: 'Seattle, WA',
    experience: '3-5 years',
    description: 'Looking for a DevOps engineer to optimize our CI/CD pipelines and cloud infrastructure.',
    type: 'Full-time',
    salary: '$110,000 - $140,000',
    skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'Terraform'],
    fullDescription: `Join our DevOps team to help build and maintain robust, scalable infrastructure for our cloud-native applications.

Key Responsibilities:
• Design and implement CI/CD pipelines
• Manage and optimize cloud infrastructure
• Automate deployment and monitoring processes
• Ensure high availability and disaster recovery
• Collaborate with development teams on infrastructure needs

Requirements:
• 3-5 years of DevOps or related experience
• Strong experience with containerization (Docker, Kubernetes)
• Proficiency with cloud platforms (AWS, Azure, or GCP)
• Experience with infrastructure as code (Terraform, CloudFormation)
• Strong scripting skills (Python, Bash)`
  },
  {
    id: '6',
    title: 'Database Administrator',
    company: 'DataVault Systems',
    location: 'New York, NY',
    experience: '4-6 years',
    description: 'Experienced DBA needed to manage and optimize our enterprise database systems.',
    type: 'Full-time',
    salary: '$95,000 - $125,000',
    skills: ['SQL', 'Oracle', 'MySQL', 'Database Tuning', 'Backup & Recovery'],
    fullDescription: `We're looking for an experienced Database Administrator to ensure the performance, integrity, and security of our database systems.

Key Responsibilities:
• Monitor and optimize database performance
• Implement backup and recovery strategies
• Ensure data security and compliance
• Troubleshoot database issues
• Plan for database capacity and scaling

Requirements:
• 4-6 years of database administration experience
• Strong knowledge of Oracle and MySQL
• Experience with database performance tuning
• Understanding of database security best practices
• Relevant certifications preferred`
  },
  {
    id: '7',
    title: 'Mobile App Developer',
    company: 'AppWorks Studio',
    location: 'Los Angeles, CA',
    experience: '3-5 years',
    description: 'Creative mobile developer needed to build innovative iOS and Android applications.',
    type: 'Full-time',
    salary: '$90,000 - $120,000',
    skills: ['React Native', 'Swift', 'Kotlin', 'Mobile UI/UX', 'REST APIs'],
    fullDescription: `Join our mobile development team to create engaging and user-friendly mobile applications.

Key Responsibilities:
• Develop native and cross-platform mobile applications
• Implement responsive and intuitive UI/UX designs
• Integrate mobile apps with backend services
• Optimize app performance and user experience
• Publish and maintain apps on App Store and Play Store

Requirements:
• 3-5 years of mobile app development experience
• Proficiency in React Native or native development (Swift/Kotlin)
• Strong understanding of mobile UI/UX principles
• Experience with RESTful APIs and mobile databases
• Portfolio of published mobile applications`
  },
  {
    id: '8',
    title: 'Cybersecurity Analyst',
    company: 'SecureNet Solutions',
    location: 'Washington, DC',
    experience: '3-5 years',
    description: 'Protect our systems and data as a cybersecurity analyst in our security operations team.',
    type: 'Full-time',
    salary: '$100,000 - $130,000',
    skills: ['Security Analysis', 'SIEM', 'Penetration Testing', 'Incident Response', 'Compliance'],
    fullDescription: `We're seeking a Cybersecurity Analyst to protect our organization from cyber threats and ensure compliance with security standards.

Key Responsibilities:
• Monitor and analyze security events and incidents
• Conduct vulnerability assessments and penetration testing
• Implement security controls and best practices
• Respond to security incidents and breaches
• Ensure compliance with security regulations

Requirements:
• 3-5 years of cybersecurity experience
• Knowledge of SIEM tools and security frameworks
• Experience with penetration testing and vulnerability assessment
• Relevant certifications (CISSP, CEH, Security+) preferred
• Strong analytical and problem-solving skills`
  },
  {
    id: '9',
    title: 'Systems Architect',
    company: 'Enterprise Solutions Group',
    location: 'Chicago, IL',
    experience: '7-10 years',
    description: 'Senior architect needed to design scalable and resilient enterprise systems.',
    type: 'Full-time',
    salary: '$140,000 - $180,000',
    skills: ['System Design', 'Microservices', 'Cloud Architecture', 'Solution Design', 'Enterprise Integration'],
    fullDescription: `We're looking for an experienced Systems Architect to design and oversee the implementation of complex enterprise solutions.

Key Responsibilities:
• Design scalable and resilient system architectures
• Define technical standards and best practices
• Lead architectural reviews and design discussions
• Collaborate with stakeholders to understand business requirements
• Mentor development teams on architectural principles

Requirements:
• 7-10 years of software development and architecture experience
• Strong knowledge of microservices and distributed systems
• Experience with cloud platforms and modern architecture patterns
• Excellent communication and leadership skills
• Bachelor's degree in Computer Science or related field`
  },
  
];
