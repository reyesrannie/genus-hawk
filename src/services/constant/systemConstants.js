const systemName = "Genus";
const systemVariant = "HAWK";
const userRoles = [
  {
    name: "Dashboard",
    child: [{ name: "Dashboard", value: "dashboard" }],
  },
  {
    name: "Account Management",
    child: [
      { name: "User", value: "user" },
      { name: "Roles", value: "roles" },
      { name: "Pending Users", value: "pending" },
    ],
  },
  {
    name: "Masterlist",
    child: [
      {
        name: "Account Title",
        value: "account_title",
      },
      {
        name: "Approver Setup",
        value: "approver_setup",
      },
      {
        name: "Assets",
        value: "assets",
      },
      {
        name: "Keyword",
        value: "keyword",
      },
      {
        name: "Category",
        value: "category",
      },
      {
        name: "Charge of account",
        value: "charging",
      },
      {
        name: "Cutoff",
        value: "cutoff",
      },
      {
        name: "Materials",
        value: "material",
      },
      {
        name: "Uom",
        value: "uom",
      },
      {
        name: "Warehouse",
        value: "warehouse",
      },
    ],
  },
  {
    name: "Ordering",
    child: [
      {
        name: "Auto Approve",
        value: "auto_approve",
      },
      {
        name: "Request",
        value: "request",
      },
      {
        name: "Approver",
        value: "approver",
      },
      {
        name: "Order Taker",
        value: "order_taker",
      },
      {
        name: "Audit",
        value: "audit_serve",
      },
      {
        name: "Order Print",
        value: "printing",
      },
    ],
  },
  {
    name: "Reports",
    child: [{ name: "Generate", value: "generate" }],
  },
];

const exportHeader = [
  {
    name: "Series",
    value: "id",
    source: "order",
  },
  {
    name: "ID",
    value: "id",
    source: "transaction",
  },
  {
    name: "Expected Delivery",
    value: "date_needed",
    source: "transaction",
    type: "date",
  },
  {
    name: "Location",
    value: "customer_charging_name",
    source: "transaction",
  },
  {
    name: "Feed Code",
    value: "material_code",
    source: "order",
  },
  {
    name: "Feed",
    value: "material_name",
    source: "order",
  },
  {
    name: "Quantity",
    value: "quantity",
    source: "order",
  },
  {
    name: "Bags / Bulk",
    value: "uom_code",
    source: "order",
  },
  {
    name: "Lead Man",
    value: "requestor_name",
    source: "transaction",
  },
  {
    name: "Remarks",
    value: "remarks",
    source: "order",
  },
  {
    name: "SMS Remarks",
    value: "remarks",
    source: "transaction",
  },
  {
    name: "Date Added",
    value: "created_at",
    source: "transaction",
    type: "date",
  },
  {
    name: "Rush",
    value: "rush",
    source: "transaction",
  },
  {
    name: "Status",
    value: "status",
    source: "transaction",
  },
];

export { systemName, systemVariant, userRoles, exportHeader };
