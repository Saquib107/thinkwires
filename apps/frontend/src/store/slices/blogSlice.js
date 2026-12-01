import API_BASE from '../../utils/apiConfig';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import featuredImgAsset from '../../assets/blog_ai_gcc_dashboard.jpg';

// Resolved safely via apiConfig (defaults to relative '/api' on production)
// API_BASE is imported above

export const fetchArticles = createAsyncThunk(
  'blog/fetchArticles',
  async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      if (params.q) queryParams.append('q', params.q);
      if (
        params.category &&
        params.category !== 'all' &&
        params.category !== 'All' &&
        !params.category.startsWith('All Insights')
      ) {
        queryParams.append('category', params.category);
      }

      const queryString = queryParams.toString();
      const response = await fetch(
        `${API_BASE}/articles${queryString ? `?${queryString}` : ''}`
      );
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (err) {
      return null;
    }
  }
);

export const fetchFeaturedArticle = createAsyncThunk(
  'blog/fetchFeaturedArticle',
  async () => {
    try {
      const response = await fetch(`${API_BASE}/articles/featured`);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (err) {
      return null;
    }
  }
);

export const fetchResearchers = createAsyncThunk(
  'blog/fetchResearchers',
  async () => {
    try {
      const response = await fetch(`${API_BASE}/articles/researchers`);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (err) {
      return null;
    }
  }
);

export const subscribeNewsletter = createAsyncThunk(
  'blog/subscribeNewsletter',
  async (data) => {
    try {
      const response = await fetch(`${API_BASE}/articles/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (err) {
      return null;
    }
  }
);

const featuredFlagshipArticle = {
  id: 'featured-flagship-1',
  featured: true,
  title:
    'Beyond the Code: How Data Science and AI Are Engine-Building the New India',
  excerpt:
    "India's tech story is undergoing a fundamental structural pivot. The nation is shifting from being the back-office support system for global tech to becoming the primary engine for global R&D and indigenous AI innovations. Over the next five years, data science will evolve from passive business intelligence into an infrastructure-level driver of governance, industry, and economic mobility.",
  primaryFinding:
    'Global GCC capability share in tier-1 Indian centers rose from 24% maintenance to 68% high-order machine learning IP generation in 2026.',
  category: 'AI & Data Science',
  categoryColor: '#2563EB',
  categories: [
    { name: 'AI & Data Science', bg: '#dbeafe', color: '#1e40af' },
    { name: 'GCC Trends', bg: '#f1f5f9', color: '#475569' },
    { name: 'Strategic Shift', bg: '#dcfce7', color: '#166534' },
  ],
  author: {
    name: 'Research & Advisory Team',
    role: 'Macro Technology Practice',
  },
  publishedAt: 'Sep 16, 2026',
  readTime: '12 min read',
  imageUrl: featuredImgAsset,
};

const figmaArticlesGrid = [
  {
    id: 'nov-2026-tech-bulletin',
    slug: 'november-2026-technology-bulletin-ai-cloud-cybersecurity',
    featured: false,
    badge: 'Technology Bulletin',
    badgeBg: '#dbeafe',
    badgeColor: '#1e40af',
    readTime: '7 min read',
    publishedAt: '2026-11-30T10:00:00.000Z',
    subCategory: 'AI, Cloud & Cybersecurity',
    title:
      'November 2026 Technology Bulletin: AI, Cloud & Cybersecurity – The Changing Digital Landscape',
    summary:
      'Technology Matters. People Matter More. Explore how Artificial Intelligence, Multi-Cloud Security, Cybersecurity, and AI Governance are reshaping enterprise operations and 2027 talent priorities.',
    excerpt:
      'Technology Matters. People Matter More. Explore how Artificial Intelligence, Multi-Cloud Security, Cybersecurity, and AI Governance are reshaping enterprise operations and 2027 talent priorities.',
    body: [
      '<p><em>Technology Matters. People Matter More.</em></p>',
      '<h3>Introduction: A New Era of Intelligent and Secure Technology</h3>',
      '<p>The technology landscape is evolving rapidly. November 2026 has highlighted how Artificial Intelligence (AI), Cloud Computing and Cybersecurity are becoming increasingly interconnected, influencing how organizations operate, innovate and protect their digital ecosystems.</p>',
      '<p>As enterprises accelerate digital transformation and integrate Generative AI into business operations, they are discovering new opportunities for efficiency, automation and growth. However, these advancements also introduce sophisticated cyber risks, cloud security challenges and increasing requirements for responsible AI governance.</p>',
      '<p>At Thinkwires Technology, we explore the major technology developments shaping November 2026 and their implications for businesses preparing for the future.</p>',
      '<h3>1. Artificial Intelligence: Innovation Meets Emerging Cyber Threats</h3>',
      '<p>Artificial Intelligence continues to transform software development, business automation and cybersecurity operations. However, the growing adoption of autonomous AI agents is creating new security considerations.</p>',
      '<p>Some of the important developments include:</p>',
      '<ul>',
      '<li>Increasing use of agentic AI frameworks and automated cyber activities.</li>',
      '<li>Growing concerns around LLMJacking and unauthorized access to enterprise AI resources.</li>',
      '<li>Expansion of AI-powered threat detection and vulnerability analysis.</li>',
      '<li>New software supply-chain risks associated with AI development tools.</li>',
      '</ul>',
      '<p>Organizations must recognize AI models, APIs and autonomous agents as critical business assets. Strong access management, continuous monitoring and responsible AI governance will be essential.</p>',
      '<h3>2. Cloud Computing: The Rise of Multi-Cloud Security</h3>',
      '<p>Cloud adoption continues to expand, with enterprises increasingly operating across Amazon Web Services (AWS), Microsoft Azure and Google Cloud Platform.</p>',
      '<p>The growing emphasis on multi-cloud security reflects the need for unified infrastructure visibility, automated monitoring and consistent compliance management.</p>',
      '<p>Organizations must invest in professionals with expertise in cloud architecture, infrastructure security, cloud-native applications and DevSecOps.</p>',
      '<p>Cross-platform cloud expertise will become an increasingly important competitive advantage.</p>',
      '<h3>3. Cybersecurity: Emerging Risks and Infrastructure Protection</h3>',
      '<p>Cybersecurity remains a critical concern as threats extend beyond traditional IT infrastructure.</p>',
      '<p>Key areas requiring attention include:</p>',
      '<ul>',
      '<li><strong>Cloud credential compromise:</strong> Exposed third-party credentials highlight the importance of access management and regular credential rotation.</li>',
      '<li><strong>AI development tool security:</strong> Vulnerabilities in developer tools and extensions can expose enterprise software environments.</li>',
      '<li><strong>Industrial IoT security:</strong> Connected industrial systems require stronger protection and network segmentation.</li>',
      '<li><strong>Infrastructure outages:</strong> Business continuity, disaster recovery and backup systems are essential for operational resilience.</li>',
      '</ul>',
      '<p>Cybersecurity must become an organization-wide responsibility involving IT teams, vendors, developers and business leadership.</p>',
      '<h3>4. Critical Vulnerabilities: Why Timely Patching Matters</h3>',
      '<p>Proactive vulnerability management is essential for reducing enterprise exposure.</p>',
      '<p>Organizations should closely monitor security advisories relating to PHP vulnerabilities, SonicWall SSL-VPN environments, PaperCut print servers, open-source AI gateways and industrial control systems.</p>',
      '<p>Maintaining updated asset inventories, prioritizing actively exploited vulnerabilities and implementing timely security patches should remain essential security practices.</p>',
      '<h3>5. AI Governance: Balancing Innovation with Responsibility</h3>',
      '<p>As AI adoption accelerates, regulatory oversight, accountability and transparency are becoming increasingly important.</p>',
      '<p>Developments across India, the European Union and the United States highlight the growing focus on AI security, risk assessment, responsible deployment and cybersecurity resilience.</p>',
      '<p>Enterprises operating globally must establish clear AI governance policies, evaluate third-party AI solutions and ensure that their technology practices align with applicable regulatory requirements.</p>',
      '<h3>6. What Should Enterprises Prioritize?</h3>',
      '<p>Businesses preparing for the next phase of digital transformation should focus on four strategic priorities:</p>',
      '<h4>AI Security and Governance</h4>',
      '<ul>',
      '<li>Secure AI models, APIs and autonomous agents.</li>',
      '<li>Establish responsible AI usage policies.</li>',
      '<li>Monitor unusual AI workloads and API consumption.</li>',
      '</ul>',
      '<h4>Cloud Infrastructure Protection</h4>',
      '<ul>',
      '<li>Strengthen multi-cloud security.</li>',
      '<li>Implement least-privilege access controls.</li>',
      '<li>Monitor cloud configurations and exposed credentials.</li>',
      '</ul>',
      '<h4>Supply-Chain Security</h4>',
      '<ul>',
      '<li>Evaluate third-party technology providers.</li>',
      '<li>Secure software development pipelines.</li>',
      '<li>Strengthen credential and access management.</li>',
      '</ul>',
      '<h4>Workforce Development</h4>',
      '<ul>',
      '<li>Invest in AI and cybersecurity capabilities.</li>',
      '<li>Strengthen DevSecOps and cloud security expertise.</li>',
      '<li>Develop AI governance and risk management skills.</li>',
      '</ul>',
      '<h3>7. The Talent Perspective: Skills That Will Shape 2027</h3>',
      '<p>Technology transformation requires more than advanced platforms. It requires specialized professionals who can design, implement, secure and manage complex digital environments.</p>',
      '<p>Demand is expected to remain significant across:</p>',
      '<ul>',
      '<li>AI/ML Engineers</li>',
      '<li>Generative AI and LLM Security Specialists</li>',
      '<li>Cloud Security Architects</li>',
      '<li>DevSecOps and MLOps Engineers</li>',
      '<li>Cybersecurity Analysts</li>',
      '<li>Threat Intelligence Specialists</li>',
      '<li>Data Engineers</li>',
      '<li>AI Governance Professionals</li>',
      '<li>Multi-Cloud Infrastructure Specialists</li>',
      '</ul>',
      '<p>At Thinkwires Technology, we believe that technology innovation and specialized talent go hand in hand. Connecting organizations with the right expertise will be essential to building future-ready teams.</p>',
      '<h3>Looking Ahead: Technology Trends to Watch in 2027</h3>',
      '<p>As organizations move towards 2027, several developments deserve attention:</p>',
      '<ul>',
      '<li>Greater adoption of autonomous AI agents.</li>',
      '<li>Increased focus on AI model security and governance.</li>',
      '<li>Expansion of multi-cloud security architectures.</li>',
      '<li>Growing adoption of AI-powered cybersecurity.</li>',
      '<li>Deeper integration of security into software development.</li>',
      '<li>Increasing demand for specialized AI, cloud and cybersecurity professionals.</li>',
      '</ul>',
      '<h3>Conclusion: Building a Secure and Intelligent Digital Future</h3>',
      '<p>November 2026 reinforces an important message: the future of technology will be defined not only by innovation but also by security, resilience and the people behind it.</p>',
      '<p>Enterprises that combine intelligent automation, secure cloud infrastructure, proactive cybersecurity and specialized talent will be better positioned to navigate the evolving digital landscape.</p>',
      '<p>Thinkwires Technology remains committed to connecting technology expertise, business solutions and specialized talent to help organizations move forward with confidence.</p>',
      '<p><strong>Technology Matters. People Matter More.</strong></p>',
      '<h3>Stay Connected with Thinkwires Technology</h3>',
      '<p>Website: <a href="https://www.thinkwires.com" target="_blank" rel="noopener noreferrer">https://www.thinkwires.com</a><br />Careers: <a href="https://www.thinkwires.com/career" target="_blank" rel="noopener noreferrer">https://www.thinkwires.com/career</a><br />Email: <a href="mailto:hr@thinkwires.com">hr@thinkwires.com</a></p>',
      '<p>#Thinkwires #TechnologyBulletin #ArtificialIntelligence #AITrends2026 #CloudComputing #CyberSecurity #CloudSecurity #GenerativeAI #AIGovernance #DigitalTransformation #DevSecOps #TechnologyTrends2027 #TalentAcquisition</p>',
    ].join('\n'),
    telemetry: {
      type: 'box-split',
      label1: 'CORE FOCUS',
      value1: 'AI • Cloud • Sec',
      badgeLabel: '2027 Outlook',
      badgeValue: '9 High-Demand Roles',
      boxBg: '#eff6ff',
    },
    author: {
      initials: 'TW',
      name: 'Thinkwires Research Team',
      role: 'Technology Advisory Practice',
    },
    category: 'AI & Tech Trends',
    tags: [
      'Thinkwires',
      'TechnologyBulletin',
      'ArtificialIntelligence',
      'AITrends2026',
      'CloudComputing',
      'CyberSecurity',
      'CloudSecurity',
      'GenerativeAI',
      'AIGovernance',
      'DigitalTransformation',
      'DevSecOps',
      'TechnologyTrends2027',
      'TalentAcquisition',
    ],
    featuredImageUrl: '/images/blog-nov-2026-tech-bulletin.jpg',
    imageUrl: '/images/blog-nov-2026-tech-bulletin.jpg',
  },
  {
    id: 'card-1',
    featured: false,
    badge: 'Market Report',
    badgeBg: '#dbeafe',
    badgeColor: '#1e40af',
    readTime: '8 min read',
    publishedAt: 'Aug 26, 2026',
    subCategory: 'Talent Benchmarks',
    title:
      "India's IT Job Market in 2026: Hiring Is Recovering — So Why Are Candidates Getting Fewer Responses?",
    excerpt:
      'The latest available India IT hiring data and market signals as of August 2026. The important finding is that the market is not simply "low hiring" — it is a...',
    telemetry: {
      type: 'box-split',
      label1: 'CONVERSION GAP',
      value1: '1:47 Ratio',
      badgeLabel: 'Selective Bias',
      badgeValue: 'Specialized vs General',
      boxBg: '#fae8ff',
    },
    author: {
      initials: 'AN',
      name: 'Ananya Roy',
      avatar:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
    },
    category: 'IT Job Market Reports',
    featuredImageUrl:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    imageUrl:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'card-2',
    featured: false,
    badge: 'AI Recruitment',
    badgeBg: '#ede9fe',
    badgeColor: '#5b21b6',
    readTime: '10 min read',
    publishedAt: 'Aug 01, 2026',
    subCategory: 'Recruitment Operations',
    title:
      "AI Recruitment in Q1 2026: Smarter Hiring, Longer Wait Times—What's Really Happening?",
    excerpt:
      'Organizations are leveraging AI to automate sourcing, resume screening, and scheduling. While efficiency has improved, a paradoxical...',
    telemetry: {
      type: 'chart-trend',
      label1: 'AVG. CYCLE SHIFT',
      value1: '+11 Days',
      boxBg: '#fee2e2',
    },
    author: {
      initials: 'KR',
      name: 'Karthik Ram',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    },
    category: 'AI & Tech Trends',
    featuredImageUrl:
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80',
    imageUrl:
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'card-3',
    featured: false,
    badge: 'GCC Economics',
    badgeBg: '#dcfce7',
    badgeColor: '#166534',
    readTime: '6 min read',
    publishedAt: 'Jun 23, 2026',
    subCategory: 'Cost Optimization',
    title:
      'Why Are GCCs Still Paying More for Talent Acquisition Than They Need To?',
    excerpt:
      'The GCC ecosystem in India has evolved dramatically over the last decade. Yet, when it comes to talent acquisition, many organizations...',
    telemetry: {
      type: 'box-split',
      label1: 'SPEND LEAKAGE',
      value1: '28% Overhead',
      badgeLabel: 'New Aggregator Model',
      badgeValue: 'EOR & Dedicated Pods',
      boxBg: '#f3e8ff',
    },
    author: {
      initials: 'VS',
      name: 'Vikramjit Singh',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    },
    category: 'GCC Strategy',
    featuredImageUrl:
      'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80',
    imageUrl:
      'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'card-4',
    featured: false,
    badge: 'Market Power Shift',
    badgeBg: '#dbeafe',
    badgeColor: '#1e40af',
    readTime: '7 min read',
    publishedAt: 'May 23, 2026',
    subCategory: 'Enterprise Tech',
    title:
      'Why GCC Hiring Is Taking the Upper Hand in the Indian IT Market Over Traditional Service Providers',
    excerpt:
      'Traditional IT service providers that once dominated the market are now facing strong competition from Global Capability Centers...',
    telemetry: {
      type: 'box-split',
      label1: 'TALENT MIGRATION',
      value1: '64% Preference',
      badgeLabel: 'Product Ownership',
      badgeValue: 'vs Billable Hours',
      boxBg: '#e0f2fe',
    },
    author: {
      initials: 'RM',
      name: 'Rohan Mathur',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    },
    category: 'Workforce Culture',
    featuredImageUrl:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    imageUrl:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'card-5',
    featured: false,
    badge: 'Talent Ops Audit',
    badgeBg: '#e0e7ff',
    badgeColor: '#3730a3',
    readTime: '11 min read',
    publishedAt: 'Apr 11, 2026',
    subCategory: 'Evolution Study',
    title:
      'Manual Recruitment in 2025 vs AI Recruitment in 2026: The Evolution of Hiring',
    excerpt:
      'A comprehensive operational review comparing traditional resume parsing with generative skill matching, adaptive technical assessments, and...',
    telemetry: {
      type: 'progress-bar',
      label1: 'Administrative Work Reduction',
      value1: '72%',
      boxBg: '#f1f5f9',
    },
    author: {
      initials: 'SP',
      name: 'Shreya Patel',
      avatar:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    },
    category: 'Recruitment Operations',
    featuredImageUrl:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    imageUrl:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'card-6',
    featured: false,
    badge: 'Regional Index',
    badgeBg: '#dcfce7',
    badgeColor: '#15803d',
    readTime: '5 min read',
    publishedAt: 'Feb 05, 2026',
    subCategory: 'Urban Tech Clusters',
    title: 'IT Hiring Boom 2026: Bangalore Leads with 1.25 Lakh New Tech Jobs',
    excerpt:
      'Tech hiring is set to add 1.25 lakh jobs in 2026 propelled by AI, data architecture, and cybersecurity infrastructure. City-wise growth...',
    telemetry: {
      type: 'box-split',
      label1: 'BENGALURU HEADCOUNT',
      value1: '125,000+',
      badgeLabel: 'YOY Growth',
      badgeValue: '12-15% Expansion',
      boxBg: '#ecfdf5',
    },
    author: {
      initials: 'TW',
      name: 'Advisory Desk',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    },
    category: 'GCC Strategy',
    featuredImageUrl:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    imageUrl:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
  },
];

const figmaResearchers = [
  {
    id: 'res-1',
    name: 'Karthik Ram',
    role: 'Head of AI Advisory & Operations',
    organization:
      'Ex-Tier 1 Tech Architect, 14+ yrs in global talent pipelines',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'res-2',
    name: 'Ananya Roy',
    role: 'Director of GCC Market Intelligence',
    organization: 'Specializing in cross-border tech wage indexes & EOR',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'res-3',
    name: 'Vikramjit Singh',
    role: 'VP of Enterprise Solutions',
    organization: 'Advising North American and European Fortune 500 GCCs',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  },
];

const blogSlice = createSlice({
  name: 'blog',
  initialState: {
    articles: figmaArticlesGrid,
    featuredArticle: featuredFlagshipArticle,
    researchers: figmaResearchers,
    searchQuery: '',
    selectedCategory: 'all',
    sortBy: 'Latest',
    currentPage: 1,
    itemsPerPage: 6,
    newsletterSubmitted: false,
    bookmarkedArticles: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    toggleBookmark: (state, action) => {
      const articleId = action.payload;
      if (state.bookmarkedArticles.includes(articleId)) {
        state.bookmarkedArticles = state.bookmarkedArticles.filter(
          (id) => id !== articleId
        );
      } else {
        state.bookmarkedArticles.push(articleId);
      }
    },
    setNewsletterSubmitted: (state, action) => {
      state.newsletterSubmitted = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchArticles.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchArticles.fulfilled, (state, action) => {
        state.status = 'succeeded';
        if (action.payload && Array.isArray(action.payload)) {
          const pinned = figmaArticlesGrid[0];
          const params = action.meta?.arg || {};
          const query = (params.q || '').trim().toLowerCase();
          const cat = params.category || 'all';

          const matchesQuery =
            !query ||
            pinned.title.toLowerCase().includes(query) ||
            pinned.excerpt.toLowerCase().includes(query) ||
            pinned.category.toLowerCase().includes(query);

          const matchesCategory =
            !cat ||
            cat === 'all' ||
            cat === 'All' ||
            cat.startsWith('All Insights') ||
            cat === pinned.category ||
            cat === pinned.badge;

          const existingIdx = action.payload.findIndex(
            (a) =>
              a.id === pinned.id ||
              a.articleId === pinned.id ||
              a.slug === pinned.slug
          );

          if (existingIdx !== -1) {
            const existing = action.payload[existingIdx];
            const merged = {
              ...pinned,
              ...existing,
              body: existing.body || pinned.body,
              featuredImageUrl:
                existing.featuredImageUrl || pinned.featuredImageUrl,
              imageUrl: existing.imageUrl || pinned.imageUrl,
            };
            const rest = action.payload.filter((_, i) => i !== existingIdx);
            state.articles = [merged, ...rest];
          } else if (matchesQuery && matchesCategory) {
            state.articles = [pinned, ...action.payload];
          } else {
            state.articles = action.payload;
          }
        }
      })
      .addCase(fetchArticles.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchFeaturedArticle.fulfilled, (state, action) => {
        if (action.payload) {
          state.featuredArticle = action.payload;
        }
      })
      .addCase(fetchResearchers.fulfilled, (state, action) => {
        if (action.payload && Array.isArray(action.payload)) {
          state.researchers = action.payload;
        }
      })
      .addCase(subscribeNewsletter.fulfilled, (state, action) => {
        if (action.payload && action.payload.success) {
          state.newsletterSubmitted = true;
        }
      });
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  setCurrentPage,
  toggleBookmark,
  setNewsletterSubmitted,
} = blogSlice.actions;

export default blogSlice.reducer;
