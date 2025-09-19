export const MOCK_EXCLUDED_FEATURES = [
  {
    id: '1',
    name: 'Advanced Analytics',
    description: 'Machine learning-based spend analytics and predictions',
    reason: 'Complexity and timeline constraints',
    prdDetails: '',
    trdDetails: ''
  },
  {
    id: '2',
    name: 'Mobile App',
    description: 'Native mobile application for iOS and Android',
    reason: 'Budget limitations',
    prdDetails: '',
    trdDetails: ''
  },
  {
    id: '3',
    name: 'Real-time Notifications',
    description: 'Push notifications and real-time updates',
    reason: 'Technical complexity',
    prdDetails: '',
    trdDetails: ''
  }
];

export const MOCK_ER_NODES = [
  {
    id: '1',
    type: 'default',
    position: { x: 250, y: 50 },
    data: { 
      label: 'Users',
      fields: ['id (PK)', 'username', 'email', 'role', 'created_at'],
      description: 'System users with role-based access'
    },
  },
  {
    id: '2',
    type: 'default',
    position: { x: 50, y: 200 },
    data: { 
      label: 'Vendors',
      fields: ['id (PK)', 'name', 'contact_email', 'phone', 'rating', 'status'],
      description: 'Vendor management and ratings'
    },
  },
  {
    id: '3',
    type: 'default',
    position: { x: 450, y: 200 },
    data: { 
      label: 'Purchase Orders',
      fields: ['id (PK)', 'user_id (FK)', 'vendor_id (FK)', 'status', 'total_amount', 'created_at'],
      description: 'Purchase order workflow and tracking'
    },
  },
  {
    id: '4',
    type: 'default',
    position: { x: 250, y: 350 },
    data: { 
      label: 'Invoices',
      fields: ['id (PK)', 'po_id (FK)', 'amount', 'status', 'due_date', 'paid_at'],
      description: 'Invoice processing and payment tracking'
    },
  },
  {
    id: '5',
    type: 'default',
    position: { x: 650, y: 200 },
    data: { 
      label: 'Products',
      fields: ['id (PK)', 'name', 'category', 'price', 'vendor_id (FK)'],
      description: 'Product catalog and pricing'
    },
  },
];

export const MOCK_ER_EDGES = [
  { id: 'e1-3', source: '1', target: '3', label: 'creates', type: 'smoothstep' },
  { id: 'e2-3', source: '2', target: '3', label: 'fulfills', type: 'smoothstep' },
  { id: 'e3-4', source: '3', target: '4', label: 'generates', type: 'smoothstep' },
  { id: 'e2-5', source: '2', target: '5', label: 'supplies', type: 'smoothstep' },
];

export const MOCK_TRD_RESULT = {
  summary: 'Based on your uploaded document, I\'ve identified key requirements for a comprehensive procurement management system with vendor management, purchase order workflow, and automated invoice processing.',
  requirements: [
    'User authentication and role-based authorization system',
    'Vendor management portal with rating and performance tracking',
    'Purchase order workflow with approval chains',
    'Automated invoice processing and matching',
    'Real-time reporting and analytics dashboard',
    'Integration with existing ERP systems',
    'Audit trail and compliance reporting'
  ],
  timeline: '16-20 weeks development',
  budget: '$180,000 - $250,000 estimated',
  technicalSpecs: {
    architecture: 'Microservices with API Gateway',
    database: 'PostgreSQL with Redis caching',
    frontend: 'React with TypeScript',
    backend: 'Python FastAPI',
    deployment: 'Docker containers on AWS'
  }
};