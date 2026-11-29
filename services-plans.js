/*
 * CEG guided plans — approved content for all 14 services.
 * Every question/field is optional. Empty answers must not block plan generation.
 *
 * Suggested integration:
 *   import { servicesPlans, getServicePlan, buildWhatsAppUrl } from "./services-plans.js";
 *
 * Each service has six steps, optional fields, and a service-specific plan template.
 * Keep the existing Site Anusasan UI/logic unchanged when integrating its entry.
 */

export const WHATSAPP_NUMBER = "917894531187";

export const servicesPlans = [
  {
    id: "action-plan",
    name: "Action Plan",
    tagline: "A 7-day action plan for one stuck problem.",
    steps: [
      { title: "Problem", fields: [
        { id: "problem", label: "What is stuck?", type: "choice", optional: true, choices: ["Payment stuck", "Work delayed", "Quality complaint", "Team not following", "Enquiries not converting", "Decision pending"] }
      ]},
      { title: "Since when", fields: [
        { id: "duration", label: "How long has it been stuck?", type: "text", optional: true },
        { id: "loss", label: "Loss so far (₹ or days)", type: "text", optional: true }
      ]},
      { title: "Already tried", fields: [
        { id: "actions_tried", label: "What have you already done?", type: "textarea", optional: true },
        { id: "reply_received", label: "What did they reply?", type: "textarea", optional: true }
      ]},
      { title: "Who decides", fields: [
        { id: "decision_maker", label: "Who must take action?", type: "text", optional: true },
        { id: "pending_decision", label: "Which decision is pending?", type: "text", optional: true }
      ]},
      { title: "Obstacle", fields: [
        { id: "obstacle", label: "What is blocking progress?", type: "choice", optional: true, choices: ["Money", "People", "Material", "Approval", "Information"] }
      ]},
      { title: "Deadline", fields: [
        { id: "deadline", label: "By what date do you need a result?", type: "date", optional: true }
      ]}
    ],
    plan: {
      title: "Your 7-day action plan",
      sections: ["Problem in one line", "Three actions with an owner and date for each", "First message to send today"]
    }
  },
  {
    id: "aapka-naksha-2d",
    name: "Aapka Naksha 2D",
    tagline: "A complete brief so the first layout needs no back-and-forth.",
    steps: [
      { title: "Plot", fields: [
        { id: "plot_length", label: "Plot length", type: "text", optional: true },
        { id: "plot_width", label: "Plot width", type: "text", optional: true },
        { id: "unit", label: "Unit", type: "choice", optional: true, choices: ["Feet", "Metres", "Other"] },
        { id: "location", label: "Plot location", type: "text", optional: true }
      ]},
      { title: "Direction", fields: [
        { id: "north_direction", label: "Which side is north?", type: "text", optional: true },
        { id: "road_side", label: "Road side", type: "text", optional: true },
        { id: "road_width", label: "Road width", type: "text", optional: true },
        { id: "corner_plot", label: "Is it a corner plot?", type: "choice", optional: true, choices: ["Yes", "No"] }
      ]},
      { title: "Floors", fields: [
        { id: "floors", label: "Required floors", type: "choice", optional: true, choices: ["Ground floor", "G+1", "Future floor provision"] }
      ]},
      { title: "Rooms", fields: [
        { id: "bedrooms_bathrooms", label: "Bedrooms and bathrooms per floor", type: "textarea", optional: true },
        { id: "elderly_room", label: "Ground-floor room for elderly family members?", type: "choice", optional: true, choices: ["Yes", "No", "Not sure"] }
      ]},
      { title: "Must-haves", fields: [
        { id: "parking", label: "Parking (cars/bikes)", type: "text", optional: true },
        { id: "staircase", label: "Staircase requirement", type: "text", optional: true },
        { id: "septic_borewell", label: "Septic tank and borewell requirements", type: "text", optional: true },
        { id: "vastu", label: "Vastu preference", type: "choice", optional: true, choices: ["Must have", "Nice to have", "Not needed"] }
      ]},
      { title: "Budget and papers", fields: [
        { id: "budget", label: "Budget range", type: "text", optional: true },
        { id: "plot_documents", label: "Plot sketch or papers to share on WhatsApp", type: "text", optional: true }
      ]}
    ],
    plan: { title: "Your 2D layout brief", sections: ["One-page design brief", "List of documents to send"] }
  },
  {
    id: "be-prepared-online",
    name: "Be Prepared Online",
    tagline: "Find what will stop work before day one.",
    steps: [
      { title: "Project", fields: [
        { id: "project_type", label: "Project type", type: "text", optional: true },
        { id: "location", label: "Project location", type: "text", optional: true },
        { id: "current_stage", label: "Current stage", type: "text", optional: true }
      ]},
      { title: "Documents", fields: [
        { id: "documents", label: "Which documents are available?", type: "choice", optional: true, multiple: true, choices: ["Approved plan", "Permission", "Estimate", "Agreement"] }
      ]},
      { title: "Site readiness", fields: [
        { id: "site_readiness", label: "Water, electricity, storage and site access status", type: "textarea", optional: true }
      ]},
      { title: "People", fields: [
        { id: "people_confirmed", label: "Are the contractor, supervisor and labour confirmed?", type: "textarea", optional: true }
      ]},
      { title: "Money and material", fields: [
        { id: "advance_paid", label: "Advance paid", type: "text", optional: true },
        { id: "first_material_order", label: "First material order status", type: "text", optional: true }
      ]},
      { title: "Start date", fields: [
        { id: "start_date", label: "Target start date", type: "date", optional: true },
        { id: "missing_item_owner", label: "Who will arrange each missing item?", type: "textarea", optional: true }
      ]}
    ],
    plan: { title: "Your work-start readiness plan", sections: ["Ready / Not ready list", "Do not start until list"] }
  },
  {
    id: "kyg-know-your-ghar",
    name: "KYG: Know Your Ghar",
    tagline: "The owner knows what to check on the next site visit.",
    steps: [
      { title: "Home details", fields: [
        { id: "home_type", label: "Home type", type: "text", optional: true },
        { id: "home_size", label: "Home size", type: "text", optional: true },
        { id: "floors", label: "Number of floors", type: "text", optional: true }
      ]},
      { title: "Biggest worry", fields: [
        { id: "worry", label: "What is your biggest worry?", type: "choice", optional: true, choices: ["Leakage", "Cracks", "Cost", "Material quality", "Delay", "Ventilation"] }
      ]},
      { title: "Current stage", fields: [
        { id: "current_stage", label: "What stage is the work at now?", type: "text", optional: true }
      ]},
      { title: "Materials", fields: [
        { id: "materials_fixed", label: "Are these materials fixed?", type: "choice", optional: true, multiple: true, choices: ["Cement", "Steel", "Bricks", "Tiles", "Paint"] }
      ]},
      { title: "Family needs", fields: [
        { id: "family_needs", label: "Light, ventilation, storage, elderly or children — what matters?", type: "textarea", optional: true }
      ]},
      { title: "Next visit", fields: [
        { id: "visit_check", label: "What do you want to check on your next site visit?", type: "textarea", optional: true }
      ]}
    ],
    plan: { title: "Your next site-visit plan", sections: ["Personalised checklist for the next visit", "Five questions to ask the contractor"] }
  },
  {
    id: "site-anusasan-online",
    name: "Site Anusasan Online",
    tagline: "A disciplined site, with clear roles and a visible work sequence.",
    preserveExisting: true,
    steps: [
      { title: "Site details", fields: [
        { id: "project_type", label: "Project type", type: "text", optional: true },
        { id: "location", label: "Location", type: "text", optional: true },
        { id: "contact_person", label: "Contact person", type: "text", optional: true },
        { id: "mobile", label: "Mobile number", type: "tel", optional: true }
      ]},
      { title: "Anusasan Day", fields: [
        { id: "first_activity", label: "First activity", type: "choice", optional: true, choices: ["Team mobilization", "On-field assembly", "Bhumi pujan", "Safety meet", "Project meet"] },
        { id: "first_activity_date", label: "Date of first activity", type: "date", optional: true }
      ]},
      { title: "Site roles", fields: [
        { id: "site_roles", label: "People and their roles", type: "textarea", optional: true, placeholder: "Owner, contractor, site supervisor, site engineer, architect/designer, material vendor, labour head" }
      ]},
      { title: "Daily discipline", fields: [
        { id: "daily_discipline", label: "Daily discipline practices", type: "choice", optional: true, multiple: true, choices: ["Morning attendance and toolbox talk", "Daily work plan on board", "Material receipt check", "Evening photo update", "Safety checklist", "Visitor log"] }
      ]},
      { title: "Work sequence", fields: [
        { id: "work_sequence", label: "Work sequence", type: "textarea", optional: true, placeholder: "Site clearing to paint and finish, in order" }
      ]},
      { title: "Review and quality", fields: [
        { id: "review_frequency", label: "Review frequency", type: "choice", optional: true, choices: ["Daily", "Weekly", "Every 15 days"] },
        { id: "quality_checks", label: "Quality checks", type: "textarea", optional: true }
      ]}
    ],
    plan: { title: "Your Site Anusasan plan", sections: ["Site discipline plan", "Timeline"] }
  },
  {
    id: "sales-ki-bhasha-online",
    name: "Sales ki Bhasha Online",
    tagline: "More enquiries turn into orders.",
    steps: [
      { title: "Business", fields: [
        { id: "what_you_sell", label: "What do you sell?", type: "text", optional: true },
        { id: "typical_order_value", label: "Typical order value", type: "text", optional: true }
      ]},
      { title: "Numbers", fields: [
        { id: "monthly_enquiries", label: "Enquiries per month", type: "text", optional: true },
        { id: "monthly_orders", label: "Orders per month", type: "text", optional: true }
      ]},
      { title: "Where you lose them", fields: [
        { id: "loss_point", label: "Where do you lose customers?", type: "choice", optional: true, choices: ["No reply", "Price", "Comparing options", "No follow-up", "Trust"] }
      ]},
      { title: "Customer words", fields: [
        { id: "customer_objections", label: "Top three things customers say", type: "textarea", optional: true }
      ]},
      { title: "Reply and follow-up", fields: [
        { id: "reply_speed", label: "How quickly do you reply?", type: "text", optional: true },
        { id: "followup_owner", label: "Who follows up?", type: "text", optional: true }
      ]},
      { title: "After quotation", fields: [
        { id: "quotation_followups", label: "How many follow-ups happen after a quotation?", type: "text", optional: true },
        { id: "next_step", label: "What happens next?", type: "textarea", optional: true }
      ]}
    ],
    plan: { title: "Your sales conversion plan", sections: ["Reply scripts for three objections", "Day 1 / Day 3 / Day 7 follow-up routine", "Target conversion"] }
  },
  {
    id: "kyw-know-your-work",
    name: "KYW: Know Your Work",
    tagline: "No dispute on scope, rate or measurement.",
    steps: [
      { title: "Work item", fields: [
        { id: "work_item", label: "What is the work item?", type: "text", optional: true },
        { id: "quantity", label: "Quantity (for example, plaster — 1,200 sq ft)", type: "text", optional: true }
      ]},
      { title: "Scope", fields: [
        { id: "included", label: "What is included?", type: "textarea", optional: true },
        { id: "excluded", label: "What is excluded?", type: "textarea", optional: true }
      ]},
      { title: "Material and tools", fields: [
        { id: "supply_responsibility", label: "Who supplies which materials and tools?", type: "textarea", optional: true }
      ]},
      { title: "Rate and payment", fields: [
        { id: "rate", label: "Rate", type: "text", optional: true },
        { id: "unit", label: "Rate unit", type: "text", optional: true },
        { id: "payment_stages", label: "Payment stages", type: "textarea", optional: true }
      ]},
      { title: "Measurement and quality", fields: [
        { id: "measurement_method", label: "How will it be measured?", type: "text", optional: true },
        { id: "quality_standard", label: "Expected quality standard", type: "text", optional: true },
        { id: "faulty_work", label: "Who redoes faulty work?", type: "text", optional: true }
      ]},
      { title: "Completion", fields: [
        { id: "completion_proof", label: "What proof is required?", type: "text", optional: true },
        { id: "handover", label: "Handover requirements", type: "text", optional: true },
        { id: "pending_work", label: "Pending work", type: "textarea", optional: true }
      ]}
    ],
    plan: { title: "Your work order summary", sections: ["One-page work order summary for both sides to review and confirm"] }
  },
  {
    id: "angad-aapka-doot",
    name: "ANGAD: Aapka Doot",
    tagline: "The right vendor, labour or professional reaches you fast.",
    steps: [
      { title: "Need", fields: [
        { id: "need_type", label: "What do you need?", type: "choice", optional: true, choices: ["Vendor", "Labour", "Architect", "Contractor", "Customer lead"] }
      ]},
      { title: "Work details", fields: [
        { id: "work_details", label: "What work is required and how big is it?", type: "textarea", optional: true }
      ]},
      { title: "Location", fields: [
        { id: "site_area", label: "Site area", type: "text", optional: true },
        { id: "acceptable_distance", label: "Acceptable distance", type: "text", optional: true }
      ]},
      { title: "Budget", fields: [
        { id: "budget_rate", label: "Budget range or rate", type: "text", optional: true }
      ]},
      { title: "Needed by", fields: [
        { id: "needed_by", label: "Required by date", type: "date", optional: true },
        { id: "urgency", label: "Urgency", type: "text", optional: true }
      ]},
      { title: "Connection", fields: [
        { id: "connector", label: "Who will make the connection?", type: "text", optional: true },
        { id: "connection_deadline", label: "By when?", type: "text", optional: true }
      ]}
    ],
    plan: { title: "Your connection request", sections: ["Requirement message ready to send", "Shortlist format"] }
  },
  {
    id: "third-eye-remote-pmc",
    name: "Third Eye Remote PMC",
    tagline: "The owner is away but knows the real progress.",
    steps: [
      { title: "Project", fields: [
        { id: "project_type", label: "Project type", type: "text", optional: true },
        { id: "location", label: "Location", type: "text", optional: true },
        { id: "stage", label: "Current stage", type: "text", optional: true },
        { id: "size", label: "Project size", type: "text", optional: true }
      ]},
      { title: "Blind spots", fields: [
        { id: "blind_spots", label: "What is difficult to monitor?", type: "choice", optional: true, multiple: true, choices: ["Progress", "Labour", "Material", "Quality", "Safety"] }
      ]},
      { title: "Daily proof", fields: [
        { id: "proof_owner", label: "Who sends the updates and three photos?", type: "text", optional: true },
        { id: "labour_count", label: "How will labour count be reported?", type: "text", optional: true },
        { id: "work_done", label: "How will completed work be reported?", type: "text", optional: true }
      ]},
      { title: "Planned vs done", fields: [
        { id: "weekly_targets", label: "This week's targets", type: "textarea", optional: true }
      ]},
      { title: "Top risks", fields: [
        { id: "risks", label: "Delays, pending decisions or quality concerns", type: "textarea", optional: true }
      ]},
      { title: "Review", fields: [
        { id: "review_slot", label: "Daily or weekly review slot", type: "text", optional: true },
        { id: "action_owner", label: "Who owns each action?", type: "text", optional: true }
      ]}
    ],
    plan: { title: "Your remote project-control plan", sections: ["Plan vs actual sheet", "Issue tracker with issue, owner, date and status"] }
  },
  {
    id: "cegpa-payment-assurance",
    name: "CEGPA: Payment Assurance",
    tagline: "Dues are agreed, backed by proof and followed up.",
    steps: [
      { title: "Business", fields: [
        { id: "business_type", label: "Business type", type: "text", optional: true },
        { id: "who_owes_whom", label: "Who owes whom?", type: "text", optional: true }
      ]},
      { title: "Amount and due date", fields: [
        { id: "total_amount", label: "Total amount", type: "text", optional: true },
        { id: "paid_amount", label: "Amount paid", type: "text", optional: true },
        { id: "balance", label: "Balance", type: "text", optional: true },
        { id: "due_date", label: "Due date", type: "date", optional: true }
      ]},
      { title: "What is agreed", fields: [
        { id: "agreement_basis", label: "What records the agreement?", type: "choice", optional: true, choices: ["Agreement", "Quotation", "WhatsApp", "Nothing in writing"] }
      ]},
      { title: "Proof", fields: [
        { id: "proof", label: "Milestone, work completed and invoice details", type: "textarea", optional: true }
      ]},
      { title: "Status", fields: [
        { id: "payment_status", label: "Payment status", type: "choice", optional: true, choices: ["Overdue", "Partly paid", "Disputed"] },
        { id: "status_reason", label: "Reason for the status", type: "textarea", optional: true }
      ]},
      { title: "Follow-up", fields: [
        { id: "last_reply", label: "Last reply received", type: "textarea", optional: true },
        { id: "next_followup_date", label: "Next follow-up date", type: "date", optional: true },
        { id: "unpaid_next_step", label: "Next step if unpaid", type: "text", optional: true }
      ]}
    ],
    plan: { title: "Your payment follow-up plan", sections: ["Dues list", "Follow-up message"], disclaimer: "This is not legal advice." }
  },
  {
    id: "angad-follow-up",
    name: "ANGAD Follow Up",
    tagline: "No lead or due gets forgotten.",
    steps: [
      { title: "Purpose", fields: [
        { id: "purpose", label: "What is this follow-up for?", type: "choice", optional: true, choices: ["Lead", "Customer", "Vendor", "Payment"] }
      ]},
      { title: "Contact", fields: [
        { id: "contact_name", label: "Name", type: "text", optional: true },
        { id: "contact_number", label: "Number", type: "tel", optional: true },
        { id: "requirement", label: "Requirement", type: "text", optional: true }
      ]},
      { title: "Stage", fields: [
        { id: "stage", label: "Current stage", type: "choice", optional: true, choices: ["New", "Contacted", "Interested", "Quotation sent"] }
      ]},
      { title: "Last contact", fields: [
        { id: "last_contact", label: "What was said?", type: "textarea", optional: true }
      ]},
      { title: "Next action", fields: [
        { id: "next_action", label: "What is the next action?", type: "choice", optional: true, choices: ["Call", "WhatsApp", "Meeting"] },
        { id: "next_action_date", label: "Action date", type: "date", optional: true }
      ]},
      { title: "Block and result", fields: [
        { id: "blocker", label: "What is holding them back?", type: "textarea", optional: true },
        { id: "outcome", label: "Outcome", type: "text", optional: true }
      ]}
    ],
    plan: { title: "Your follow-up list", sections: ["Today's call list sorted by date", "Outcome tags"] }
  },
  {
    id: "build-quick",
    name: "BUILD Quick",
    tagline: "Be findable and easy to enquire with. One-day setup target after receiving all materials.",
    steps: [
      { title: "Business", fields: [
        { id: "business_name", label: "Business name", type: "text", optional: true },
        { id: "category", label: "Business category", type: "text", optional: true },
        { id: "service_area", label: "Area served", type: "text", optional: true }
      ]},
      { title: "Top 5 offers", fields: [
        { id: "offers", label: "List up to five offers, each with a 'from ₹' price", type: "textarea", optional: true }
      ]},
      { title: "Contact", fields: [
        { id: "whatsapp", label: "WhatsApp number", type: "tel", optional: true },
        { id: "location", label: "Location", type: "text", optional: true },
        { id: "hours", label: "Business hours", type: "text", optional: true }
      ]},
      { title: "Content ready", fields: [
        { id: "content_assets", label: "What content is ready?", type: "choice", optional: true, multiple: true, choices: ["Logo", "Photos", "Descriptions"] }
      ]},
      { title: "Enquiry method", fields: [
        { id: "enquiry_method", label: "How should customers enquire?", type: "choice", optional: true, choices: ["WhatsApp message", "Call", "Form"] }
      ]},
      { title: "Launch date", fields: [
        { id: "launch_date", label: "Target launch date", type: "date", optional: true },
        { id: "pending_items", label: "What is still pending?", type: "textarea", optional: true }
      ]}
    ],
    plan: { title: "Your BUILD Quick setup pack", sections: ["WhatsApp profile text", "Catalogue list", "Enquiry message"] }
  },
  {
    id: "build-professional",
    name: "BUILD Professional",
    tagline: "Build a steady monthly enquiry system.",
    steps: [
      { title: "Business", fields: [
        { id: "business_type", label: "Business type", type: "text", optional: true },
        { id: "target_customer", label: "Target customer", type: "text", optional: true },
        { id: "service_area", label: "Area served", type: "text", optional: true }
      ]},
      { title: "Target", fields: [
        { id: "monthly_enquiry_target", label: "Enquiries wanted per month", type: "number", optional: true }
      ]},
      { title: "Proof", fields: [
        { id: "completed_projects", label: "Completed projects", type: "text", optional: true },
        { id: "proof_assets", label: "Photos and reviews available", type: "textarea", optional: true }
      ]},
      { title: "Channels", fields: [
        { id: "channels", label: "Which channels are in use?", type: "choice", optional: true, multiple: true, choices: ["Website", "Catalogue", "Instagram", "WhatsApp"] }
      ]},
      { title: "Handling", fields: [
        { id: "reply_owner", label: "Who replies?", type: "text", optional: true },
        { id: "reply_speed", label: "How fast do they reply?", type: "text", optional: true },
        { id: "followup_owner", label: "Who follows up?", type: "text", optional: true }
      ]},
      { title: "Launch plan", fields: [
        { id: "priority", label: "Top priority", type: "text", optional: true },
        { id: "timeline", label: "Timeline", type: "text", optional: true },
        { id: "pending_resources", label: "Pending resources", type: "textarea", optional: true }
      ]}
    ],
    plan: { title: "Your 30-day enquiry system", sections: ["30-day content plan", "Enquiry-to-order flow", "Weekly numbers to track"] }
  },
  {
    id: "seekho-learn",
    name: "SEEKHO Learn",
    tagline: "A skill you can use on real work in 30 days.",
    steps: [
      { title: "Need", fields: [
        { id: "work_skill", label: "Which work needs this skill?", type: "text", optional: true }
      ]},
      { title: "Level", fields: [
        { id: "current_level", label: "Can you do it alone today?", type: "choice", optional: true, choices: ["Yes", "Partly", "No"] }
      ]},
      { title: "Format", fields: [
        { id: "learning_format", label: "Preferred learning format", type: "choice", optional: true, choices: ["Live class", "Recorded", "Practical", "Guided session"] }
      ]},
      { title: "Time", fields: [
        { id: "hours_per_week", label: "Hours available per week", type: "text", optional: true },
        { id: "preferred_days", label: "Preferred days", type: "text", optional: true }
      ]},
      { title: "Practice task", fields: [
        { id: "practice_task", label: "One real task to practise on", type: "textarea", optional: true }
      ]},
      { title: "Doubts", fields: [
        { id: "doubts", label: "Topics that need more explanation", type: "textarea", optional: true }
      ]}
    ],
    plan: { title: "Your 4-week learning roadmap", sections: ["Four-week roadmap", "One practice task each week", "One progress check each week"] }
  }
];

export function getServicePlan(serviceId) {
  return servicesPlans.find((service) => service.id === serviceId) || null;
}

export function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(message || "Hello, I would like to discuss my CEG plan.");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

/*
 * The host application should build the plan from the user's non-empty answers,
 * render the service.plan sections, and provide:
 *   Copy    — copy the generated plan text
 *   WhatsApp — open buildWhatsAppUrl(generatedPlanText)
 *   Edit    — return to the six-step answers without clearing them
 *
 * Do not require any answer: all fields are optional.
 */