import React from 'react';
import EnhancedComponentWithHeader from "./higherOrderComponents/EnhancedComponentWithHeader";

// WITH DEFAULT - COMMON HEADER
export const HocDashboard = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Dashboard"))
);
export const HocMerchant = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Merchant"))
);
export const HocProcessors = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Processors"))
);
export const HocCompliance = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Compliance"))
);
export const HocInvoice = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Invoice"))
);
export const HocLeads = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Leads"))
);
export const HocEvents = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Events"))
);
export const HocNote = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Note"))
);
export const HocPricing = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Pricing"))
);
export const HocSettlements = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Settlements"))
);
export const HocTask = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Task"))
);
export const HocTeam = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/Team"))
);
export const HocTxnTracking = EnhancedComponentWithHeader(
  React.lazy(() => import("../../Pages/TxnTracking"))
);
export const HocNoAccess = EnhancedComponentWithHeader(
  React.lazy(() => import("../NoAccess"))
);
