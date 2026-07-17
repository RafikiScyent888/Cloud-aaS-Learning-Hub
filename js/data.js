// Cloud Ops: Basic Training — shared content data
// Layer order is fixed top-to-bottom: Applications, Data, Runtime, Middleware,
// Operating System, Servers, Storage, Networking (matches the reference charts).

window.CloudOps = window.CloudOps || {};

window.CloudOps.LAYERS = [
  "Applications", "Data", "Runtime", "Middleware",
  "Operating System", "Servers", "Storage", "Networking"
];

window.CloudOps.YOU_MANAGE = {
  "On-Premises": window.CloudOps.LAYERS.slice(),
  "IaaS": ["Applications", "Data", "Runtime", "Middleware", "Operating System"],
  "PaaS": ["Applications", "Data"],
  "SaaS": ["Data"]
};

window.CloudOps.MODEL_ORDER = ["On-Premises", "IaaS", "PaaS", "SaaS"];

// Ordered least control/burden -> most control/burden
window.CloudOps.ESCALATION_SERVICE = ["SaaS", "PaaS", "IaaS", "On-Premises"];

// Ordered most restricted/single-tenant -> most open/shared
window.CloudOps.ESCALATION_DEPLOYMENT = ["Private", "Community", "Hybrid", "Public"];

window.CloudOps.TERMS = [
  { term: "On-Premises", def: "You command every layer yourself — hardware up through the application." },
  { term: "IaaS", def: "You command the OS upward; the provider holds hardware, storage, and networking." },
  { term: "PaaS", def: "You command apps and data; the provider runs the platform beneath them." },
  { term: "SaaS", def: "You command only your data; the provider runs and maintains everything else." },
  { term: "Public Cloud", def: "Shared infrastructure run by a third party, open to multiple organizations over the internet." },
  { term: "Private Cloud", def: "Infrastructure dedicated to one organization only, on-site or provider-hosted." },
  { term: "Hybrid Cloud", def: "A connected mix of public and private infrastructure, built to move workloads between them." },
  { term: "Community Cloud", def: "Infrastructure shared by organizations with common needs, like compliance or mission." },
  { term: "FaaS", def: "Serverless model — your code runs on demand; you never touch a server." },
  { term: "DaaS", def: "Virtual desktops delivered and managed from the cloud." },
  { term: "XaaS", def: "The umbrella term for ‘anything’ delivered as a cloud service." },
  { term: "CASB", def: "A checkpoint enforcing your org's security policy between you and cloud services." },
  { term: "SASE", def: "Converges networking and security into one service delivered from the cloud edge." }
];

// Smaller fixed pool for the Memory Drill (4x4 board = 8 pairs)
window.CloudOps.MEMORY_TERMS = ["On-Premises", "IaaS", "PaaS", "SaaS", "Public Cloud", "Private Cloud", "CASB", "SASE"];

window.CloudOps.SCENARIOS = [
  { text: "A unit needs full control down to the operating system for a custom tool, but doesn't want to own physical hardware.", answer: "IaaS", explain: "IaaS: the provider owns hardware, storage, and networking — you keep control from the OS up." },
  { text: "Command wants to roll out a payroll application without managing any infrastructure, patching, or updates.", answer: "SaaS", explain: "SaaS: the provider runs the entire stack. You only manage your data inside the app." },
  { text: "A dev team wants to deploy code and let the provider handle the runtime, OS, and servers underneath it.", answer: "PaaS", explain: "PaaS: the provider manages the platform; you manage your applications and data on top of it." },
  { text: "Regulations require every layer, from hardware to application, to stay under direct organizational control.", answer: "On-Premises", explain: "On-Premises: nothing is delegated — your organization runs and secures every layer itself." },
  { text: "Two merging companies need to keep their own sensitive systems separate while sharing one joint logistics platform.", answer: "Hybrid", explain: "Hybrid Cloud: connects separate private/public environments so workloads and data can move between them as needed." },
  { text: "A hospital network wants infrastructure no other organization can access, hosted at its own data center.", answer: "Private", explain: "Private Cloud: dedicated to a single organization, whether hosted on-site or by a third party." },
  { text: "Several regional police departments want to share a platform built around their common compliance requirements.", answer: "Community", explain: "Community Cloud: shared by organizations with common concerns, such as compliance or mission." },
  { text: "A startup wants cheap, ready-to-use infrastructure shared across many customers with no upfront hardware cost.", answer: "Public", explain: "Public Cloud: multi-tenant infrastructure run by a third party and sold to the general market." }
];

window.CloudOps.QUESTION_BANK = [
  { q: "Under the shared responsibility model, which layer remains the customer's responsibility in every service model, including SaaS?", options: ["Data", "Operating System", "Networking", "Servers"], correct: 0, explain: "Regardless of model, you always own and are responsible for your own data." },
  { q: "Which true cloud service model still requires the customer to manage the OS, runtime, and middleware themselves?", options: ["SaaS", "IaaS", "DaaS", "PaaS"], correct: 1, explain: "IaaS hands over only hardware, storage, and networking — everything from the OS up is still yours." },
  { q: "In PaaS, which two layers does the provider NOT manage?", options: ["Servers & Storage", "Applications & Data", "Runtime & Middleware", "Networking & OS"], correct: 1, explain: "PaaS customers keep control of their applications and data; the provider runs everything underneath." },
  { q: "Which model lets you run code on demand without provisioning any server at all?", options: ["PaaS", "IaaS", "FaaS", "DaaS"], correct: 2, explain: "FaaS (serverless) triggers your code on events — there is no server for you to manage." },
  { q: "What primarily distinguishes a Private Cloud from a Public Cloud?", options: ["Lower cost from shared infrastructure", "Dedicated infrastructure serving one organization", "It must be hosted off-site", "No SLA is offered"], correct: 1, explain: "Private Cloud infrastructure — wherever it's hosted — serves only one organization." },
  { q: "A Hybrid Cloud is best described as:", options: ["A cloud used only by government agencies", "A connected mix of public and private infrastructure", "A cloud with no internet connectivity", "A single-tenant public cloud"], correct: 1, explain: "Hybrid Cloud links private and public environments so workloads can move between them." },
  { q: "Which deployment model is shared by organizations with common concerns, such as compliance requirements?", options: ["Public", "Private", "Community", "Hybrid"], correct: 2, explain: "Community Cloud serves a group of organizations with shared needs, not the general public." },
  { q: "CASB stands for:", options: ["Cloud Access Security Broker", "Cloud Application Security Baseline", "Certified Access Security Bureau", "Cloud Authentication Security Bridge"], correct: 0, explain: "A CASB sits between your organization and cloud services to enforce security policy." },
  { q: "SASE converges which two categories of service into one cloud-delivered offering?", options: ["Storage and Compute", "Networking and Security", "Identity and Billing", "Backup and Recovery"], correct: 1, explain: "SASE merges networking (like SD-WAN) and security services, delivered from the cloud edge." },
  { q: "In a cloud-computing context, DaaS most commonly refers to:", options: ["Database as a Service", "Disk as a Service", "Desktop as a Service", "Data as a Service"], correct: 2, explain: "DaaS usually means Desktop as a Service — virtual desktops delivered from the cloud. (You may also see it used for Database as a Service; context decides.)" },
  { q: "Under IaaS, which is the lowest layer still managed by the customer?", options: ["Storage", "Servers", "Networking", "Operating System"], correct: 3, explain: "IaaS hands over hardware, storage, and networking; the OS and everything above it is still on you." },
  { q: "Which model places the MOST operational burden on the customer?", options: ["SaaS", "PaaS", "IaaS", "On-Premises"], correct: 3, explain: "On-Premises delegates nothing — the organization runs every layer itself." },
  { q: "Which model places the LEAST operational burden on the customer?", options: ["On-Premises", "IaaS", "PaaS", "SaaS"], correct: 3, explain: "SaaS hands over everything except the customer's own data." },
  { q: "Under SaaS, who is responsible for patching the underlying operating system?", options: ["The customer", "The cloud provider", "Both, equally", "No one — it's automatic with no owner"], correct: 1, explain: "In SaaS the provider owns and maintains the entire stack beneath the application." },
  { q: "A company needs full infrastructure control for a compliance-sensitive workload but doesn't want to buy hardware. Which model fits?", options: ["On-Premises", "IaaS", "PaaS", "SaaS"], correct: 1, explain: "IaaS gives OS-level control while the provider still owns the physical hardware." },
  { q: "XaaS is best understood as:", options: ["A specific certification exam", "A synonym for On-Premises computing", "The umbrella term for ‘anything as a service’", "A type of physical server"], correct: 2, explain: "XaaS is the general label covering IaaS, PaaS, SaaS, FaaS, DaaS, and other ‘as a service’ offerings." },
  { q: "Which of these is NOT one of the four standard cloud deployment models?", options: ["Public", "Private", "Federated", "Community"], correct: 2, explain: "The four standard deployment models are Public, Private, Hybrid, and Community — ‘Federated’ isn't one of them." },
  { q: "In the responsibility chart, Middleware sits between which two layers?", options: ["Runtime and Operating System", "Applications and Data", "Servers and Storage", "Networking and Storage"], correct: 0, explain: "Top to bottom the order is: Applications, Data, Runtime, Middleware, Operating System, Servers, Storage, Networking." },
  { q: "Community Cloud infrastructure is typically shared among:", options: ["A single organization only", "Multiple organizations with a shared concern, like compliance", "The general public with no restrictions", "No one — it's unused capacity"], correct: 1, explain: "Community Cloud is built for groups of organizations with a common requirement or mission." },
  { q: "How does SASE relate to CASB?", options: ["They're unrelated concepts from different domains", "SASE is a broader framework that can include CASB-like functionality alongside networking", "CASB replaced SASE in modern architectures", "SASE only applies to on-premises networks"], correct: 1, explain: "SASE is the wider convergence of networking and security services; CASB-style cloud access control is one piece of that picture." }
];

window.CloudOps.BLITZ_ITEMS = [
  { s: "Under SaaS, the customer still owns their data.", a: true },
  { s: "Under IaaS, the provider manages the operating system.", a: false },
  { s: "PaaS requires the customer to manage physical servers.", a: false },
  { s: "On-Premises means the organization manages every layer itself.", a: true },
  { s: "A Public Cloud is dedicated to a single organization.", a: false },
  { s: "A Private Cloud can be hosted at a third-party data center and still be private.", a: true },
  { s: "Hybrid Cloud connects public and private infrastructure together.", a: true },
  { s: "Community Cloud is only ever used by a single company.", a: false },
  { s: "FaaS requires you to provision and patch your own servers.", a: false },
  { s: "DaaS delivers virtual desktops from the cloud.", a: true },
  { s: "XaaS means ‘anything as a service.’", a: true },
  { s: "A CASB sits between users and cloud services to enforce security policy.", a: true },
  { s: "SASE combines networking and security into one cloud-delivered service.", a: true },
  { s: "Under PaaS, the provider manages the runtime and middleware.", a: true },
  { s: "Under SaaS, the customer manages the operating system.", a: false },
  { s: "IaaS gives the customer control from the OS layer up.", a: true },
  { s: "Data is the one layer the customer always manages, in every model.", a: true },
  { s: "Community Cloud serves organizations with shared compliance or mission needs.", a: true },
  { s: "A Hybrid Cloud has no connection between its public and private parts.", a: false },
  { s: "On-Premises has the lowest operational burden for the customer.", a: false },
  { s: "SaaS has the lowest operational burden for the customer.", a: true },
  { s: "Networking is a layer the provider manages under SaaS.", a: true },
  { s: "Under IaaS, storage is managed by the provider.", a: true },
  { s: "Applications is the topmost layer in the responsibility stack.", a: true }
];
