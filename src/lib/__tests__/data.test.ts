import { describe, it, expect } from "vitest";
import { services, galleryItems, brands, heroSlides } from "@/lib/data";
import { SHOP_CATEGORIES } from "@/lib/shop-catalog";
import { siteConfig } from "@/lib/config";

/**
 * Data integrity tests.
 *
 * Verify that the static data files are well-formed and consistent.
 * These tests catch common content-entry mistakes before deployment.
 */

describe("services", () => {
  it("has at least one service", () => {
    expect(services.length).toBeGreaterThan(0);
  });

  it("each service has required fields", () => {
    for (const s of services) {
      expect(s.id).toBeTruthy();
      expect(s.name).toBeTruthy();
    }
  });
});

describe("gallery", () => {
  it("has at least one item", () => {
    expect(galleryItems.length).toBeGreaterThan(0);
  });

  it("each gallery item references a webp image", () => {
    for (const g of galleryItems) {
      expect(g.image).toMatch(/^\/images\//);
      expect(g.image).toMatch(/\.webp$/);
    }
  });

  it("gallery ids are unique", () => {
    const ids = galleryItems.map((g) => g.id);
    const unique = new Set(ids);
    expect(unique.size).toBe(ids.length);
  });
});

describe("brands", () => {
  it("has at least one brand", () => {
    expect(brands.length).toBeGreaterThan(0);
  });

  it("each brand has a name, logo, and description", () => {
    for (const b of brands) {
      expect(b.name).toBeTruthy();
      expect(b.logo).toBeTruthy();
      expect(b.description).toBeTruthy();
    }
  });
});

describe("heroSlides", () => {
  it("has at least one slide", () => {
    expect(heroSlides.length).toBeGreaterThan(0);
  });

  it("each slide references a webp image via src", () => {
    for (const s of heroSlides) {
      expect(s.src).toMatch(/^\/images\//);
      expect(s.src).toMatch(/\.webp$/);
      expect(s.alt).toBeTruthy();
    }
  });
});

describe("categories", () => {
  it("SHOP_CATEGORIES has 'all' and flagship categories", () => {
    expect(SHOP_CATEGORIES.length).toBeGreaterThan(1);
    expect(SHOP_CATEGORIES[0]?.id).toBe("all");
  });
});

describe("siteConfig", () => {
  it("has a name", () => {
    expect(siteConfig.name).toBeTruthy();
  });

  it("has a domain", () => {
    expect(siteConfig.domain).toMatch(/^https:\/\//);
  });

  it("has contact information", () => {
    expect(siteConfig.contact.email).toMatch(/@/);
    expect(siteConfig.contact.phone.length).toBeGreaterThan(0);
    expect(siteConfig.contact.whatsapp).toBeTruthy();
  });

  it("has business hours", () => {
    expect(siteConfig.hours.weekdays).toBeTruthy();
    expect(siteConfig.hours.saturday).toBeTruthy();
  });

  it("has at least one social link", () => {
    expect(siteConfig.social.facebook || siteConfig.social.instagram || siteConfig.social.tiktok).toBeTruthy();
  });
});
