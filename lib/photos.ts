import sizes from "./image-sizes.json";

export type Photo = { src: string; alt: string; caption?: string };

/** Width and height of a file in /public/images. */
export const sizeOf = (src: string) => (sizes as unknown as Record<string, [number, number]>)[src] ?? [4, 3];

export const federalCourt: Photo[] = [
  { src: "/images/poj/poj1.jpg", alt: "The TAMS team, Federal Court of Malaysia", caption: "The TAMS team" },
  { src: "/images/poj/poj9.jpg", alt: "TAMS training day, Federal Court of Malaysia", caption: "TAMS training day" },
  {
    src: "/images/poj/poj6.jpg",
    alt: "Working through the system with the team, Federal Court of Malaysia",
    caption: "Working through the system with the team",
  },
  {
    src: "/images/poj/poj8.jpg",
    alt: "Mahkamah Pengerang, Johor, Federal Court of Malaysia",
    caption: "Mahkamah Pengerang, Johor",
  },
  { src: "/images/poj/poj7.jpg", alt: "RVT cabling, Johor, Federal Court of Malaysia", caption: "RVT cabling, Johor" },
  {
    src: "/images/poj/poj5.jpg",
    alt: "RVT project, Kuala Lumpur, Federal Court of Malaysia",
    caption: "RVT project, Kuala Lumpur",
  },
  {
    src: "/images/poj/poj4.jpg",
    alt: "Behind the camera for a live broadcast, Federal Court of Malaysia",
    caption: "Behind the camera for a live broadcast",
  },
  {
    src: "/images/poj/poj3.jpg",
    alt: "RCNA wireless training, Federal Court of Malaysia",
    caption: "RCNA wireless training",
  },
  { src: "/images/poj/poj2.jpg", alt: "Security training, Federal Court of Malaysia", caption: "Security training" },
  { src: "/images/poj/poj10.jpg", alt: "Team camp dinner, Federal Court of Malaysia", caption: "Team camp dinner" },
];

export const denso: Photo[] = [
  { src: "/images/denso/denso (1).jpg", alt: "Day one. Denso Malaysia", caption: "Day one." },
  {
    src: "/images/denso/denso.jpg",
    alt: "Lucky draw system for the annual dinner, Power Apps in front and UiPath behind. Denso Malaysia",
    caption: "Lucky draw system for the annual dinner, Power Apps in front and UiPath behind.",
  },
  {
    src: "/images/denso/denso (4).jpg",
    alt: "Mapping the retirement letter process before automating it. Denso Malaysia",
    caption: "Mapping the retirement letter process before automating it.",
  },
  {
    src: "/images/denso/denso (12).jpg",
    alt: "Official photographer for the Denso Skills Competition. Denso Malaysia",
    caption: "Official photographer for the Denso Skills Competition.",
  },
  {
    src: "/images/denso/denso (7).jpg",
    alt: "Warranty claim summary, built in Power Apps. Denso Malaysia",
    caption: "Warranty claim summary, built in Power Apps.",
  },
  {
    src: "/images/denso/denso (6).jpg",
    alt: "Suited up for the production floor. Denso Malaysia",
    caption: "Suited up for the production floor.",
  },
  {
    src: "/images/denso/denso (5).jpg",
    alt: "The thank-you letter my supervisor sent to my college. Denso Malaysia",
    caption: "The thank-you letter my supervisor sent to my college.",
  },
  {
    src: "/images/denso/denso (13).jpg",
    alt: "Beginner RPA training with regional colleagues. Denso Malaysia",
    caption: "Beginner RPA training with regional colleagues.",
  },
  {
    src: "/images/denso/denso (10).jpg",
    alt: "Intermediate RPA training, Denso Asia. Denso Malaysia",
    caption: "Intermediate RPA training, Denso Asia.",
  },
  {
    src: "/images/denso/denso (14).jpg",
    alt: "Setting up the room for staff training. Denso Malaysia",
    caption: "Setting up the room for staff training.",
  },
  {
    src: "/images/denso/denso (9).jpg",
    alt: "Long Service Award, for 30 years and more. Denso Malaysia",
    caption: "Long Service Award, for 30 years and more.",
  },
  {
    src: "/images/denso/denso (8).jpg",
    alt: "Lion dance for Chinese New Year. Denso Malaysia",
    caption: "Lion dance for Chinese New Year.",
  },
  {
    src: "/images/denso/denso (11).jpg",
    alt: "Stock count day. No photos allowed inside, so here are my shoes. Denso Malaysia",
    caption: "Stock count day. No photos allowed inside, so here are my shoes.",
  },
];

export const evlife: Photo[] = [
  { src: "/images/projects/evlife/OnboardingScreen.jpg", alt: "EVLife app: Onboarding", caption: "Onboarding" },
  { src: "/images/projects/evlife/Login.jpg", alt: "EVLife app: Sign in", caption: "Sign in" },
  { src: "/images/projects/evlife/Homepage.jpg", alt: "EVLife app: Home screen", caption: "Home screen" },
  { src: "/images/projects/evlife/VehicleDetails.jpg", alt: "EVLife app: Vehicle details", caption: "Vehicle details" },
  { src: "/images/projects/evlife/ChargingMap.jpg", alt: "EVLife app: Charging map", caption: "Charging map" },
  {
    src: "/images/projects/evlife/ChargingConfirmation.jpg",
    alt: "EVLife app: Start charging",
    caption: "Start charging",
  },
  {
    src: "/images/projects/evlife/ChargingSessionScreen.jpg",
    alt: "EVLife app: Charging session",
    caption: "Charging session",
  },
  {
    src: "/images/projects/evlife/ReceiptCharging.jpg",
    alt: "EVLife app: Receipt, top half",
    caption: "Receipt, top half",
  },
  {
    src: "/images/projects/evlife/ChargingReceipt.jpg",
    alt: "EVLife app: Receipt, bottom half",
    caption: "Receipt, bottom half",
  },
  {
    src: "/images/projects/evlife/ChargingHistory.jpg",
    alt: "EVLife app: Charging history",
    caption: "Charging history",
  },
  { src: "/images/projects/evlife/EVA(AI Assistant).jpg", alt: "EVLife app: EVA assistant", caption: "EVA assistant" },
  {
    src: "/images/projects/evlife/BookingSelectVehicle.jpg",
    alt: "EVLife app: Booking: pick the car",
    caption: "Booking: pick the car",
  },
  {
    src: "/images/projects/evlife/BookingSelectService.jpg",
    alt: "EVLife app: Booking: pick the service",
    caption: "Booking: pick the service",
  },
  {
    src: "/images/projects/evlife/BookingSelectSeviceCentre.jpg",
    alt: "EVLife app: Booking: pick the centre",
    caption: "Booking: pick the centre",
  },
  {
    src: "/images/projects/evlife/BookingSelectDate.jpg",
    alt: "EVLife app: Booking: pick the date",
    caption: "Booking: pick the date",
  },
  {
    src: "/images/projects/evlife/BookingSelectTime.jpg",
    alt: "EVLife app: Booking: pick the time",
    caption: "Booking: pick the time",
  },
  {
    src: "/images/projects/evlife/BookingDescribetheIssue.jpg",
    alt: "EVLife app: Booking: describe the issue",
    caption: "Booking: describe the issue",
  },
  { src: "/images/projects/evlife/ReviewBooking.jpg", alt: "EVLife app: Booking: review", caption: "Booking: review" },
  {
    src: "/images/projects/evlife/ServiceTracking.jpg",
    alt: "EVLife app: Service tracking",
    caption: "Service tracking",
  },
  { src: "/images/projects/evlife/ProfileScreen.jpg", alt: "EVLife app: Profile", caption: "Profile" },
];

export const rostam: Photo[] = [
  { src: "/images/projects/rostam/rostam.png", alt: "Rostam Mart: Homepage", caption: "Homepage" },
  { src: "/images/projects/rostam/rostam (17).png", alt: "Rostam Mart: Shop", caption: "Shop" },
  { src: "/images/projects/rostam/rostam (2).png", alt: "Rostam Mart: Cart", caption: "Cart" },
  { src: "/images/projects/rostam/rostam (3).png", alt: "Rostam Mart: Checkout", caption: "Checkout" },
  { src: "/images/projects/rostam/rostam (10).png", alt: "Rostam Mart: Order confirmed", caption: "Order confirmed" },
  { src: "/images/projects/rostam/rostam (9).png", alt: "Rostam Mart: Invoice", caption: "Invoice" },
  { src: "/images/projects/rostam/rostam (8).png", alt: "Rostam Mart: My orders", caption: "My orders" },
  { src: "/images/projects/rostam/rostam (5).png", alt: "Rostam Mart: Admin dashboard", caption: "Admin dashboard" },
  { src: "/images/projects/rostam/rostam (11).png", alt: "Rostam Mart: Manage orders", caption: "Manage orders" },
  {
    src: "/images/projects/rostam/rostam (7).png",
    alt: "Rostam Mart: Executive summary",
    caption: "Executive summary",
  },
  { src: "/images/projects/rostam/rostam (14).png", alt: "Rostam Mart: Manage products", caption: "Manage products" },
  { src: "/images/projects/rostam/rostam (16).png", alt: "Rostam Mart: Sales report", caption: "Sales report" },
  { src: "/images/projects/rostam/rostam (12).png", alt: "Rostam Mart: Edit product", caption: "Edit product" },
  { src: "/images/projects/rostam/rostam (13).png", alt: "Rostam Mart: Add product", caption: "Add product" },
  { src: "/images/projects/rostam/rostam (15).png", alt: "Rostam Mart: Profile", caption: "Profile" },
  { src: "/images/projects/rostam/rostam (4).png", alt: "Rostam Mart: Register", caption: "Register" },
  { src: "/images/projects/rostam/rostam (6).png", alt: "Rostam Mart: Sign in", caption: "Sign in" },
];

export const pawsible: Photo[] = [
  { src: "/images/projects/pawsible/pawsible.png", alt: "Pawsible: Landing page", caption: "Landing page" },
  { src: "/images/projects/pawsible/pawsible (4).png", alt: "Pawsible: Browse pets", caption: "Browse pets" },
  { src: "/images/projects/pawsible/pawsible (5).png", alt: "Pawsible: Pet profile", caption: "Pet profile" },
  { src: "/images/projects/pawsible/pawsible (6).png", alt: "Pawsible: Matching quiz", caption: "Matching quiz" },
  {
    src: "/images/projects/pawsible/pawsible (10).png",
    alt: "Pawsible: Adoption requests",
    caption: "Adoption requests",
  },
  {
    src: "/images/projects/pawsible/pawsible (7).png",
    alt: "Pawsible: Rewards leaderboard",
    caption: "Rewards leaderboard",
  },
  { src: "/images/projects/pawsible/pawsible (8).png", alt: "Pawsible: Saved pets", caption: "Saved pets" },
  { src: "/images/projects/pawsible/pawsible (9).png", alt: "Pawsible: User profile", caption: "User profile" },
  {
    src: "/images/projects/pawsible/pawsible (3).png",
    alt: "Pawsible: How adoption works",
    caption: "How adoption works",
  },
  { src: "/images/projects/pawsible/pawsible (2).png", alt: "Pawsible: Features", caption: "Features" },
  { src: "/images/projects/pawsible/pawsible (1).png", alt: "Pawsible: Sign in", caption: "Sign in" },
];

export const spendly: Photo[] = [
  { src: "/images/projects/spendly/spendly.png", alt: "Spendly: Dashboard", caption: "Dashboard" },
  { src: "/images/projects/spendly/spendly2.png", alt: "Spendly: Analytics", caption: "Analytics" },
  { src: "/images/projects/spendly/spendly5.png", alt: "Spendly: All expenses", caption: "All expenses" },
  { src: "/images/projects/spendly/spendly4.png", alt: "Spendly: Budgets", caption: "Budgets" },
  { src: "/images/projects/spendly/spendly6.png", alt: "Spendly: Goals", caption: "Goals" },
  { src: "/images/projects/spendly/spendly3.png", alt: "Spendly: Income", caption: "Income" },
];

export const insight: Photo[] = [
  { src: "/images/projects/insightAI/insight2.png", alt: "InsightAI: Report dashboard", caption: "Report dashboard" },
  {
    src: "/images/projects/insightAI/insight3.png",
    alt: "InsightAI: Trend and written summary",
    caption: "Trend and written summary",
  },
  { src: "/images/projects/insightAI/insight.png", alt: "InsightAI: Upload a CSV", caption: "Upload a CSV" },
];

export const fyp: Photo[] = [
  { src: "/images/activities/fyp/fyp3.jpeg", alt: "The EVLife booth", caption: "The EVLife booth" },
  { src: "/images/activities/fyp/fyp2.jpeg", alt: "At our booth", caption: "At our booth" },
  { src: "/images/activities/fyp/fyp1.jpeg", alt: "Group photo", caption: "Group photo" },
];

export const bankIslam: Photo[] = [
  {
    src: "/images/activities/bankislam/bankislam (5).jpeg",
    alt: "Neon sign at the office",
    caption: "Neon sign at the office",
  },
  {
    src: "/images/activities/bankislam/bankislam (2).jpeg",
    alt: "At the main entrance",
    caption: "At the main entrance",
  },
  { src: "/images/activities/bankislam/bankislam (3).jpeg", alt: "The briefing", caption: "The briefing" },
  {
    src: "/images/activities/bankislam/bankislam (4).jpeg",
    alt: "Listening to the speaker",
    caption: "Listening to the speaker",
  },
  { src: "/images/activities/bankislam/bankislam.jpeg", alt: "The lobby", caption: "The lobby" },
  {
    src: "/images/activities/bankislam/bankislam (1).jpeg",
    alt: "Out on the rooftop during the tour",
    caption: "Out on the rooftop during the tour",
  },
];

export const mashMelt: Photo[] = [
  { src: "/images/activities/techno/technofest (4).jpeg", alt: "The whole team", caption: "The whole team" },
  { src: "/images/activities/techno/technofest (3).jpeg", alt: "Behind the stall", caption: "Behind the stall" },
  {
    src: "/images/activities/techno/technofest (1).jpeg",
    alt: "The potato cheese bowl",
    caption: "The potato cheese bowl",
  },
  { src: "/images/activities/techno/technofest.jpeg", alt: "Our RM10 combo poster", caption: "Our RM10 combo poster" },
  { src: "/images/activities/techno/technofest (2).jpeg", alt: "At the stall", caption: "At the stall" },
  { src: "/images/activities/techno/technofest (5).jpeg", alt: "Serving", caption: "Serving" },
];

export const devfest: Photo[] = [
  { src: "/images/activities/devfest/devfest (2).jpeg", alt: "My attendee pass", caption: "My attendee pass" },
  { src: "/images/activities/devfest/devfest (1).jpeg", alt: "At the entrance", caption: "At the entrance" },
  {
    src: "/images/activities/devfest/devfest (5).jpeg",
    alt: "Shirt, stickers and lanyard",
    caption: "Shirt, stickers and lanyard",
  },
  { src: "/images/activities/devfest/devfest (3).jpeg", alt: "Day one opening", caption: "Day one opening" },
  { src: "/images/activities/devfest/devfest (4).jpeg", alt: "One of the talks", caption: "One of the talks" },
  {
    src: "/images/activities/devfest/devfest (6).jpeg",
    alt: "From Server to Screen, the Dart session",
    caption: "From Server to Screen, the Dart session",
  },
];

export const futsal: Photo[] = [
  { src: "/images/activities/futsal/futsal (2).jpeg", alt: "Third place medals", caption: "Third place medals" },
  { src: "/images/activities/futsal/futsal (3).jpeg", alt: "Between matches", caption: "Between matches" },
  { src: "/images/activities/futsal/futsal (1).jpeg", alt: "The registration desk", caption: "The registration desk" },
];

export const doctorDay: Photo[] = [
  { src: "/images/activities/doctorday/doctorday (1).jpeg", alt: "Crew pass", caption: "Crew pass" },
  { src: "/images/activities/doctorday/doctorday (4).jpeg", alt: "The water station", caption: "The water station" },
  {
    src: "/images/activities/doctorday/doctorday (3).jpeg",
    alt: "Near the finish line",
    caption: "Near the finish line",
  },
  { src: "/images/activities/doctorday/doctorday (5).jpeg", alt: "The venue", caption: "The venue" },
  { src: "/images/activities/doctorday/doctorday (2).jpeg", alt: "Out on the route", caption: "Out on the route" },
];

export const aeon: Photo[] = [
  { src: "/images/activities/aeon/aeon (2).jpeg", alt: "Group photo", caption: "Group photo" },
  { src: "/images/activities/aeon/aeon (3).jpeg", alt: "With the AEON Bank team", caption: "With the AEON Bank team" },
  { src: "/images/activities/aeon/aeon (1).jpeg", alt: "During the session", caption: "During the session" },
];
