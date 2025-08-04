import React from 'react';

export const HocCompliance = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocCompliance })
  )
);

export const HocDashboard = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocDashboard })
  )
);

export const HocEvents = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocEvents })
  )
);

export const HocInvoice = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocInvoice })
  )
);

export const HocLeads = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocLeads })
  )
);

export const HocMerchant = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocMerchant })
  )
);

export const HocNoAccess = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocNoAccess })
  )
);

export const HocNote = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocNote })
  )
);

export const HocPricing = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocPricing })
  )
);

export const HocProcessors = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocProcessors })
  )
);

export const HocSettlements = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocSettlements })
  )
);

export const HocTask = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocTask })
  )
);

export const HocTeam = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocTeam })
  )
);

export const HocTxnTracking = React.lazy(() =>
  import("./components/reusableComponents/exportingHOCs/ExportingHoc").then(
    (module) => ({ default: module.HocTxnTracking })
  )
);

export const Testing = React.lazy(() =>
  import("./components/reusableComponents/Testing")
);
