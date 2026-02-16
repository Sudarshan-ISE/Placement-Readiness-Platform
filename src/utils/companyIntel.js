// Heuristic-based company intelligence and round mapping
// No external APIs - all data is generated locally

// Known enterprise companies (500+ people or well-known)
const ENTERPRISE_COMPANIES = [
  'amazon', 'google', 'microsoft', 'apple', 'meta', 'netflix', 'uber', 'airbnb',
  'stripe', 'spotify', 'slack', 'dropbox', 'pinterest', 'reddit', 'twitch',
  'infosys', 'tcs', 'wipro', 'cognizant', 'ibm', 'accenture', 'capgemini',
  'adobe', 'salesforce', 'oracle', 'cisco', 'vmware', 'nvidia', 'qualcomm',
  'intel', 'amd', 'samsung', 'tesla', 'twitter', 'linkedin', 'airbnb',
  'baidu', 'alibaba', 'tencent', 'bytedance', 'flipkart', 'swiggy', 'ola'
]

// Industry keywords
const INDUSTRY_KEYWORDS = {
  'Financial Services': ['finance', 'banking', 'fintech', 'forex', 'trading', 'stock', 'investment'],
  'Healthcare Technology': ['healthcare', 'medical', 'hospital', 'pharma', 'biotech'],
  'E-commerce & Retail': ['retail', 'ecommerce', 'shopping', 'marketplace', 'commerce'],
  'Gaming & Entertainment': ['game', 'gaming', 'entertainment', 'streaming', 'video'],
  'Cloud & Infrastructure': ['cloud', 'infrastructure', 'hosting', 'devops', 'serverless'],
  'Enterprise Software': ['enterprise', 'b2b', 'saas', 'crm', 'erp']
}

export function generateCompanyIntel(company, extractedSkills) {
  const companyLower = (company || '').toLowerCase().trim()
  
  // Determine company size based on known list
  let size = 'Startup'
  let sizeCategory = '<200 employees'
  let sizeIcon = '🚀'
  
  if (!companyLower || companyLower === 'unknown company') {
    size = 'Startup'
    sizeCategory = '<200 employees'
    sizeIcon = '🚀'
  } else if (ENTERPRISE_COMPANIES.some(c => companyLower.includes(c))) {
    size = 'Enterprise'
    sizeCategory = '2000+ employees'
    sizeIcon = '🏢'
  } else if (companyLower.length > 3) {
    // Mid-size default for unknown companies
    size = 'Mid-size'
    sizeCategory = '200–2000 employees'
    sizeIcon = '🏭'
  }
  
  // Infer industry based on keywords in company name and skills
  let industry = 'Technology Services'
  const skillsText = Object.values(extractedSkills).flat().join(' ').toLowerCase()
  const fullText = (companyLower + ' ' + skillsText).toLowerCase()
  
  for (const [indName, keywords] of Object.entries(INDUSTRY_KEYWORDS)) {
    if (keywords.some(kw => fullText.includes(kw))) {
      industry = indName
      break
    }
  }
  
  // Determine hiring focus
  let hiringFocus = ''
  const hasReact = skillsText.includes('react')
  const hasNode = skillsText.includes('node') || skillsText.includes('express')
  const hasDSA = skillsText.includes('dsa') || skillsText.includes('algorithm')
  const hasFullStack = skillsText.includes('full')
  
  if (size === 'Enterprise') {
    hiringFocus = 'Structured problem-solving and core fundamentals. Focus on DSA, system design, and proven CS knowledge. Formal hiring process with multiple rounds.'
  } else if (size === 'Mid-size') {
    hiringFocus = 'Balanced technical depth and practical skills. Values both theoretical knowledge and real-world project experience.'
  } else {
    hiringFocus = 'Practical problem-solving and stack expertise. Speed and productivity valued over textbook knowledge. Hands-on approach to challenges.'
  }
  
  // Generate round flow based on company size + detected skills
  let roundFlow = generateRoundFlow(size, hasReact, hasNode, hasDSA, hasFullStack)
  
  return {
    company: company || 'Company Name',
    size,
    sizeCategory,
    sizeIcon,
    industry,
    hiringFocus,
    roundFlow,
    isGenerated: true
  }
}

function generateRoundFlow(size, hasReact, hasNode, hasDSA, hasFullStack) {
  if (size === 'Enterprise') {
    if (hasDSA) {
      return [
        {
          number: 1,
          name: 'Online Assessment',
          focus: 'DSA + Aptitude + MCQ',
          why: 'Screen candidates at scale. DSA problems (medium-hard). High cutoff rate.',
          duration: '60-90 min'
        },
        {
          number: 2,
          name: 'Technical Interview 1',
          focus: 'DSA + Core CS',
          why: 'Evaluate deep problem-solving. 2-3 hard problems. Discuss complexity, optimizations.',
          duration: '60 min'
        },
        {
          number: 3,
          name: 'Technical Interview 2',
          focus: 'System Design + Projects',
          why: 'Assess architectural thinking. Design scalable systems. Discuss trade-offs.',
          duration: '60 min'
        },
        {
          number: 4,
          name: 'HR / Manager Round',
          focus: 'Communication + Cultural Fit',
          why: 'Final verification of soft skills, team fit, and career alignment.',
          duration: '45 min'
        }
      ]
    } else if (hasReact || hasNode || hasFullStack) {
      return [
        {
          number: 1,
          name: 'Online Test',
          focus: 'Coding Problem + Basics',
          why: 'Technical screening. Build a feature or solve a coding problem.',
          duration: '90 min'
        },
        {
          number: 2,
          name: 'Frontend / Backend Deep Dive',
          focus: 'React / Node Expertise',
          why: 'Deep technical knowledge. Code review discussion. Best practices.',
          duration: '60 min'
        },
        {
          number: 3,
          name: 'System Design',
          focus: 'Architecture at Scale',
          why: 'How would you build X for millions of users? Scalability thinking.',
          duration: '60 min'
        },
        {
          number: 4,
          name: 'HR Round',
          focus: 'Soft Skills + Growth',
          why: 'Team dynamics, communication, career goals, company culture fit.',
          duration: '45 min'
        }
      ]
    } else {
      return [
        {
          number: 1,
          name: 'Technical Assessment',
          focus: 'Core Knowledge',
          why: 'Initial screening of technical competency.',
          duration: '60 min'
        },
        {
          number: 2,
          name: 'Technical Interview',
          focus: 'Problem-Solving',
          why: 'Evaluate depth of experience and approach to challenges.',
          duration: '60 min'
        },
        {
          number: 3,
          name: 'Design Round',
          focus: 'Architecture & Experience',
          why: 'Assess ability to design solutions at scale.',
          duration: '60 min'
        },
        {
          number: 4,
          name: 'HR Round',
          focus: 'Fit & Alignment',
          why: 'Final round: soft skills and cultural fit.',
          duration: '45 min'
        }
      ]
    }
  } else if (size === 'Mid-size') {
    return [
      {
        number: 1,
        name: 'Initial Technical Screen',
        focus: 'Problem-Solving Ability',
        why: 'Evaluate coding skills and approach. Usually medium DSA or practical coding task.',
        duration: '60 min'
      },
      {
        number: 2,
        name: 'Technical Deep Dive',
        focus: 'Experience + Best Practices',
        why: 'Discuss past projects, technical decisions, and system design basics.',
        duration: '60 min'
      },
      {
        number: 3,
        name: 'Team Lead / Manager Round',
        focus: 'Communication + Growth Mindset',
        why: 'Ensure collaboration skills and intent to grow with the company.',
        duration: '45 min'
      }
    ]
  } else {
    // Startup
    return [
      {
        number: 1,
        name: 'Practical Coding Challenge',
        focus: 'Real-world Problem',
        why: 'Build something real. Startups care about shipping fast and solving actual problems.',
        duration: '90 min'
      },
      {
        number: 2,
        name: 'Technical Discussion',
        focus: 'Architecture Choices',
        why: 'Discuss your approach, tech stack decisions, and trade-offs you made.',
        duration: '45 min'
      },
      {
        number: 3,
        name: 'Founder / Team Fit',
        focus: 'Values & Mindset',
        why: 'Cultural alignment critical. Growth mindset, adaptability, and passion for impact.',
        duration: '45 min'
      }
    ]
  }
}
