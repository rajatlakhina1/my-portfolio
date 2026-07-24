import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import CinematicGate from "@/components/story/CinematicGate";
import HeroSection from "@/components/sections/HeroSection";

vi.mock("framer-motion", async () => {
  const React = await vi.importActual<typeof import("react")>("react");
  const motion = new Proxy(
    {},
    {
      get: (_target, tag: string) => {
        const MotionMock = React.forwardRef<
          HTMLElement,
          Record<string, unknown> & { children?: React.ReactNode }
        >((rawProps, ref) => {
          const props = { ...rawProps };
          delete props.initial;
          delete props.animate;
          delete props.exit;
          delete props.transition;
          const { children, ...elementProps } = props;

          return React.createElement(
            tag,
            { ...elementProps, ref } as React.Attributes,
            children as React.ReactNode,
          );
        });
        MotionMock.displayName = `MotionMock(${tag})`;
        return MotionMock;
      },
    },
  );

  return {
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    motion,
    useReducedMotion: () => true,
  };
});

describe("CinematicGate", () => {
  beforeEach(() => window.sessionStorage.clear());

  it("lets the visitor enter and remembers the choice for the session", async () => {
    render(<CinematicGate />);
    const button = await screen.findByRole("button", {
      name: /enter command studio/i,
    });

    fireEvent.click(button);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(window.sessionStorage.getItem("rajat-story-entered")).toBe("true");
  });

  it("does not interrupt returning visitors", () => {
    window.sessionStorage.setItem("rajat-story-entered", "true");
    render(<CinematicGate />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("HeroSection", () => {
  it("changes the active portal from the studio controls", () => {
    render(<HeroSection />);

    fireEvent.click(screen.getByRole("button", { name: /articles/i }));

    for (const link of screen.getAllByRole("link", {
      name: /read articles/i,
    })) {
      expect(link).toHaveAttribute("href", "#writing");
    }
  });
});
