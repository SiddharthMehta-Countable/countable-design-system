export interface ClientEngagement {
 id: string;
 type: string;
 periodEnd: string;
 status: 'In Progress' | 'New' | 'Completed' | 'Archived';
 hasRF?: boolean;
 dateCreated: string;
}

export interface Client {
 id: string;
 entityName: string;
 legalEntityName: string;
 entityType: string;
 status: 'Accepted' | 'Invite Now' | 'Pending' | 'Archived';
 integration: 'xero' | 'quickbooks' | 'connect' | 'none';
 contactName: string;
 contactPerson: string;
 engagementPartner: string;
 email: string;
 repository: string;
 assignedPartner: string;
 assignedTeam: string | null;
 businessPhone: string | null;
 cellPhone: string | null;
 engagements: ClientEngagement[];
 clientCountry: "ca" | "us";
 industryType?: string;
 hasQuebecPersonalInfo?: boolean;
 isUsTaxpayer?: boolean;
 groupName?: string;
 incorporationDate?: string;
 /** Only meaningful when entityType === "Trust" — which column of entityLabels.ts's terminology
 * table applies ("Unitholder"/"Declaration of trust" vs. "Beneficiary"/"Trust deed"). Defaults to
 * "other" (via getEntityLabels's own default param) when unset, matching every Trust client
 * created before this field existed. */
 trustVariant?: "unit" | "other";
}

export const ENTITY_TYPE_OPTIONS: { value: string; label: string }[] = [
 { value: 'corporation', label: 'Corporation' },
 { value: 'partnership', label: 'Partnership' },
 { value: 'sole-proprietor', label: 'Sole Proprietor' },
 { value: 'trust', label: 'Trust' },
];

export const ENTITY_TYPE_LABELS: Record<string, string> = Object.fromEntries(
 ENTITY_TYPE_OPTIONS.map(o => [o.value, o.label])
);

export const clientsData: Client[] = [
 {
  id: 'DEMO-NPM',
  entityName: 'Northline Precision',
  legalEntityName: 'Northline Precision Manufacturing Inc.',
  entityType: 'Corporation (CCPC)',
  status: 'Accepted',
  integration: 'quickbooks',
  contactName: 'Northline Demo',
  contactPerson: 'R. Chandra',
  engagementPartner: 'R. Chandra',
  email: 'demo@northlineprecision.ca',
  repository: 'Repository',
  assignedPartner: 'R. Chandra',
  assignedTeam: 'Audit Team',
  businessPhone: '905-555-0142',
  cellPhone: null,
  clientCountry: 'ca',
  groupName: 'Northline Holdings',
  industryType: 'Manufacturing',
  engagements: [
   { id: 'AUD-NPM-Dec312025', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2025', status: 'In Progress', hasRF: false, dateCreated: 'Jul 27, 2026 09:00 AM' },
  ],
 },
 {
  id: 'CR001',
  entityName: 'CR tickets',
  legalEntityName: 'CR Tickets Inc.',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'xero',
  contactName: 'Cr Tickets',
  contactPerson: 'Chris Roberts',
  engagementPartner: 'R. Chandra',
  email: 'crtick@yopmail.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: null,
  cellPhone: null,
  clientCountry: 'ca',
  groupName: 'Northline Holdings',
  industryType: 'Entertainment',
  engagements: [
   { id: 'AUD-CRT-Dec312024', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 15, 2025 09:00 AM' },
   { id: 'AUD-CRT-Dec312023', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2023', status: 'Completed', dateCreated: 'Jan 10, 2024 11:00 AM' },
   { id: 'COM-CRT-Dec312022', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2022', status: 'Archived', dateCreated: 'Feb 01, 2023 08:30 AM' },
   { id: 'COM-CRT-Dec312021', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2021', status: 'Archived', dateCreated: 'Mar 12, 2022 10:15 AM' },
  ],
 },
 {
  id: 'CR002',
  entityName: 'CSV client 41',
  legalEntityName: 'CSV Client 41 Ltd.',
  entityType: 'Corporation',
  status: 'Invite Now',
  integration: 'connect',
  contactName: 'Automation Team',
  contactPerson: 'Amanda Chen',
  engagementPartner: 'R. Chandra',
  email: 'csvclient41@yopmail.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: null,
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Technology',
  engagements: [
   { id: 'COM-CSV-Dec312024', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Dec 20, 2024 02:00 PM' },
   { id: 'COM-CSV-Dec312023', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2023', status: 'Archived', dateCreated: 'Jan 05, 2024 09:45 AM' },
  ],
 },
 {
  id: 'CR003',
  entityName: 'Source 41',
  legalEntityName: 'Source 41 Technologies Inc.',
  entityType: 'Corporation',
  status: 'Invite Now',
  integration: 'xero',
  contactName: 'Automation Team',
  contactPerson: 'Sarah Mitchell',
  engagementPartner: 'Praveen D.',
  email: 'source41@yopmail.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(416) 555-0134',
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Technology',
  engagements: [
   { id: 'AUD-S41-Mar312025', type: 'Audit (AUD)', periodEnd: 'Mar 31, 2025', status: 'In Progress', dateCreated: 'Apr 10, 2025 10:00 AM' },
   { id: 'AUD-S41-Mar312024', type: 'Audit (AUD)', periodEnd: 'Mar 31, 2024', status: 'Completed', dateCreated: 'Apr 08, 2024 09:30 AM' },
   { id: 'AUD-S41-Mar312023', type: 'Audit (AUD)', periodEnd: 'Mar 31, 2023', status: 'Archived', dateCreated: 'Apr 05, 2023 11:00 AM' },
   { id: 'COM-S41-Dec312022', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2022', status: 'Archived', dateCreated: 'Jan 20, 2023 08:00 AM' },
  ],
 },
 {
  id: 'CR004',
  entityName: 'Xero Vizhen',
  legalEntityName: 'Xero Vizhen Consulting Corp.',
  entityType: 'Corporation',
  status: 'Invite Now',
  integration: 'xero',
  contactName: 'Xero Vizhen',
  contactPerson: 'Victor Zhang',
  engagementPartner: 'R. Chandra',
  email: 'xerov@yopmail.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: null,
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Consulting',
  engagements: [
   { id: 'COM-XV-Jun302025', type: 'Compilation (COM)', periodEnd: 'Jun 30, 2025', status: 'In Progress', dateCreated: 'Jul 15, 2025 03:00 PM' },
   { id: 'COM-XV-Jun302024', type: 'Compilation (COM)', periodEnd: 'Jun 30, 2024', status: 'In Progress', hasRF: true, dateCreated: 'Jul 12, 2024 02:30 PM' },
   { id: 'COM-XV-Jun302023', type: 'Compilation (COM)', periodEnd: 'Jun 30, 2023', status: 'Completed', dateCreated: 'Jul 10, 2023 10:00 AM' },
   { id: 'COM-XV-Jun302022', type: 'Compilation (COM)', periodEnd: 'Jun 30, 2022', status: 'Archived', dateCreated: 'Jul 08, 2022 09:00 AM' },
   { id: 'COM-XV-Jun302021', type: 'Compilation (COM)', periodEnd: 'Jun 30, 2021', status: 'Archived', dateCreated: 'Jul 06, 2021 08:00 AM' },
   { id: 'COM-XV-Jun302020', type: 'Compilation (COM)', periodEnd: 'Jun 30, 2020', status: 'Archived', dateCreated: 'Jul 04, 2020 08:00 AM' },
   { id: 'COM-XV-Jun302019', type: 'Compilation (COM)', periodEnd: 'Jun 30, 2019', status: 'Archived', dateCreated: 'Jul 02, 2019 08:00 AM' },
  ],
 },
 {
  id: 'CR005',
  entityName: 'FST',
  legalEntityName: 'FST Financial Services Ltd.',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'xero',
  contactName: 'Fs Temps',
  contactPerson: 'Frank Summers',
  engagementPartner: 'R. Chandra',
  email: 'fst@yopmail.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(604) 555-0198',
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Financial Services',
  engagements: [
   { id: 'AUD-FST-Dec312024', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 20, 2025 08:00 AM' },
   { id: 'AUD-FST-Dec312023', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2023', status: 'Completed', dateCreated: 'Jan 18, 2024 09:00 AM' },
   { id: 'AUD-FST-Dec312022', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2022', status: 'Archived', dateCreated: 'Jan 15, 2023 10:00 AM' },
  ],
 },
 {
  id: 'CR006',
  entityName: 'Consolidated Shipping',
  legalEntityName: 'Consolidated Shipping & Logistics Corp.',
  entityType: 'Corporation',
  status: 'Invite Now',
  integration: 'connect',
  contactName: 'Test Toc',
  contactPerson: 'Thomas Chen',
  engagementPartner: 'Praveen D.',
  email: 'toc@yopmail.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: null,
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Logistics',
  engagements: [
   { id: 'COM-CON-Dec312024', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 21, 2026 09:00 AM' },
  ],
 },
 {
  id: 'CR007',
  entityName: 'uat 41 test',
  legalEntityName: 'UAT 41 Test Enterprises Inc.',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'quickbooks',
  contactName: 'Uat Test',
  contactPerson: 'Uma Thakkar',
  engagementPartner: 'Norbert Klein',
  email: 'uat41test@yopmail.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: 'Norbert',
  businessPhone: null,
  cellPhone: '(123) 456-7876',
  clientCountry: 'ca',
  industryType: 'Technology',
  engagements: [
   { id: 'COM-UAT-Dec312024', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Dec 15, 2024 01:00 PM' },
   { id: 'COM-UAT-Dec312023', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2023', status: 'Archived', dateCreated: 'Dec 10, 2023 10:00 AM' },
  ],
 },
 {
  id: 'GG001',
  entityName: 'Giggle & Goods Inc',
  legalEntityName: 'Giggle & Goods Inc',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'none',
  contactName: 'Falah Naeem',
  contactPerson: 'Falah Naeem',
  engagementPartner: 'R. Chandra',
  email: 'falah@gigglegoods.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: null,
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Retail',
  engagements: [
   { id: 'COM-GIG-Apr302026', type: 'Compilation (COM)', periodEnd: 'Apr 30, 2026', status: 'In Progress', dateCreated: 'Jun 28, 2026 02:10 AM' },
   { id: 'COM-GIG-Feb282026', type: 'Compilation (COM)', periodEnd: 'Feb 28, 2026', status: 'In Progress', dateCreated: 'Jun 12, 2026 07:18 PM' },
   { id: 'COM-GIG-Jun302022', type: 'Compilation (COM)', periodEnd: 'Jun 30, 2022', status: 'In Progress', hasRF: true, dateCreated: 'Aug 13, 2025 02:18 PM' },
   { id: 'COM-GIG-Dec312020', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2020', status: 'In Progress', dateCreated: 'Sep 16, 2025 12:21 PM' },
   { id: 'COM-GIG-Dec312024', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2024', status: 'Archived', dateCreated: 'Mar 10, 2026 02:49 PM' },
   { id: 'COM-GIG-Jun302021', type: 'Compilation (COM)', periodEnd: 'Jun 30, 2021', status: 'Archived', dateCreated: 'Aug 12, 2025 10:12 AM' },
  ],
 },
 {
  id: 'AP001',
  entityName: 'Ayasha Practice',
  legalEntityName: 'Ayasha Medical Practice Professional Corp.',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'xero',
  contactName: 'Ayasha Patel',
  contactPerson: 'Ayasha Patel',
  engagementPartner: 'Praveen D.',
  email: 'ayasha@ayashapractice.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: 'Lisa T.',
  businessPhone: '(905) 555-0172',
  cellPhone: '(905) 555-0173',
  clientCountry: 'ca',
  industryType: 'Healthcare',
  engagements: [
   { id: 'AUD-AYP-Dec312025', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2025', status: 'In Progress', dateCreated: 'Feb 01, 2026 10:00 AM' },
   { id: 'AUD-AYP-Dec312024', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2024', status: 'Completed', dateCreated: 'Jan 28, 2025 09:00 AM' },
   { id: 'AUD-AYP-Dec312023', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2023', status: 'Archived', dateCreated: 'Jan 25, 2024 08:00 AM' },
  ],
 },
 {
  id: 'MC001',
  entityName: 'Moncayo Inc',
  legalEntityName: 'Moncayo Enterprises Inc.',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'quickbooks',
  contactName: 'Marco Moncayo',
  contactPerson: 'Marco Moncayo',
  engagementPartner: 'R. Chandra',
  email: 'marco@moncayo.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(647) 555-0229',
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Real Estate',
  engagements: [
   { id: 'COM-MON-Sep302025', type: 'Compilation (COM)', periodEnd: 'Sep 30, 2025', status: 'In Progress', dateCreated: 'Oct 15, 2025 11:00 AM' },
   { id: 'COM-MON-Sep302024', type: 'Compilation (COM)', periodEnd: 'Sep 30, 2024', status: 'In Progress', hasRF: true, dateCreated: 'Oct 12, 2024 10:00 AM' },
   { id: 'COM-MON-Sep302023', type: 'Compilation (COM)', periodEnd: 'Sep 30, 2023', status: 'Archived', dateCreated: 'Oct 10, 2023 09:00 AM' },
  ],
 },
 {
  id: 'SL001',
  entityName: 'Shipping Line Inc.',
  legalEntityName: 'Shipping Line Inc.',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'xero',
  contactName: 'Robert Morrison',
  contactPerson: 'Robert Morrison',
  engagementPartner: 'Praveen D.',
  email: 'robert.morrison@shippingline.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: 'Audit Team A',
  businessPhone: '(416) 555-0101',
  cellPhone: null,
  clientCountry: 'ca',
  groupName: 'Morrison Logistics Group',
  industryType: 'Logistics',
  engagements: [
   { id: 'AUD-SL-Mar312024', type: 'Audit (AUD)', periodEnd: 'Mar 31, 2024', status: 'In Progress', dateCreated: 'Jan 21, 2026 10:00 AM' },
   { id: 'COM-CON-Dec312024', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 21, 2026 09:00 AM' },
   { id: 'AUD-SL-Mar312023', type: 'Audit (AUD)', periodEnd: 'Mar 31, 2023', status: 'Completed', dateCreated: 'Apr 05, 2023 10:00 AM' },
  ],
 },
 {
  id: 'HF001',
  entityName: 'Harbor Freight Logistics',
  legalEntityName: 'Harbor Freight Logistics LLC',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'xero',
  contactName: 'Dan Morrison',
  contactPerson: 'Dan Morrison',
  engagementPartner: 'Praveen D.',
  email: 'dan@harborfreight.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(310) 555-0188',
  cellPhone: null,
  clientCountry: 'us',
  groupName: 'Morrison Logistics Group',
  industryType: 'Logistics',
  isUsTaxpayer: true,
  engagements: [
   { id: 'AUD-US-Dec312024', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 20, 2025 08:00 AM' },
   { id: 'AUD-HF-Dec312023', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2023', status: 'Completed', dateCreated: 'Jan 15, 2024 09:00 AM' },
  ],
 },
 {
  id: 'QB001',
  entityName: 'QB 40.1',
  legalEntityName: 'QB 40.1 Holdings Corp.',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'quickbooks',
  contactName: 'Quickbooks Admin',
  contactPerson: 'Quinn Bremer',
  engagementPartner: 'R. Chandra',
  email: 'qb@qb40.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: null,
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Financial Services',
  engagements: [
   { id: 'COM-QB-Dec312025', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2025', status: 'In Progress', hasRF: true, dateCreated: 'Jan 16, 2026 01:15 PM' },
   { id: 'COM-QB-Dec312024', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 13, 2026 01:36 AM' },
   { id: 'COM-QB-Jan142026', type: 'Compilation (COM)', periodEnd: 'Jan 14, 2026', status: 'New', dateCreated: 'Jan 13, 2026 04:36 AM' },
  ],
 },
 {
  id: 'TF001',
  entityName: 'Tofino Fisheries',
  legalEntityName: 'Tofino Fisheries & Seafood Co. Ltd.',
  entityType: 'Corporation',
  status: 'Invite Now',
  integration: 'none',
  contactName: 'Tom Fischer',
  contactPerson: 'Tom Fischer',
  engagementPartner: 'R. Chandra',
  email: 'tom@tofinofisheries.ca',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(250) 555-0144',
  cellPhone: '(250) 555-0145',
  clientCountry: 'ca',
  industryType: 'Agriculture',
  engagements: [
   { id: 'COM-TOF-Mar312025', type: 'Compilation (COM)', periodEnd: 'Mar 31, 2025', status: 'In Progress', dateCreated: 'Apr 20, 2025 09:00 AM' },
   { id: 'COM-TOF-Mar312024', type: 'Compilation (COM)', periodEnd: 'Mar 31, 2024', status: 'Archived', dateCreated: 'Apr 18, 2024 10:00 AM' },
  ],
 },
 {
  id: 'RV001',
  entityName: 'Riviera Wellness',
  legalEntityName: 'Riviera Wellness Centers Inc.',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'xero',
  contactName: 'Renata Vasquez',
  contactPerson: 'Renata Vasquez',
  engagementPartner: 'R. Chandra',
  email: 'renata@rivierawellness.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: 'Lisa T.',
  businessPhone: '(514) 555-0217',
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Healthcare',
  engagements: [
   { id: 'AUD-RIV-Jun302025', type: 'Audit (AUD)', periodEnd: 'Jun 30, 2025', status: 'In Progress', dateCreated: 'Jul 10, 2025 11:00 AM' },
   { id: 'AUD-RIV-Jun302024', type: 'Audit (AUD)', periodEnd: 'Jun 30, 2024', status: 'Completed', dateCreated: 'Jul 08, 2024 10:00 AM' },
   { id: 'AUD-RIV-Jun302023', type: 'Audit (AUD)', periodEnd: 'Jun 30, 2023', status: 'Archived', dateCreated: 'Jul 05, 2023 09:00 AM' },
  ],
 },
 {
  id: 'PT001',
  entityName: 'Pinnacle Tech',
  legalEntityName: 'Pinnacle Technology Solutions Corp.',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'quickbooks',
  contactName: 'Peter Tang',
  contactPerson: 'Peter Tang',
  engagementPartner: 'Praveen D.',
  email: 'peter@pinnacletech.io',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(778) 555-0263',
  cellPhone: '(778) 555-0264',
  clientCountry: 'ca',
  industryType: 'Technology',
  engagements: [
   { id: 'AUD-PIN-Dec312025', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2025', status: 'New', dateCreated: 'Jan 05, 2026 08:00 AM' },
   { id: 'AUD-PIN-Dec312024', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 03, 2025 09:00 AM' },
  ],
 },
 {
  id: 'NV001',
  entityName: 'NorthView Properties',
  legalEntityName: 'NorthView Properties & Development Ltd.',
  entityType: 'Corporation',
  status: 'Invite Now',
  integration: 'connect',
  contactName: 'Nancy Varga',
  contactPerson: 'Nancy Varga',
  engagementPartner: 'Ayesha Naaz',
  email: 'nancy@northviewprop.ca',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(613) 555-0309',
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Real Estate',
  engagements: [
   { id: 'AUD-NVP-Dec312024', type: 'Audit (AUD)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Feb 14, 2025 02:00 PM' },
  ],
 },
 {
  id: 'BK001',
  entityName: 'Borealis Kitchen',
  legalEntityName: 'Borealis Kitchen & Catering Inc.',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'xero',
  contactName: 'Boris Kelman',
  contactPerson: 'Boris Kelman',
  engagementPartner: 'R. Chandra',
  email: 'boris@borealiskitchen.ca',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(780) 555-0341',
  cellPhone: '(780) 555-0342',
  clientCountry: 'ca',
  industryType: 'Food & Beverage',
  engagements: [
   { id: 'COM-BOR-Jun302025', type: 'Compilation (COM)', periodEnd: 'Jun 30, 2025', status: 'In Progress', dateCreated: 'Jul 20, 2025 10:30 AM' },
   { id: 'COM-BOR-Jun302024', type: 'Compilation (COM)', periodEnd: 'Jun 30, 2024', status: 'Completed', dateCreated: 'Jul 18, 2024 09:30 AM' },
  ],
 },
 {
  id: 'EL001',
  entityName: 'Evergreen Labs',
  legalEntityName: 'Evergreen Laboratories Corp.',
  entityType: 'Corporation',
  status: 'Accepted',
  integration: 'xero',
  contactName: 'Elena Larson',
  contactPerson: 'Elena Larson',
  engagementPartner: 'Praveen D.',
  email: 'elena@evergreenlabs.com',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: 'Audit Team A',
  businessPhone: '(604) 555-0412',
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Technology',
  engagements: [
   { id: 'AUD-EVG-Mar312026', type: 'Audit (AUD)', periodEnd: 'Mar 31, 2026', status: 'New', dateCreated: 'Apr 02, 2026 08:00 AM' },
   { id: 'AUD-EVG-Mar312025', type: 'Audit (AUD)', periodEnd: 'Mar 31, 2025', status: 'Completed', dateCreated: 'Apr 01, 2025 09:00 AM' },
   { id: 'AUD-EVG-Mar312024', type: 'Audit (AUD)', periodEnd: 'Mar 31, 2024', status: 'Archived', dateCreated: 'Mar 28, 2024 10:00 AM' },
  ],
 },
 {
  id: 'MH001',
  entityName: 'Maple Hill Farms',
  legalEntityName: 'Maple Hill Farms & Agriculture Co.',
  entityType: 'Corporation',
  status: 'Invite Now',
  integration: 'none',
  contactName: 'Margaret Hill',
  contactPerson: 'Margaret Hill',
  engagementPartner: 'Ayesha Naaz',
  email: 'margaret@maplehillfarms.ca',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(519) 555-0488',
  cellPhone: '(519) 555-0489',
  clientCountry: 'ca',
  industryType: 'Agriculture',
  engagements: [
   { id: 'COM-MHF-Dec312024', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 10, 2025 08:00 AM' },
  ],
 },
 // Committed Partnership/Trust demo fixtures (doc section 4 item 9 — seed data) — give every
 // Partnership/Trust surface (worksheet, capital statement, letters) a real, permanent example to
 // verify against instead of ad hoc data created and deleted each session. Two years each, so
 // year-over-year roll-forward has real prior-engagement data to carry forward from; the
 // Partnership fixture also carries a participant admitted mid-year (Priya Nandan).
 {
  id: 'DEMO-WCP',
  entityName: 'Willow Creek Partners',
  legalEntityName: 'Willow Creek Partners LLP',
  entityType: 'Partnership',
  status: 'Accepted',
  integration: 'none',
  contactName: 'Alex Rivera',
  contactPerson: 'Alex Rivera',
  engagementPartner: 'R. Chandra',
  email: 'alex@willowcreekpartners.ca',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(604) 555-0271',
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Professional Services',
  engagements: [
   { id: 'COM-WCP-Dec312024', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 15, 2025 09:00 AM' },
   { id: 'COM-WCP-Dec312023', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2023', status: 'Completed', dateCreated: 'Jan 12, 2024 09:00 AM' },
   { id: 'REV-WCP-Dec312024', type: 'Review (REV)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 15, 2025 09:00 AM' },
   { id: 'T5013-WCP-Dec312024', type: 'T5013 (Partnerships)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 15, 2025 09:00 AM' },
  ],
 },
 {
  id: 'DEMO-BFT',
  entityName: 'Birchwood Family Trust',
  legalEntityName: 'Birchwood Family Trust',
  entityType: 'Trust',
  status: 'Accepted',
  integration: 'none',
  contactName: 'Taylor Novak',
  contactPerson: 'Taylor Novak',
  engagementPartner: 'R. Chandra',
  email: 'taylor@birchwoodtrust.ca',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(416) 555-0319',
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Trust/Estate',
  engagements: [
   { id: 'COM-BFT-Dec312024', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 15, 2025 09:00 AM' },
   { id: 'COM-BFT-Dec312023', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2023', status: 'Completed', dateCreated: 'Jan 12, 2024 09:00 AM' },
   { id: 'REV-BFT-Dec312024', type: 'Review (REV)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 15, 2025 09:00 AM' },
   { id: 'T3-BFT-Dec312024', type: 'T3 (Trusts)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 15, 2025 09:00 AM' },
  ],
 },
 // Modeled on a real client-provided Statement of Partners' Capital (B&C Health Partnership) —
 // two corporate partners (professional corporations, not individuals) with a plain profit %
 // split and no General/Limited structure at all, proving hasActualClassSplit's "no split unless
 // the data actually has one" fix and the corporate participantType end to end.
 // PO preview fixture (Dec 2026 regroup) — a simple two-GP/one-LP real-estate partnership,
 // modeled on the scenario walked through with Darren on the 11/28 client call, so the PO can
 // click through the real Trial Balance / Partnership Agreement & Capital / Statement of
 // Partners' Capital pages end to end instead of a mocked-up preview. Purely additive — doesn't
 // touch the WCP/BFT/BCH fixtures above.
 {
  id: 'DEMO-HBV',
  entityName: 'Harborview Properties Partnership',
  legalEntityName: 'Harborview Properties Partnership',
  entityType: 'Partnership',
  status: 'Accepted',
  integration: 'none',
  contactName: 'Jordan Blake',
  contactPerson: 'Jordan Blake',
  engagementPartner: 'R. Chandra',
  email: 'jordan@harborviewproperties.ca',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(778) 555-0164',
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Real Estate',
  engagements: [
   { id: 'COM-HBV-Dec312025', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2025', status: 'In Progress', dateCreated: 'Jan 15, 2026 09:00 AM' },
  ],
 },
 {
  id: 'DEMO-BCH',
  entityName: 'B&C Health Partnership',
  legalEntityName: 'B&C Health Partnership',
  entityType: 'Partnership',
  status: 'Accepted',
  integration: 'none',
  contactName: 'Alan Chan',
  contactPerson: 'Alan Chan',
  engagementPartner: 'R. Chandra',
  email: 'alan@bchealthpartnership.ca',
  repository: 'Repository',
  assignedPartner: 'Cpt',
  assignedTeam: null,
  businessPhone: '(905) 555-0147',
  cellPhone: null,
  clientCountry: 'ca',
  industryType: 'Professional Services',
  engagements: [
   { id: 'COM-BCH-Dec312024', type: 'Compilation (COM)', periodEnd: 'Dec 31, 2024', status: 'In Progress', dateCreated: 'Jan 15, 2025 09:00 AM' },
  ],
 },
];

export const CLIENT_GROUPS_KEY = 'cds_client_groups_v1';
export const CLIENTS_KEY = 'cds_clients_v2';

export const SEED_GROUPS: string[] = [
 'Morrison Logistics Group',
 'Northline Holdings',
 'Smith Family Group',
];

export function loadClientGroups(): string[] {
 try {
  const raw = localStorage.getItem(CLIENT_GROUPS_KEY);
  if (raw) return JSON.parse(raw);
 } catch {}
 return SEED_GROUPS;
}

export function saveClientGroups(groups: string[]): void {
 try { localStorage.setItem(CLIENT_GROUPS_KEY, JSON.stringify(groups)); } catch {}
}

export function loadClients(): Client[] {
 try {
  const raw = localStorage.getItem(CLIENTS_KEY);
  if (raw) {
   const parsed: Client[] = JSON.parse(raw);
   return parsed.map(c => ({ ...c, entityType: c.entityType || 'Corporation' }));
  }
 } catch {}
 return clientsData;
}

export function saveClients(list: Client[]): void {
 try { localStorage.setItem(CLIENTS_KEY, JSON.stringify(list)); } catch {}
}
