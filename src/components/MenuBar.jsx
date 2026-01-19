import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const MenuBar = ({ onViewChange }) => {
    const [activeMenu, setActiveMenu] = useState(null);
    const [menuPos, setMenuPos] = useState({ left: 0, top: 0, width: 0 });

    const handleMouseEnter = (item, e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMenuPos({ left: rect.left, top: rect.bottom, width: rect.width });
        setActiveMenu(item);
    };

    const handleSubItemClick = (subItem) => {
        if (subItem === 'Product Master') {
            onViewChange('product-master');
        }
        setActiveMenu(null);
    };

    const menuStructure = {
        "File": [
            "New Company", "Open Company", "Close Company", "Import Data", "Export Data", "Page Setup", "Print Settings", "Print Preview", "Exit",
            "Data Sync", "Backup to Cloud", "Restore form Cloud", "User Login History", "Error Logs", "Audit Log", "File Properties", "Recent Files", "Clear History"
        ],
        "Master": [
            "Account Group", "Account Ledger", "Product Group", "Product Category", "Product Master", "Unit Master", "Godown Master",
            "Cost Center", "Currency Master", "Voucher Types", "Tax Master", "Discount Master", "Salesman Master", "Area Master", "Route Master",
            "Bank Master", "Cheque Book", "Attribute Master", "Price List", "Scheme Master"
        ],
        "Entry": [
            "Sales Invoice", "Purchase Invoice", "Sales Return", "Purchase Return", "Receipt Voucher", "Payment Voucher", "Journal Voucher", "Contra Voucher",
            "Debit Note", "Credit Note", "Stock Journal", "Production Entry", "Physical Stock", "Material Issue", "Material Receipt", "Delivery Note",
            "Receipt Note", "Rejection In", "Rejection Out", "Order Processing"
        ],
        "Records List": [
            "Sales Register", "Purchase Register", "Receipt Register", "Payment Register", "Journal Register", "Contra Register",
            "Debit Note Register", "Credit Note Register", "Stock Transfer Register", "Production Register", "Order Register", "Challan Register",
            "Quotation Register", "Enquiry Register", "Pending Bills", "Overdue Bills", "Cancelled Vouchers", "Deleted Vouchers"
        ],
        "Inventory Reports": [
            "Stock Summary", "Stock Item Analysis", "Reorder Level", "Movement Analysis", "Batch Wise Details",
            "Stock Ageing Analysis", "Stock Valuation", "Godown Summary", "Category Summary", "Group Summary", "Negative Stock", "Slow Moving Items",
            "Fast Moving Items", "Non Moving Items", "Item Wise Profit", "Batch Expiry Report", "Serial Number Tracking"
        ],
        "Accounts Reports": [
            "Balance Sheet", "Profit & Loss", "Trial Balance", "Day Book", "Cash/Bank Book", "Group Summary",
            "Ledger Statement", "Outstanding Receivables", "Outstanding Payables", "Cash Flow", "Funds Flow", "Ratio Analysis", "Cost Center Breakup",
            "Budget Variance", "Scenario Management", "Exception Reports", "Monthly Summary", "Quarterly Summary"
        ],
        "Tools": [
            "Calculator", "Backup Data", "Restore Data", "User Management", "Audit Trail",
            "Data Freezing", "Year End Process", "Split Company Data", "Merge Company Data", "Import from Excel", "Export to Excel", "Data Repair",
            "Rewrite Books", "Remove Unused Masters", "Verify Data", "System Info", "Licensing Info", "Keyboard Shortcuts"
        ],
        "System": [
            "Configuration", "Printer Settings", "Email Settings", "SMS Settings", "Update License",
            "General Settings", "Display Settings", "Regional Settings", "Date & Time", "Network Configuration", "Database Settings", "Auto Backup Settings",
            "Theme Settings", "Notification Settings", "Security Settings", "API Configuration", "Third Party Integrations"
        ],
        "Help": [
            "Documentation", "About", "Check for Updates", "Contact Support",
            "Video Tutorials", "Knowledge Base", "Community Forum", "Submit Feedback", "Feature Request", "License Agreement", "Privacy Policy",
            "Terms of Service", "What's New", "Troubleshooting Guide", "Remote Assistance", "System Diagnostics"
        ],
        "Windows": [
            "Cascade", "Tile Horizontal", "Tile Vertical", "Close All",
            "Minimize All", "Restore All", "Next Window", "Previous Window", "Arrange Icons", "Refresh", "Split View", "Single View",
            "Focus Mode", "Show Desktop", "Switch Window", "Dock Window", "Float Window"
        ],
        "View": [
            "Zoom In", "Zoom Out", "Reset Zoom", "Full Screen",
            "Show Grid", "Hide Grid", "Show Toolbar", "Hide Toolbar", "Status Bar", "Navigation Pane", "Preview Pane", "Details Pane",
            "Reading Mode", "Compact Mode", "Dark Mode Toggle", "Font Size Increase", "Font Size Decrease"
        ],
        "Favorites": [
            "Add to Favorites", "Manage Favorites", "Organize Favorites", "Import Favorites", "Export Favorites",
            "Clear Favorites", "Sort by Name", "Sort by Date", "Recent Favorites", "Frequent Favorites", "Pinned Items", "Shared Favorites",
            "Group Favorites", "Favorite Reports", "Favorite Vouchers", "Favorite Masters"
        ],
        "Web": [
            "Company Website", "Customer Portal", "Vendor Portal",
            "Online Store", "Support Portal", "Partner Portal", "Employee Portal", "Webmail", "Cloud Storage", "Social Media", "Blog",
            "News Feed", "Industry Updates", "Regulatory Updates", "Online Training", "Webinars"
        ],
        "Add-ons": [
            "Marketplace", "Installed Add-ons", "Settings",
            "Browse Add-ons", "Update Add-ons", "Remove Add-ons", "Disable Add-ons", "Enable Add-ons", "Add-on Licenses", "Developer Mode",
            "Load Local Add-on", "Add-on Logs", "Add-on Permissions", "Featured Add-ons", "Recommended Add-ons"
        ],
        "Settings": [
            "General", "Appearance", "Notifications", "Privacy",
            "Account", "Security", "Language", "Accessibility", "Search", "Storage", "Power", "Devices", "Network",
            "Personalization", "Sync", "Backup", "Update & Security", "Troubleshoot"
        ],
        "Profile": [
            "View Profile", "Edit Profile", "Change Password", "Logout",
            "Profile Picture", "Account Settings", "Billing Info", "Subscription Info", "Activity Log", "Privacy Settings", "Linked Accounts",
            "Two-Factor Auth", "Session Management", "Download Data", "Delete Account", "Switch Account"
        ],
        "Notifications": [
            "View All", "Mark as Read", "Settings",
            "Clear All", "Snooze", "Filter by Date", "Filter by Type", "Priority Notifications", "System Notifications", "User Notifications",
            "Email Notifications", "SMS Notifications", "Push Notifications", "Notification Sounds", "Do Not Disturb"
        ],
        "Support": [
            "Ticket System", "Remote Support", "Knowledge Base",
            "Live Chat", "Email Support", "Phone Support", "Callback Request", "Support History", "FAQ", "User Manuals", "Video Guides",
            "Community Support", "Developer Support", "System Status", "Service Level Agreement"
        ],
        "Analysis": [
            "Sales Analysis", "Purchase Analysis", "Cost Center Analysis",
            "Profitability Analysis", "Expense Analysis", "Revenue Analysis", "Trend Analysis", "Variance Analysis", "Break-Even Analysis",
            "Scenario Analysis", "What-If Analysis", "Forecasting", "Budget vs Actual", "KPI Dashboard", "Performance Metrics"
        ],
        "Budget": [
            "Create Budget", "View Variance", "Budget vs Actual",
            "Department Budget", "Project Budget", "Capital Budget", "Operational Budget", "Cash Budget", "Rolling Budget", "Zero-Based Budget",
            "Budget Approval", "Budget Revision", "Budget History", "Budget Allocation", "Budget Report"
        ],
        "Tax": [
            "GST Returns", "TDS/TCS", "Income Tax", "E-Way Bill",
            "GST Computation", "GSTR-1", "GSTR-3B", "GSTR-9", "GSTR-2A Reconciliation", "TDS Reports", "TCS Reports", "Tax Challan",
            "Tax Payment", "Tax Config", "Tax Audit", "Tax Rate Master", "HSN/SAC Master"
        ],
        "Assets": [
            "Asset Master", "Depreciation", "Maintenance", "Disposal",
            "Asset Purchase", "Asset Sale", "Asset Transfer", "Physical Verification", "Asset Tagging", "Asset Categories", "Asset Locations",
            "Depreciation Chart", "Asset Register", "Warranty Tracking", "Insurance Tracking", "Lease Management"
        ],
        "CRM": [
            "Leads", "Opportunities", "Customers", "Campaigns",
            "Contacts", "Activities", "Tasks", "Meetings", "Calls", "Emails", "Deals", "Pipelines", "Quotations", "Sales Orders",
            "Support Tickets", "Customer Feedback", "Loyalty Program", "Referrals"
        ],
        "Projects": [
            "Project Master", "Milestones", "Tasks", "Timesheet",
            "Resource Allocation", "Project Budget", "Project Expenses", "Project Billing", "Project Profitability", "Gantt Chart", "Kanban Board",
            "Project Status", "Project Templates", "Team Collaboration", "Document Management", "Risk Management"
        ],
        "MFG": [
            "BOM", "Production Order", "Work Center", "Job Card",
            "Routing", "Capacity Planning", "Material Planning", "Work Order", "Production Plan", "Quality Check", "Downtime Entry",
            "Scrap Management", "By-Product Management", "Sub-Contracting", "Costing", "Machine Master"
        ],
        "Quality": [
            "Inspection", "Tests", "Conformity", "Certificates",
            "QC Parameter", "QC Template", "Inward QC", "Outward QC", "Process QC", "Non-Conformance", "Corrective Action", "Preventive Action",
            "Calibration", "Vendor Rating", "Customer Complaints", "Audit Management"
        ],
        "Fleet": [
            "Vehicle Master", "Trip Sheet", "Fuel Log", "Maintenance",
            "Driver Master", "Route Planning", "Vehicle Tracking", "Tyre Management", "Battery Management", "Insurance Renewal", "Permit Renewal",
            "Accident Record", "Expense Log", "Service History", "Vehicle Inspection", "Booking Management"
        ],
        "Library": [
            "Books", "Members", "Issues", "Returns",
            "Catalog", "Category", "Author", "Publisher", "Lost Books", "Fine Collection", "Reservation", "Purchase Request",
            "Stock Verification", "Digital Library", "Subscription", "Binding"
        ],
        "Training": [
            "Courses", "Batches", "Trainers", "Attendance",
            "Enrollment", "Assessment", "Certification", "Feedback", "Training Calendar", "Resource Allocation", "Cost Tracking",
            "Skill Matrix", "Training Needs", "Learning Material", "Online Exams"
        ],
        "Legal": [
            "Contracts", "Documents", "Compliance", "Notices",
            "Case Date", "Hearing Details", "Legal Expenses", "External Counsel", "Power of Attorney", "Agreements", "Intellectual Property",
            "Licenses", "Permits", "Statutory Flings", "Audit Reports"
        ]
    };

    return (
        <div className="bg-blue-700 dark:bg-slate-900 border-b border-blue-600 dark:border-slate-800 w-full shadow-lg z-20 relative hidden md:block transition-colors duration-300">
            <div className="w-full overflow-x-auto no-scrollbar">
                <ul className="flex items-center gap-5 px-4 min-w-max">
                    {Object.keys(menuStructure).map((item, index) => (
                        <li
                            key={index}
                            className="relative flex-shrink-0"
                            onMouseEnter={(e) => handleMouseEnter(item, e)}
                            onMouseLeave={() => setActiveMenu(null)}
                        >
                            <div className={`text-xs font-semibold ${activeMenu === item ? 'text-white bg-white/20' : 'text-blue-50'} hover:text-white hover:bg-white/20 rounded-md px-3 py-1.5 cursor-pointer transition-all duration-200 flex items-center gap-1 whitespace-nowrap uppercase tracking-tight dark:text-gray-300 dark:activeMenu:text-white`}>
                                {item}
                                <ChevronDown size={12} className={`transition-transform duration-200 ${activeMenu === item ? 'rotate-180' : ''}`} />
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Render Dropdown outside the scrollable area using fixed positioning */}
            {activeMenu && (
                <div
                    className="fixed pt-2 w-[420px] animate-fade-in-down z-50 transform -translate-x-1/2"
                    style={{ left: menuPos.left + (menuPos.width / 2), top: menuPos.top }}
                    onMouseEnter={() => setActiveMenu(activeMenu)}
                    onMouseLeave={() => setActiveMenu(null)}
                >
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-blue-100 dark:border-slate-700 overflow-hidden p-3 grid grid-cols-2 gap-x-2 gap-y-0.5">
                        {menuStructure[activeMenu].map((subItem, subIdx) => (
                            <div
                                key={subIdx}
                                onClick={() => handleSubItemClick(subItem)}
                                className="px-3 py-1.5 text-[11px] font-medium text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-700 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer transition-all duration-200 rounded-lg flex items-center gap-2 group"
                            >
                                <span className="w-1 h-1 rounded-full bg-blue-200 dark:bg-slate-600 group-hover:bg-blue-600 dark:group-hover:bg-blue-400 transition-colors"></span>
                                <span>{subItem}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MenuBar;
