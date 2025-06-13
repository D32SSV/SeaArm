import Dashboard from "../../Dashboard";
import Merchant from "../../Merchant";
import EnhancedComponentWithHeader from "./higherOrderComponents/EnhancedComponentWithHeader";

// WITH DEFAULT - COMMON HEADER
export const HocDashboard = EnhancedComponentWithHeader(Dashboard);
export const HocMerchant = EnhancedComponentWithHeader(Merchant);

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
