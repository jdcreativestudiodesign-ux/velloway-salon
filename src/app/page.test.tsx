import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LOGOS } from "@/lib/logos";
import { PHOTOS } from "@/lib/photos";
import { BOOKING_STEPS, HOURS, OPENING_HOURS, RESULTS, SALON, SERVICES, STYLISTS } from "@/lib/salon";
import Home from "./page";

describe("Home page", () => {
  it("says clearly that this is a demo for an invented business", () => {
    render(<Home />);
    expect(screen.getByText(/Portfolio sample: an invented business/)).toBeInTheDocument();
  });

  it("has one main heading and a heading for each section", () => {
    render(<Home />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const name of [
      "The menu",
      "No rush, start to finish",
      "Meet the team",
      "Colour, cut and finish",
      "Booking takes a minute",
      "Book a visit",
    ]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
  });

  it("lists every service with its price", () => {
    render(<Home />);
    const list = screen.getByRole("list", { name: "Services and prices" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(SERVICES.length);
    for (const service of SERVICES) {
      const item = within(list).getByRole("heading", { name: service.name }).closest("li") as HTMLElement;
      expect(within(item).getByText(service.price)).toBeInTheDocument();
      expect(within(item).getByText(service.description)).toBeInTheDocument();
    }
  });

  it("shows the first service and its real price on the hero photo", () => {
    render(<Home />);
    const tag = document.querySelector(".hero-tag") as HTMLElement;
    expect(tag).toHaveTextContent(SERVICES[0].name);
    expect(tag).toHaveTextContent(SERVICES[0].price);
  });

  it("introduces each stylist with their role and photo", () => {
    render(<Home />);
    const list = screen.getByRole("list", { name: "The stylists" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(STYLISTS.length);
    for (const stylist of STYLISTS) {
      const item = within(list).getByRole("heading", { name: stylist.name }).closest("li") as HTMLElement;
      expect(within(item).getByText(stylist.role)).toBeInTheDocument();
      expect(within(item).getByRole("img", { name: PHOTOS[stylist.photo].alt })).toBeInTheDocument();
    }
  });

  it("shows each result with its label and photo", () => {
    render(<Home />);
    const list = screen.getByRole("list", { name: "Results" });
    for (const result of RESULTS) {
      expect(within(list).getByText(result.label)).toBeInTheDocument();
      expect(within(list).getByRole("img", { name: PHOTOS[result.photo].alt })).toBeInTheDocument();
    }
  });

  it("shows the three booking steps in order, with the real booking window", () => {
    render(<Home />);
    const section = screen.getByRole("region", { name: "Booking takes a minute" });
    const steps = within(section).getAllByRole("listitem");
    expect(steps.map((step) => within(step).getByRole("heading").textContent)).toEqual(
      BOOKING_STEPS.map((step) => step.title),
    );
    expect(within(section).getByText(new RegExp(`up to ${SALON.bookingWindowDays} days ahead`))).toBeInTheDocument();
  });

  it("points every booking button at the booking form", () => {
    render(<Home />);
    const links = [
      ...screen.getAllByRole("link", { name: "Book a visit" }),
      ...screen.getAllByRole("link", { name: "Book now" }),
    ];
    expect(links.length).toBeGreaterThanOrEqual(5);
    for (const link of links) expect(link).toHaveAttribute("href", "#book");
    expect(screen.getByRole("link", { name: "See prices" })).toHaveAttribute("href", "#services");
  });

  it("only links to sections that exist on the page", () => {
    const { container } = render(<Home />);
    const targets = [...container.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")!.slice(1));
    expect(targets.length).toBeGreaterThan(0);
    for (const id of targets) expect(document.getElementById(id), `#${id}`).not.toBeNull();
  });

  it("has a menu link to each main section", () => {
    render(<Home />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    for (const [name, href] of [
      ["Services", "#services"],
      ["Stylists", "#stylists"],
      ["Results", "#results"],
      ["Visit", "#visit"],
    ]) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("shows the hero, studio and booking photos with real descriptions", () => {
    render(<Home />);
    for (const key of ["salon-hero", "salon-studio", "booking-cut"] as const) {
      expect(screen.getByRole("img", { name: PHOTOS[key].alt })).toBeInTheDocument();
    }
  });

  it("puts the booking form and opening hours in the booking section", () => {
    render(<Home />);
    const section = screen.getByRole("region", { name: "Book a visit" });
    expect(within(section).getByRole("form")).toBeInTheDocument();
    for (const row of OPENING_HOURS) {
      expect(within(section).getByText(row.days)).toBeInTheDocument();
      expect(within(section).getByText(row.time)).toBeInTheDocument();
    }
  });

  it("shows the address, hours and named logo in the footer", () => {
    render(<Home />);
    const footer = screen.getByRole("contentinfo");
    for (const line of [...SALON.address, ...HOURS]) expect(within(footer).getByText(line)).toBeInTheDocument();
    expect(within(footer).getByRole("img", { name: LOGOS.logoReversed.alt })).toBeInTheDocument();
  });

  it("shows Instagram and Facebook links in the footer, marked as demo links", () => {
    render(<Home />);
    const social = screen.getByRole("list", { name: "Social media (demo links)" });
    for (const name of ["Instagram", "Facebook"]) {
      expect(within(social).getByRole("link", { name })).toBeInTheDocument();
    }
  });

  it("names the brand in the header logo", () => {
    const { container } = render(<Home />);
    const header = container.querySelector("header") as HTMLElement;
    expect(within(header).getByRole("link", { name: /Velloway Hair Studio/ })).toBeInTheDocument();
    expect(within(header).getByRole("img", { name: LOGOS.wordmark.alt })).toBeInTheDocument();
  });

  it("offers a skip link to the main content", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main");
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
  });
});
