// import { commitLocalUpdate } from "react-relay";
// import environment from "@/RelayEnvironment";

// export function createPlan(name) {
//   commitLocalUpdate(environment, (store) => {
//     const root = store.getRoot();
//     const plans = root.getLinkedRecords("plans") || [];

//     const id = Date.now().toString();
//     const plan = store.create(id, "Plan");
//     plan.setValue(id, "id");
//     plan.setValue(name, "name");

//     root.setLinkedRecords([...plans, plan], "plans");
//   });
// }
