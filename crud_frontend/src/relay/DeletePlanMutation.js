// import { commitLocalUpdate } from "react-relay";
// import environment from "@/RelayEnvironment";

// export function deletePlan(id) {
//   commitLocalUpdate(environment, (store) => {
//     const root = store.getRoot();
//     const plans = root.getLinkedRecords("plans") || [];

//     root.setLinkedRecords(
//       plans.filter((p) => p.getDataID() !== id),
//       "plans"
//     );
//   });
// }
