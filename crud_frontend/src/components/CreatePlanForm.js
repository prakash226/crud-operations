// "use client";

// import { useState } from "react";

// export default function CreatePlanForm() {
//   const [name, setName] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // TODO: call Relay mutation to create_plan
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         placeholder="Plan name"
//       />
//       <input
//         type="date"
//         value={startDate}
//         onChange={(e) => setStartDate(e.target.value)}
//       />
//       <input
//         type="date"
//         value={endDate}
//         onChange={(e) => setEndDate(e.target.value)}
//       />
//       <button type="submit">Create</button>
//     </form>
//   );
// }
