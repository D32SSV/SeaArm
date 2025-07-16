import Compliance from "../../Pages/Compliance";
import Dashboard from "../../Pages/Dashboard";
import Events from "../../Pages/Events";
import Invoice from "../../Pages/Invoice";
import Leads from "../../Pages/Leads";
import Merchant from "../../Pages/Merchant";
import Note from "../../Pages/Note";
import Pricing from "../../Pages/Pricing";
import Processors from "../../Pages/Processors";
import Settlements from "../../Pages/Settlements";
import Task from "../../Pages/Task";
import Team from "../../Pages/Team";
import TxnTracking from "../../Pages/TxnTracking";
import NoAccess from "../NoAccess";
import EnhancedComponentWithHeader from "./higherOrderComponents/EnhancedComponentWithHeader";

// WITH DEFAULT - COMMON HEADER
export const HocDashboard = EnhancedComponentWithHeader(Dashboard);
export const HocMerchant = EnhancedComponentWithHeader(Merchant);
export const HocProcessors = EnhancedComponentWithHeader(Processors);
export const HocCompliance = EnhancedComponentWithHeader(Compliance);
export const HocInvoice = EnhancedComponentWithHeader(Invoice);
export const HocLeads = EnhancedComponentWithHeader(Leads);
export const HocEvents = EnhancedComponentWithHeader(Events);
export const HocNote = EnhancedComponentWithHeader(Note);
export const HocPricing = EnhancedComponentWithHeader(Pricing);
export const HocSettlements = EnhancedComponentWithHeader(Settlements);
export const HocTask = EnhancedComponentWithHeader(Task);
export const HocTeam = EnhancedComponentWithHeader(Team);
export const HocTxnTracking = EnhancedComponentWithHeader(TxnTracking);
export const HocNoAccess = EnhancedComponentWithHeader(NoAccess);

// CUSTOM HEADER
// export const HocViewAllCollaborations = EnhancedComponent(
//   ViewAllCollaborations,
// );
// export const HocViewAllPosts = EnhancedComponent(ViewAllPosts);
// export const HocViewAllShoots = EnhancedComponent(ViewAllShoots);
// export const HocViewAllContent = EnhancedComponent(ViewAllContent);
// export const HocViewAllTasks = EnhancedComponent(ViewAllTask);
// export const HocViewAllNote = EnhancedComponent(ViewAllNote);
// export const HocViewAllTeam = EnhancedComponent(ViewAllTeam);
// export const HocViewAllMeet = EnhancedComponent(ViewAllMeet);

//sheets with custom header
// export const HocCollaborationSheet = EnhancedComponent(CollaborationSheet);
// export const HocContentSheet = EnhancedComponent(ContentPage);
// export const HocTeamSheet = EnhancedComponent(TeamPage);
// export const HocPostSheet = EnhancedComponent(PostPage);
// export const HocShootSheet = EnhancedComponent(ShootPage);
// export const HocTaskSheet = EnhancedComponent(TasksPage);

// content, post
