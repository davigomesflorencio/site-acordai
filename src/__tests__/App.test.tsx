import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../App";
import { PLAY_STORE_URL } from "../data/content";

describe("Acordaí Landing Page", () => {
  beforeEach(() => {
    window.history.pushState({}, "", "/");
    window.localStorage.setItem("acordai-lang", "pt");
  });

  it("renders hero, Play Store CTA, 6 features, and 9 watch screenshots", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { level: 1, name: /acorde direto no pulso/i })
    ).toBeInTheDocument();

    const playLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href") === PLAY_STORE_URL);
    expect(playLinks.length).toBeGreaterThanOrEqual(3);

    expect(screen.getByText("Repetição por dia")).toBeInTheDocument();
    expect(screen.getByText("Toque à sua escolha")).toBeInTheDocument();
    expect(screen.getByText("Vibração configurável")).toBeInTheDocument();
    expect(screen.getByText("Soneca inteligente")).toBeInTheDocument();
    expect(screen.getByText("Feito para o pulso")).toBeInTheDocument();
    expect(screen.getByText("Sem coleta de dados")).toBeInTheDocument();

    const screenshotButtons = screen
      .getAllByRole("button")
      .filter((btn) => btn.querySelector('img[src^="/screenshots/"]'));
    expect(screenshotButtons).toHaveLength(9);
  });

  it("switches language between PT and EN and updates document lang", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.lang).toBe("pt-BR");

    await user.click(screen.getByRole("button", { name: "EN" }));

    expect(document.documentElement.lang).toBe("en");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /wake up from your wrist/i,
      })
    ).toBeInTheDocument();
    expect(window.localStorage.getItem("acordai-lang")).toBe("en");
  });

  it("opens the screenshot lightbox modal, navigates, and closes with Escape", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /alarme tocando/i }));

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText("1 / 9")).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", { name: /next screenshot/i })
    );
    expect(within(dialog).getByText("2 / 9")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("navigates to Privacy Policy and displays all sections", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole("link", { name: /ler política de privacidade/i })
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /política de privacidade — acordaí/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText("1. Introdução")).toBeInTheDocument();
    expect(screen.getByText("10. Contato")).toBeInTheDocument();
    expect(
      screen.getByText(/o acordaí não coleta dados pessoais/i)
    ).toBeInTheDocument();
  });

  it("redirects legacy /acordai/privacy-policy route to /privacy-policy", () => {
    window.history.pushState({}, "", "/acordai/privacy-policy");
    render(<App />);

    expect(window.location.pathname).toBe("/privacy-policy");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /política de privacidade — acordaí/i,
      })
    ).toBeInTheDocument();
  });
});
