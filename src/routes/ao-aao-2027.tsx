import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  FileText,
  GraduationCap,
  IdCard,
  Info,
  Layers,
  PenTool,
  Share2,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import logoImage from "@/assets/transparent-image.png";

export const Route = createFileRoute("/ao-aao-2027")({
  head: () => ({
    meta: [
      {
        title: "Karnataka AO & AAO Recruitment 2027 — Exam Dates, Eligibility & Prep | Krishikuta",
      },
      {
        name: "description",
        content:
          "Independent information portal for Karnataka Agriculture Officer (AO) & Assistant Agriculture Officer (AAO) Recruitment 2027. Check exam schedule, timings, age limit, required documents, and exam preparation resources.",
      },
      {
        name: "keywords",
        content:
          "Karnataka AO AAO 2027, Agriculture Officer recruitment 2027, Assistant Agriculture Officer exam dates, Kalyana Karnataka Vrinda exam, AO AAO eligibility, AO AAO documents required, Krishikuta AO AAO preparation",
      },
      {
        property: "og:title",
        content: "Karnataka AO & AAO Recruitment 2027 — Exam Dates, Eligibility & Preparation",
      },
      {
        property: "og:description",
        content:
          "Exam schedule (23–25 Jan 2027), timings, documents checklist, age limit table, and structured preparation resources for Karnataka AO & AAO aspirants.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Karnataka AO & AAO Recruitment 2027 — Exam Information Portal",
      },
      {
        name: "twitter:description",
        content:
          "Check Karnataka AO & AAO 2027 exam dates, timings, age limit, documents required, and preparation resources.",
      },
    ],
    links: [{ rel: "canonical", href: "https://krishikuta.com/ao-aao-2027" }],
  }),
  component: AoAao2027Page,
});

const examSchedule = [
  {
    exam: "Kalyana Karnataka Vrinda Written Exam",
    date: "23-01-2027",
    dayLabel: "23 January 2027",
  },
  {
    exam: "Remaining Basic Cadre Written Examination",
    date: "24-01-2027",
    dayLabel: "24 January 2027",
  },
  {
    exam: "Compulsory Kannada Language Test",
    date: "25-01-2027",
    dayLabel: "25 January 2027",
  },
];

const examTimings = [
  { test: "Paper-1", time: "10:30 AM – 12:30 PM" },
  { test: "Paper-2", time: "2:30 PM – 4:30 PM" },
  { test: "Kannada Language Test", time: "3:00 PM – 5:00 PM" },
];

const documentsRequired = [
  {
    number: 1,
    title: "Aadhaar Card",
    note: "Valid identity proof with accurate personal details.",
    icon: IdCard,
  },
  {
    number: 2,
    title: "SSLC Marks Card",
    note: "Used for date of birth and name verification.",
    icon: FileText,
  },
  {
    number: 3,
    title: "Graduation Marks Card and Degree Certificate",
    note: "Relevant agricultural degree marks cards and certificate.",
    icon: GraduationCap,
  },
  {
    number: 4,
    title: "Caste and Income Certificate (if applicable)",
    note: "Valid certificate issued by the competent authority.",
    icon: FileCheck2,
  },
  {
    number: 5,
    title: "Recent Photograph",
    note: "Clear, recent passport-size photograph.",
    icon: Camera,
  },
  {
    number: 6,
    title: "Scanned Copy of Signature",
    note: "Legible scanned signature in the prescribed format.",
    icon: PenTool,
  },
  {
    number: 7,
    title: "Reservation-related Certificates (if applicable)",
    note: "Kalyana Karnataka / Rural / Kannada Medium / other applicable certificates.",
    icon: ShieldCheck,
  },
  {
    number: 8,
    title: "Active Mobile Number and Email Address",
    note: "Required for OTP verification, updates, and official alerts.",
    icon: Smartphone,
  },
];

const ageLimits = [
  { category: "General Category", maxAge: "40 Years" },
  { category: "Category 2A, 2B, 3A and 3B", maxAge: "43 Years" },
  { category: "Scheduled Caste (SC)", maxAge: "45 Years" },
  { category: "Scheduled Tribe (ST)", maxAge: "45 Years" },
  { category: "Category-1", maxAge: "45 Years" },
];

const prepFeatures = [
  {
    title: "Free Practice Tests",
    desc: "Topic-focused practice sets to help you build accuracy and confidence.",
    icon: ClipboardCheck,
  },
  {
    title: "Exam-Oriented Mock Tests",
    desc: "Structured mock tests aligned with AO & AAO examination requirements.",
    icon: Target,
  },
  {
    title: "Subject-Wise Practice Questions",
    desc: "Focused agriculture subject drills covering key syllabus areas.",
    icon: BookOpen,
  },
  {
    title: "Examination-Pattern-Based Assessments",
    desc: "Timed assessments designed to reflect real exam pressure and format.",
    icon: Layers,
  },
  {
    title: "Performance Evaluation",
    desc: "Identify strengths and weak areas to prioritize revision effectively.",
    icon: BarChart3,
  },
];

const vacancyDetails = [
  {
    postName: "Agriculture Officer (85%)",
    kalyanaKarnataka: "40",
    residualRootGroup: "73",
    total: "113",
  },
  {
    postName: "Agriculture Officer (15%)",
    kalyanaKarnataka: "6",
    residualRootGroup: "13",
    total: "19",
  },
  {
    postName: "Assistant Agriculture Officer (85%)",
    kalyanaKarnataka: "221",
    residualRootGroup: "847",
    total: "1,068",
  },
  {
    postName: "Assistant Agriculture Officer (15%)",
    kalyanaKarnataka: "37",
    residualRootGroup: "149",
    total: "186",
  },
];

const vacancyTotals = {
  kalyanaKarnataka: "304",
  residualRootGroup: "1,082",
  total: "1,386",
};

const quickNavLinks = [
  { href: "#exam-schedule", label: "Exam Schedule" },
  { href: "#vacancy-details", label: "Vacancy Details" },
  { href: "#documents-required", label: "Documents" },
  { href: "#eligibility", label: "Age Limit" },
  { href: "#exam-preparation", label: "Preparation" },
  { href: "#register-section", label: "Register" },
];

const whatsappShareUrl =
  "https://wa.me/?text=" +
  encodeURIComponent(
    "Karnataka AO & AAO Recruitment 2027 — Exam Dates (23–25 Jan 2027), Timings, Age Limit, Documents Required & Preparation Info: https://krishikuta.com/ao-aao-2027",
  );

function AoAao2027Page() {
  const scrollToSchedule = () => {
    const el = document.getElementById("exam-schedule");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <article className="bg-white text-foreground">
      {/* HERO SECTION */}
      <header className="bg-white border-b border-border">
        <div className="container-px mx-auto max-w-6xl py-8 md:py-12">
          {/* Portal Identity Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-border">
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="Krishikuta" className="h-9 sm:h-10 w-auto object-contain" />
              <div className="h-7 w-px bg-border" aria-hidden="true" />
              <div className="leading-tight">
                <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  Exam Information Portal
                </p>
                <p className="text-xs text-muted-foreground">
                  Independent Prep Resource · Krishikuta
                </p>
              </div>
            </div>
            <Badge
              variant="outline"
              className="border-amber-600/40 bg-amber-50 text-amber-900 font-semibold px-3 py-1 rounded-sm text-xs"
            >
              Recruitment Notice Guide 2027
            </Badge>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Heading & CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary border-l-4 border-amber-600 pl-3 mb-4">
                Karnataka Recruitment · AO &amp; AAO 2027
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-display font-extrabold text-[#0f2e1c] leading-[1.18] tracking-tight">
                KARNATAKA AGRICULTURE OFFICER &amp; ASSISTANT AGRICULTURE OFFICER RECRUITMENT 2027
              </h1>

              <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                All important examination information, eligibility details, document requirements
                and preparation resources in one place.
              </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button
                  type="button"
                  size="lg"
                  onClick={scrollToSchedule}
                  className="bg-primary hover:bg-[#14532d] text-primary-foreground font-semibold h-12 px-6 rounded-md text-sm sm:text-base"
                >
                  View Examination Details
                  <ArrowDown className="ml-2 w-4 h-4" aria-hidden="true" />
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-2 border-amber-600 bg-amber-50 hover:bg-amber-100 text-[#4a3508] font-semibold h-12 px-6 rounded-md text-sm sm:text-base"
                >
                  <Link to="/register" search={{ service: "ao-aao-bank-exam" }}>
                    Start Free Mock Test
                    <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-muted-foreground">
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                >
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Share this notice on WhatsApp
                </a>
                <span className="hidden sm:inline text-border" aria-hidden="true">
                  |
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                  Verify final details with official notification
                </span>
              </div>
            </div>

            {/* Right: Prominent Announcement Banner */}
            <aside
              aria-labelledby="hero-schedule-heading"
              className="lg:col-span-5 rounded-md border-2 border-[#14532d] bg-[#f8faf8] overflow-hidden shadow-sm"
            >
              <div className="bg-[#14532d] text-white px-5 py-3.5 flex items-center justify-between gap-2 border-b-2 border-amber-500">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                  <h2
                    id="hero-schedule-heading"
                    className="text-sm font-bold uppercase tracking-wider text-white"
                  >
                    Examination Schedule
                  </h2>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                  Jan 2027
                </span>
              </div>

              <ul className="divide-y divide-border px-5 py-1">
                {examSchedule.map((item) => (
                  <li key={item.date} className="py-3.5 flex items-start gap-3">
                    <span className="shrink-0 mt-0.5 inline-flex items-center px-2.5 py-1 rounded bg-amber-100 border border-amber-300 text-[#5c3d06] text-xs font-bold tabular-nums">
                      {item.dayLabel.replace(" 2027", "")}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                        {item.dayLabel}
                      </p>
                      <p className="text-sm font-semibold text-foreground leading-snug mt-0.5">
                        {item.exam}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="px-5 py-3 bg-amber-50/80 border-t border-amber-200 text-xs text-amber-950">
                Dates shown above are subject to confirmation in the official recruitment
                notification and admit card.
              </div>
            </aside>
          </div>
        </div>

        {/* Sticky-friendly In-page Section Navigation */}
        <nav
          aria-label="Examination notice sections"
          className="border-t border-border bg-[#f4f7f4]"
        >
          <div className="container-px mx-auto max-w-6xl flex items-center gap-1 overflow-x-auto py-2">
            {quickNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 px-3 py-1.5 rounded text-xs sm:text-sm font-medium text-[#1b4332] hover:bg-white hover:text-primary border border-transparent hover:border-border transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* SECTION 3: EXAMINATION SCHEDULE & TIMINGS */}
      <section
        id="exam-schedule"
        aria-labelledby="schedule-section-title"
        className="scroll-mt-4 py-12 md:py-16 bg-white border-b border-border"
      >
        <div className="container-px mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1.5">
              Section 1 · Schedule &amp; Timings
            </p>
            <h2
              id="schedule-section-title"
              className="text-2xl md:text-3xl font-display font-bold text-[#0f2e1c]"
            >
              Examination Schedule &amp; Timings
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl">
              Review the examination dates and paper-wise timings below.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Examination Dates Table */}
            <Card className="rounded-md border border-border overflow-hidden shadow-none">
              <div className="bg-[#14532d] text-white px-5 py-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                <h3 className="text-sm sm:text-base font-semibold text-white">Examination Dates</h3>
              </div>
              <Table>
                <TableCaption className="sr-only">
                  Karnataka AO and AAO Recruitment 2027 Examination Dates
                </TableCaption>
                <TableHeader>
                  <TableRow className="bg-[#f4f7f4] hover:bg-[#f4f7f4]">
                    <TableHead
                      scope="col"
                      className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#14532d]"
                    >
                      Examination
                    </TableHead>
                    <TableHead
                      scope="col"
                      className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#14532d] text-right whitespace-nowrap"
                    >
                      Date
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {examSchedule.map((row) => (
                    <TableRow key={row.date} className="border-b border-border">
                      <th
                        scope="row"
                        className="px-5 py-4 text-left text-sm font-medium text-foreground align-middle"
                      >
                        {row.exam}
                      </th>
                      <TableCell className="px-5 py-4 text-right text-sm font-bold text-[#14532d] whitespace-nowrap tabular-nums">
                        {row.date}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>

            {/* Examination Timings Table */}
            <Card className="rounded-md border border-border overflow-hidden shadow-none">
              <div className="bg-[#14532d] text-white px-5 py-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                <h3 className="text-sm sm:text-base font-semibold text-white">
                  Examination Timings
                </h3>
              </div>
              <Table>
                <TableCaption className="sr-only">
                  Karnataka AO and AAO Recruitment 2027 Examination Timings
                </TableCaption>
                <TableHeader>
                  <TableRow className="bg-[#f4f7f4] hover:bg-[#f4f7f4]">
                    <TableHead
                      scope="col"
                      className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#14532d]"
                    >
                      Test
                    </TableHead>
                    <TableHead
                      scope="col"
                      className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#14532d] text-right whitespace-nowrap"
                    >
                      Time
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {examTimings.map((row) => (
                    <TableRow key={row.test} className="border-b border-border">
                      <th
                        scope="row"
                        className="px-5 py-4 text-left text-sm font-medium text-foreground align-middle"
                      >
                        {row.test}
                      </th>
                      <TableCell className="px-5 py-4 text-right text-sm font-bold text-[#14532d] whitespace-nowrap tabular-nums">
                        {row.time}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>

          {/* Official Verification Note */}
          <div
            role="note"
            className="mt-6 rounded-md border border-amber-300 border-l-4 border-l-amber-600 bg-amber-50/70 p-4 flex items-start gap-3"
          >
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-amber-950 leading-relaxed">
              <strong className="font-semibold">Important Note:</strong> Candidates are advised to
              verify the final examination schedule, reporting time, and paper-wise timings directly
              in the official recruitment notification and their issued admit card.
            </p>
          </div>
        </div>
      </section>

      {/* TOTAL VACANCY DETAILS */}
      <section
        id="vacancy-details"
        aria-labelledby="vacancy-section-title"
        className="scroll-mt-4 py-12 md:py-16 bg-[#f7faf7] border-b border-border"
      >
        <div className="container-px mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1.5">
              Section 2 · Total Vacancy Details
            </p>
            <h2
              id="vacancy-section-title"
              className="text-2xl md:text-3xl font-display font-bold text-[#0f2e1c]"
            >
              Total Vacancy Details
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl">
              Post-wise breakdown of vacancies across Kalyan Karnataka and Residual root group.
            </p>
          </div>

          {/* Summary Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <Card className="rounded-md border border-[#14532d]/25 bg-white p-5 shadow-none">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Total Vacancies
              </p>
              <p className="mt-1.5 text-3xl font-display font-extrabold text-[#0f2e1c] tabular-nums">
                {vacancyTotals.total}
              </p>
            </Card>
            <Card className="rounded-md border border-border bg-white p-5 shadow-none">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Kalyan Karnataka
              </p>
              <p className="mt-1.5 text-3xl font-display font-extrabold text-[#14532d] tabular-nums">
                {vacancyTotals.kalyanaKarnataka}
              </p>
            </Card>
            <Card className="rounded-md border border-border bg-white p-5 shadow-none">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Residual Root Group
              </p>
              <p className="mt-1.5 text-3xl font-display font-extrabold text-[#14532d] tabular-nums">
                {vacancyTotals.residualRootGroup}
              </p>
            </Card>
          </div>

          {/* Vacancy Breakdown Table */}
          <Card className="rounded-md border border-border overflow-hidden shadow-none bg-white">
            <div className="bg-[#14532d] text-white px-5 py-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
              <h3 className="text-sm sm:text-base font-semibold text-white">
                Post-Wise Vacancy Distribution
              </h3>
            </div>
            <Table>
              <TableCaption className="sr-only">
                Karnataka AO and AAO Recruitment 2027 Post-Wise Vacancy Details
              </TableCaption>
              <TableHeader>
                <TableRow className="bg-[#f4f7f4] hover:bg-[#f4f7f4]">
                  <TableHead
                    scope="col"
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#14532d]"
                  >
                    Post Name
                  </TableHead>
                  <TableHead
                    scope="col"
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#14532d] text-right whitespace-nowrap"
                  >
                    Kalyan Karnataka
                  </TableHead>
                  <TableHead
                    scope="col"
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#14532d] text-right whitespace-nowrap"
                  >
                    Residual root group
                  </TableHead>
                  <TableHead
                    scope="col"
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#14532d] text-right whitespace-nowrap"
                  >
                    Total
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vacancyDetails.map((row) => (
                  <TableRow key={row.postName} className="border-b border-border">
                    <th
                      scope="row"
                      className="px-5 py-4 text-left text-sm font-medium text-foreground align-middle"
                    >
                      {row.postName}
                    </th>
                    <TableCell className="px-5 py-4 text-right text-sm text-foreground tabular-nums whitespace-nowrap">
                      {row.kalyanaKarnataka}
                    </TableCell>
                    <TableCell className="px-5 py-4 text-right text-sm text-foreground tabular-nums whitespace-nowrap">
                      {row.residualRootGroup}
                    </TableCell>
                    <TableCell className="px-5 py-4 text-right text-sm font-semibold text-[#14532d] tabular-nums whitespace-nowrap">
                      {row.total}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter className="bg-amber-50/80 border-t-2 border-amber-300">
                <TableRow className="hover:bg-amber-50/80">
                  <th scope="row" className="px-5 py-4 text-left text-sm font-bold text-[#0f2e1c]">
                    Total
                  </th>
                  <TableCell className="px-5 py-4 text-right text-sm font-bold text-[#0f2e1c] tabular-nums whitespace-nowrap">
                    {vacancyTotals.kalyanaKarnataka}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-right text-sm font-bold text-[#0f2e1c] tabular-nums whitespace-nowrap">
                    {vacancyTotals.residualRootGroup}
                  </TableCell>
                  <TableCell className="px-5 py-4 text-right text-sm font-extrabold text-[#14532d] tabular-nums whitespace-nowrap">
                    {vacancyTotals.total}
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </Card>

          <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
            Candidates should verify the final post-wise and reservation-wise vacancy matrix in the
            official recruitment notification.
          </p>
        </div>
      </section>

      {/* SECTION 4: DOCUMENTS REQUIRED */}
      <section
        id="documents-required"
        aria-labelledby="documents-section-title"
        className="scroll-mt-4 py-12 md:py-16 bg-white border-b border-border"
      >
        <div className="container-px mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1.5">
              Section 3 · Candidate Checklist
            </p>
            <h2
              id="documents-section-title"
              className="text-2xl md:text-3xl font-display font-bold text-[#0f2e1c]"
            >
              Documents Required
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl">
              Keep clear, updated copies of the following documents ready for application and
              verification.
            </p>
          </div>

          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {documentsRequired.map((doc) => (
              <li
                key={doc.number}
                className="bg-white border border-border rounded-md p-4 sm:p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded bg-[#edf5ee] border border-primary/15 flex items-center justify-center shrink-0">
                    <doc.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-sm tabular-nums">
                    {String(doc.number).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm sm:text-[15px] font-semibold text-foreground leading-snug">
                    {doc.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{doc.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 5: AGE LIMIT AND ELIGIBILITY */}
      <section
        id="eligibility"
        aria-labelledby="eligibility-section-title"
        className="scroll-mt-4 py-12 md:py-16 bg-[#f7faf7] border-b border-border"
      >
        <div className="container-px mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1.5">
              Section 4 · Eligibility Summary
            </p>
            <h2
              id="eligibility-section-title"
              className="text-2xl md:text-3xl font-display font-bold text-[#0f2e1c]"
            >
              Age Limit &amp; Eligibility
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl">
              Category-wise minimum and maximum age limit summary for candidates.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Minimum Age Highlight */}
            <Card className="lg:col-span-4 rounded-md border border-[#14532d]/25 bg-[#f4f7f4] p-6 shadow-none">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded bg-[#14532d] text-white flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  Minimum Age Requirement
                </p>
              </div>
              <p className="text-3xl font-display font-extrabold text-[#0f2e1c] tabular-nums">
                18 Years
              </p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Applies as the minimum age criterion across candidate categories, subject to the
                cut-off date specified in the official notification.
              </p>
            </Card>

            {/* Maximum Age Table */}
            <Card className="lg:col-span-8 rounded-md border border-border overflow-hidden shadow-none">
              <div className="bg-[#14532d] text-white px-5 py-3 flex items-center justify-between gap-2">
                <h3 className="text-sm sm:text-base font-semibold text-white">
                  Category-Wise Maximum Age Limit
                </h3>
                <span className="text-xs font-medium text-amber-200 whitespace-nowrap">
                  Min: 18 Years
                </span>
              </div>
              <Table>
                <TableCaption className="sr-only">
                  Category-wise minimum and maximum age limits for Karnataka AO and AAO Recruitment
                  2027
                </TableCaption>
                <TableHeader>
                  <TableRow className="bg-[#f4f7f4] hover:bg-[#f4f7f4]">
                    <TableHead
                      scope="col"
                      className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#14532d]"
                    >
                      Category
                    </TableHead>
                    <TableHead
                      scope="col"
                      className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#14532d] text-center whitespace-nowrap"
                    >
                      Minimum Age
                    </TableHead>
                    <TableHead
                      scope="col"
                      className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#14532d] text-right whitespace-nowrap"
                    >
                      Maximum Age
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ageLimits.map((row) => (
                    <TableRow key={row.category} className="border-b border-border">
                      <th
                        scope="row"
                        className="px-5 py-3.5 text-left text-sm font-medium text-foreground"
                      >
                        {row.category}
                      </th>
                      <TableCell className="px-5 py-3.5 text-center text-sm text-muted-foreground tabular-nums whitespace-nowrap">
                        18 Years
                      </TableCell>
                      <TableCell className="px-5 py-3.5 text-right text-sm font-bold text-[#14532d] tabular-nums whitespace-nowrap">
                        {row.maxAge}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>

          {/* One-Time Age Relaxation Note */}
          <div
            role="note"
            className="mt-6 rounded-md border border-amber-300 border-l-4 border-l-amber-600 bg-amber-50/70 p-4 flex items-start gap-3"
          >
            <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-amber-950 leading-relaxed">
              <strong className="font-semibold">Age Relaxation Note:</strong> Information provided
              includes a note regarding a{" "}
              <strong className="font-semibold">
                one-time five-year relaxation in the maximum age limit
              </strong>
              . Candidates must carefully verify the applicable terms, eligibility rules, and
              cut-off dates in the official recruitment notification before applying.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6: EXAM PREPARATION SECTION (PRIMARY CONVERSION AREA) */}
      <section
        id="exam-preparation"
        aria-labelledby="prep-section-title"
        className="scroll-mt-4 py-14 md:py-20 bg-white border-b border-border"
      >
        <div className="container-px mx-auto max-w-6xl">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1.5">
              Section 5 · Examination Preparation
            </p>
            <h2
              id="prep-section-title"
              className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-[#0f2e1c] tracking-tight"
            >
              PREPARE SMARTER FOR AO &amp; AAO 2027
            </h2>
            <p className="mt-2.5 text-lg font-medium text-amber-800">
              Don&apos;t just study. Test your preparation.
            </p>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Build consistency before exam day with structured practice resources, assessment
              guidance, and AO / AAO exam-focused mentorship through Krishikuta.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {prepFeatures.map((feature) => (
              <Card
                key={feature.title}
                className="rounded-md border border-border bg-white p-5 shadow-none"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded bg-[#edf5ee] border border-primary/15 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </Card>
            ))}

            {/* Quick Summary Card completing 3x2 grid on desktop */}
            <Card className="rounded-md border border-amber-300 bg-amber-50/70 p-5 shadow-none flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-1.5">
                Structured Guidance
              </p>
              <p className="text-sm font-medium text-amber-950 leading-relaxed">
                Explore the complete AO / AAO preparation syllabus, study support, and mock-test
                registration details on our dedicated program page.
              </p>
              <Link
                to="/services/ao-aao-bank-exam"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532d] hover:underline"
              >
                View AO / AAO Program Details
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Card>
          </div>

          {/* Prominent Green CTA Panel */}
          <div className="rounded-md bg-[#14532d] text-white p-7 sm:p-10 border-t-4 border-amber-500">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 mb-2">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  Start Preparing Early
                </p>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
                  START YOUR FREE PRACTICE TEST TODAY!
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-white/85 leading-relaxed">
                  Register for the AO / AAO Exam Preparation program to get started with practice
                  tests, exam-oriented mock assessments, and structured preparation guidance.
                </p>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-[#1b2e1f] font-bold h-13 px-8 rounded-md text-sm sm:text-base shadow-sm"
                >
                  <Link to="/register" search={{ service: "ao-aao-bank-exam" }}>
                    ATTEMPT FREE MOCK TEST
                    <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
                  </Link>
                </Button>
                <p className="text-[11px] text-white/75 max-w-xs lg:text-right">
                  Uses the existing AO / AAO Exam Prep registration flow to enable test &amp;
                  coaching access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: REGISTRATION CONVERSION SECTION */}
      <section
        id="register-section"
        aria-labelledby="register-section-title"
        className="scroll-mt-4 py-14 md:py-20 bg-[#f7faf7] border-b border-border"
      >
        <div className="container-px mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#edf5ee] border border-primary/20 text-xs font-bold uppercase tracking-wider text-primary mb-4">
            Take the Next Step
          </div>
          <h2
            id="register-section-title"
            className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-[#0f2e1c] tracking-tight"
          >
            Your Agriculture Officer Journey Starts Here.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Prepare with structured practice, evaluate your performance and work towards your AO
            &amp; AAO examination goals.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary/40 text-primary hover:bg-[#edf5ee] font-semibold h-12 px-6 rounded-md"
            >
              <Link to="/services/ao-aao-bank-exam">Explore Free Tests</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary/40 text-primary hover:bg-[#edf5ee] font-semibold h-12 px-6 rounded-md"
            >
              <Link to="/register" search={{ service: "ao-aao-bank-exam" }}>
                Explore Mock Tests
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-[#14532d] text-primary-foreground font-semibold h-12 px-7 rounded-md"
            >
              <Link to="/register" search={{ service: "ao-aao-bank-exam" }}>
                Register / Enquire
                <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Need help with exam guidance?{" "}
            <Link to="/contact" className="font-semibold text-primary hover:underline">
              Contact our advisors
            </Link>{" "}
            or reach us on WhatsApp using the button at the bottom-right.
          </p>
        </div>
      </section>

      {/* SECTION 8: PORTAL SUMMARY & MANDATORY DISCLAIMER BAND */}
      <section
        aria-label="AO and AAO 2027 portal disclaimer and quick links"
        className="bg-[#f4f7f4] border-t-2 border-[#14532d] -mb-20"
      >
        <div className="container-px mx-auto max-w-6xl py-10">
          <div className="grid md:grid-cols-12 gap-8 pb-8 border-b border-border">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 mb-3">
                <img src={logoImage} alt="Krishikuta Logo" className="h-10 w-auto object-contain" />
              </div>
              <p className="text-sm font-semibold text-[#0f2e1c]">
                AO &amp; AAO Examination Preparation
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                Structured coaching, examination information, and candidate guidance for Karnataka
                Agriculture Officer &amp; Assistant Agriculture Officer aspirants.
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#14532d] mb-3">
                  Exam Information
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <a href="#exam-schedule" className="hover:text-primary hover:underline">
                      Examination Schedule
                    </a>
                  </li>
                  <li>
                    <a href="#vacancy-details" className="hover:text-primary hover:underline">
                      Total Vacancy Details
                    </a>
                  </li>
                  <li>
                    <a href="#documents-required" className="hover:text-primary hover:underline">
                      Documents Required
                    </a>
                  </li>
                  <li>
                    <a href="#eligibility" className="hover:text-primary hover:underline">
                      Age Limit &amp; Eligibility
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#14532d] mb-3">
                  Preparation
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <Link
                      to="/services/ao-aao-bank-exam"
                      className="hover:text-primary hover:underline"
                    >
                      Practice Tests Info
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/services/ao-aao-bank-exam"
                      className="hover:text-primary hover:underline"
                    >
                      Mock Tests Info
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#14532d] mb-3">
                  Candidate Access
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <Link
                      to="/register"
                      search={{ service: "ao-aao-bank-exam" }}
                      className="hover:text-primary hover:underline"
                    >
                      Register for AO / AAO
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-primary hover:underline">
                      Contact Support
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <div className="rounded-md bg-white border border-border p-4 text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
              <strong className="text-[#0f2e1c] font-semibold">Disclaimer:</strong> This platform
              provides independent examination information and preparation resources. It is not
              affiliated with or operated by the Government of Karnataka. Candidates must verify
              examination dates, eligibility requirements and recruitment updates through the
              relevant official government notifications.
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
