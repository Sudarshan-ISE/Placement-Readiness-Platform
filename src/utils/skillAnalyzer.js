// Skill categories and keywords
export const SKILL_CATEGORIES = {
  'Core CS': {
    keywords: ['dsa', 'data structure', 'algorithm', 'oop', 'object-oriented', 'dbms', 'database', 'os', 'operating system', 'networks', 'networking'],
    weight: 'high'
  },
  'Languages': {
    keywords: ['java', 'python', 'javascript', 'typescript', 'c++', 'c#', 'csharp', 'go', 'golang', 'kotlin', 'rust'],
    weight: 'high'
  },
  'Web': {
    keywords: ['react', 'next.js', 'nextjs', 'node.js', 'nodejs', 'express', 'rest', 'graphql', 'angular', 'vue', 'html', 'css'],
    weight: 'medium'
  },
  'Data': {
    keywords: ['sql', 'mongodb', 'postgres', 'postgresql', 'mysql', 'redis', 'firebase', 'elasticsearch', 'cassandra'],
    weight: 'medium'
  },
  'Cloud/DevOps': {
    keywords: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'ci/cd', 'cicd', 'linux', 'git', 'jenkins', 'terraform'],
    weight: 'medium'
  },
  'Testing': {
    keywords: ['selenium', 'cypress', 'playwright', 'junit', 'pytest', 'testing', 'test', 'qa', 'automation'],
    weight: 'low'
  }
}

export function extractSkills(jdText) {
  if (!jdText || typeof jdText !== 'string') {
    return { 
      'Core CS': [],
      'Languages': [],
      'Web': [],
      'Data': [],
      'Cloud/DevOps': [],
      'Testing': [],
      'Other': []
    }
  }

  const lowerText = jdText.toLowerCase()
  const result = {
    'Core CS': [],
    'Languages': [],
    'Web': [],
    'Data': [],
    'Cloud/DevOps': [],
    'Testing': [],
    'Other': []
  }

  for (const [category, data] of Object.entries(SKILL_CATEGORIES)) {
    const foundSkills = []
    
    for (const keyword of data.keywords) {
      if (lowerText.includes(keyword)) {
        foundSkills.push(keyword)
      }
    }

    if (foundSkills.length > 0) {
      result[category] = [...new Set(foundSkills)]
    }
  }

  // If no skills found, populate Other with defaults (matches validation.DEFAULT_OTHER_SKILLS)
  const totalSkills = Object.values(result).flat().length
  if (totalSkills === 0) {
    result['Other'] = ['Communication', 'Problem solving', 'Basic coding', 'Projects']
  }

  return result
}

export function calculateReadinessScore(jdText, company, role) {
  let score = 35 // Base score

  const extractedSkills = extractSkills(jdText)
  const categoriesWithSkills = Object.entries(extractedSkills)
    .filter(([cat, skills]) => skills.length > 0 && cat !== 'Other')
    .length
  
  score += categoriesWithSkills * 5 // +5 per category (max 30)

  if (company && company.trim()) score += 10
  if (role && role.trim()) score += 10
  if (jdText && jdText.length > 800) score += 10

  return Math.min(score, 100)
}

export function generateRoundChecklist(extractedSkills) {
  // extractedSkills is now a direct object: { 'Core CS': [...], 'Languages': [...], ... }
  const hasCategory = (cat) => extractedSkills[cat] && extractedSkills[cat].length > 0

  const rounds = {
    'Round 1: Aptitude & Basics': [
      '✓ Quantitative aptitude (percentages, ratios, time & work)',
      '✓ Logical reasoning (pattern matching, puzzles)',
      '✓ Verbal communication (grammar, technical writing)',
      '✓ Basic problem-solving approach',
      '✓ Mock aptitude tests (previous year papers)',
      '✓ Time management for timed tests'
    ],
    'Round 2: Core CS & DSA': [
      ...(hasCategory('Core CS') ? [
        '✓ Data structures (arrays, linked lists, trees, graphs)',
        '✓ Algorithm complexities (Big O, space-time tradeoff)',
        '✓ Sorting & searching algorithms',
        '✓ Practice 30+ DSA problems (easy to medium)',
        '✓ Understand and explain solutions clearly',
        '✓ Mock coding interviews'
      ] : [
        '✓ Basic programming concepts',
        '✓ Variables, loops, functions',
        '✓ Problem decomposition',
        '✓ Code optimization basics',
        '✓ Debugging techniques',
        '✓ Code review practices'
      ])
    ],
    'Round 3: Technical Interview': [
      ...(hasCategory('Languages') ? [
        `✓ Master chosen language (${extractedSkills['Languages'][0] || 'preferred'})`,
        '✓ Solve medium-hard coding problems',
        '✓ Explain approach & complexity clearly',
        '✓ Handle live coding interviews',
        '✓ Discuss edge cases & optimizations',
        '✓ Behavioral questions practice'
      ] : [
        '✓ Project portfolio preparation',
        '✓ Technical knowledge deep-dive',
        '✓ Communication skills',
        '✓ Problem-solving approach',
        '✓ Code quality & best practices',
        '✓ Experience discussion'
      ])
    ],
    'Round 4: HR & Final Round': [
      '✓ Company research & culture fit',
      '✓ Why this role? Why this company?',
      '✓ Strengths & weaknesses discussion',
      '✓ Career goals & expectations',
      '✓ Team dynamics & collaboration',
      '✓ Salary expectations & benefits clarity'
    ]
  }

  return Object.entries(rounds).map(([round, items]) => ({
    round,
    items
  }))
}

export function generate7DayPlan(extractedSkills) {
  const skills = extractedSkills || {}
  const hasCategory = (cat) => skills[cat] && Array.isArray(skills[cat]) && skills[cat].length > 0
  const hasDSA = hasCategory('Core CS')
  const hasWeb = hasCategory('Web')
  const hasCloud = hasCategory('Cloud/DevOps')
  const hasData = hasCategory('Data')

  const dayPlans = {
    1: {
      topic: 'Aptitude & Fundamentals',
      tasks: [
        '📊 Take an aptitude test (1 hour)',
        '📝 Review mathematical formulas',
        '🧠 Practice logical reasoning (30 mins)',
        ...(hasDSA ? ['🔢 Review basic data structures (arrays, linked lists)'] : []),
        '💡 Understand problem-solving approach'
      ]
    },
    2: {
      topic: 'Core CS Foundation',
      tasks: [
        '💾 Study DBMS basics (normalization, ACID)',
        '🖥️ Review OS concepts (processes, threads, memory)',
        ...(hasData ? ['🗄️ SQL basics (SELECT, JOIN, indices)'] : []),
        '🔗 Networking fundamentals (OSI model, protocols)',
        '✍️ Document key concepts'
      ]
    },
    3: {
      topic: 'DSA Deep Dive',
      tasks: [
        ...(hasDSA ? [
          '⚙️ Study sorting algorithms (merge, quick sort)',
          '🌳 Tree & graph basics (BFS, DFS)',
          '💪 Solve 5 easy DSA problems',
          '📚 Understand space-time complexity',
          '🧩 Practice problem decomposition'
        ] : [
          '💻 Language syntax and features deep dive',
          '🔄 Practice coding 3 small programs',
          '📖 Study 1 design pattern',
          '✅ Code review and optimization',
          '🧪 Write basic unit tests'
        ])
      ]
    },
    4: {
      topic: 'Coding Practice Sprint',
      tasks: [
        '🎯 Solve 8+ medium DSA problems',
        ...(hasWeb ? ['⚛️ Practice frontend state management'] : []),
        ...(hasData ? ['🔎 Write complex SQL queries with joins'] : []),
        ...(hasCloud ? ['☁️ Deploy a simple app to cloud'] : []),
        '🐛 Debug and optimize solutions',
        '📝 Maintain a problem solving journal'
      ]
    },
    5: {
      topic: 'Projects & Resume Alignment',
      tasks: [
        '📂 Update GitHub with clean, documented code',
        ...(hasWeb ? ['🌐 Ensure live project demo works'] : []),
        ...(hasCloud ? ['☁️ Ensure project is cloud-deployed'] : []),
        '📄 Tailor resume to job description',
        '✨ Add 1-2 relevant projects to profile',
        '🎓 Create concise project descriptions'
      ]
    },
    6: {
      topic: 'Mock Interview & Questions',
      tasks: [
        '💬 Prepare answers to 10 likely interview questions',
        '🎤 Practice explaining solutions verbally',
        '⏱️ Time yourself for each answer (5-10 mins)',
        '📹 Record yourself (if comfortable) for review'
      ]
    },
    7: {
      topic: 'Revision & Weak Areas',
      tasks: [
        '🔄 Revisit weak DSA topics',
        '❓ Review common interview questions',
        '📋 Final resume review',
        '🧘 Mock full interview (tech + HR)',
        '✅ Final preparation checklist',
        '💪 Confidence building and final tips'
      ]
    }
  }

  return Object.entries(dayPlans).map(([dayNum, { topic, tasks }]) => ({
    day: parseInt(dayNum, 10),
    focus: topic,
    tasks
  }))
}

export function generateInterviewQuestions(extractedSkills) {
  const detected = extractedSkills || {}
  const questions = []

  // Core CS Questions
  if (detected['Core CS']) {
    questions.push(
      'Explain the difference between an array and a linked list. When would you use each?',
      'How does binary search work and what is its time complexity? Can you code it?',
      'What is the difference between a process and a thread? How do you manage concurrency?',
      'Explain what ACID properties are in databases and why they matter.'
    )
  }

  // DSA specific
  if (detected['Core CS'] && detected['Core CS'].some(s => s.includes('dsa') || s.includes('algorithm'))) {
    questions.push(
      'How would you find the longest palindromic substring in O(n) time?',
      'Explain the merge sort algorithm and why it\'s O(n log n).'
    )
  }

  // Language Questions
  if (detected['Languages']?.includes('java')) {
    questions.push('Explain Java memory management: heap vs stack. How does garbage collection work?')
  }
  if (detected['Languages']?.includes('python')) {
    questions.push('Explain list comprehension and when you\'d use it over a loop for efficiency.')
  }
  if (detected['Languages']?.some(l => ['javascript', 'typescript'].includes(l))) {
    questions.push('Explain async/await and how it differs from promises. When would you use each?')
  }

  // Web Questions
  if (detected['Web']?.includes('react')) {
    questions.push(
      'Explain React hooks and the difference between useState and useEffect.',
      'How does virtual DOM improve performance? What are the limitations?'
    )
  }
  if (detected['Web']?.includes('node.js')) {
    questions.push('Explain the Node.js event loop. How does it handle asynchronous operations?')
  }

  // Database Questions
  if (detected['Data']?.some(d => ['sql', 'postgres', 'mysql'].includes(d))) {
    questions.push(
      'What are database indices and how do they improve query performance? Trade-offs?',
      'Explain normalization and the different normal forms. When would you denormalize?'
    )
  }
  if (detected['Data']?.includes('mongodb')) {
    questions.push('Compare relational vs NoSQL databases. When would you use MongoDB over SQL?')
  }

  // Cloud/DevOps Questions
  if (detected['Cloud/DevOps']?.includes('docker')) {
    questions.push('Explain containerization with Docker. What\'s the difference between a container and a VM?')
  }
  if (detected['Cloud/DevOps']?.includes('kubernetes')) {
    questions.push('What is Kubernetes and how does it manage container orchestration at scale?')
  }

  // System Design
  if (questions.length > 0) {
    questions.push('Design a scalable URL shortener service. What are the key components?')
  }

  // Generic fallback
  if (questions.length < 10) {
    const generic = [
      'Tell me about your most challenging project and what you learned.',
      'How do you approach learning a new technology or framework?',
      'Describe your problem-solving approach for an unknown problem.',
      'What makes a good software engineer in your opinion?',
      'How do you handle code reviews and feedback from peers?'
    ]
    questions.push(...generic.slice(0, 10 - questions.length))
  }

  return questions.slice(0, 10)
}

export function generateAnalysis(jdText, company, role) {
  const extractedSkills = extractSkills(jdText)
  const baseScore = calculateReadinessScore(jdText, company, role)
  const checklist = generateRoundChecklist(extractedSkills)
  const plan = generate7DayPlan(extractedSkills)
  const questions = generateInterviewQuestions(extractedSkills)

  return {
    extractedSkills,
    baseScore,
    checklist,
    plan,
    questions
  }
}
