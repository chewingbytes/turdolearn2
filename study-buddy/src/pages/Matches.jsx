import { useEffect, useState } from "react";
import { getProfiles } from "../utils/storage";


export default function Matches() {
const [matches, setMatches] = useState([]);


useEffect(() => {
const profiles = getProfiles();
const result = [];


for (let i = 0; i < profiles.length; i++) {
for (let j = i + 1; j < profiles.length; j++) {
const common = profiles[i].subjects.filter((s) =>
profiles[j].subjects.includes(s)
);
if (common.length > 0) {
result.push({ a: profiles[i].name, b: profiles[j].name, common });
}
}
}
setMatches(result);
}, []);


if (matches.length === 0) {
return <p className="p-8">No matches yet.</p>;
}


return (
<div className="p-8">
{matches.map((m, i) => (
<div key={i} className="bg-white p-4 mb-3 rounded shadow">
<p className="font-semibold">{m.a} ↔ {m.b}</p>
<p className="text-sm">Common subjects: {m.common.join(", ")}</p>
</div>
))}
</div>
);
}