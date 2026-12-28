"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import type {
  Education,
  IconName,
  NavItem,
  SkillGroup,
  SocialLink,
} from "@/types/portfolio";

export interface CommandPaletteProject {
  slug: string;
  title: string;
  category?: string;
  repo?: string;
}

export interface CommandPaletteProps {
  profile: {
    name: string;
    location: string;
    tagline: string;
    email: string;
    resumeUrl: string;
    socials: SocialLink[];
  };
  navigation: NavItem[];
  projects: CommandPaletteProject[];
  skills: SkillGroup[];
  education: Education[];
}

type PaletteMode = "commands" | "terminal";

interface PaletteAction {
  id: string;
  group: "Navigate" | "Projects" | "Actions";
  label: string;
  hint?: string;
  icon: IconName;
  keywords: string;
  run: () => void;
}

interface TerminalLine {
  id: number;
  command?: string;
  output: string[];
  tone?: "default" | "accent" | "success" | "danger";
}

const INITIAL_TERMINAL_LINES: TerminalLine[] = [
  {
    id: 0,
    output: [
      "Welcome to the portfolio shell. Type `help` for available commands.",
    ],
    tone: "accent",
  },
];

export function CommandPalette({
  profile,
  navigation,
  projects,
  skills,
  education,
}: CommandPaletteProps) {
  const router = useRouter();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const terminalInputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const lineIdRef = useRef(1);

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<PaletteMode>("commands");
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>(
    INITIAL_TERMINAL_LINES,
  );

  const shellPrompt = useMemo(() => {
    const user = (profile.name.split(/\s+/)[0] ?? "visitor")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    const host = (profile.location.split(",")[0] ?? "portfolio")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    return `${user || "visitor"}@${host || "portfolio"}:~$`;
  }, [profile.location, profile.name]);

  function openPalette(initialMode: PaletteMode = "commands") {
    setMode(initialMode);
    setQuery("");
    setSelectedIndex(0);
    setCopiedNotice(false);
    setOpen(true);
  }

  function closePalette() {
    setOpen(false);
    setCopiedNotice(false);
  }

  useEffect(() => {
    function handleGlobalKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => {
          const next = !current;
          if (next) {
            setMode("commands");
            setQuery("");
            setSelectedIndex(0);
            setCopiedNotice(false);
          }
          return next;
        });
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      if (mode === "commands") {
        searchInputRef.current?.focus();
      } else {
        terminalInputRef.current?.focus();
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [open, mode]);

  useEffect(() => {
    if (open && mode === "terminal") {
      terminalEndRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [open, mode, terminalLines]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  const actions = useMemo<PaletteAction[]>(() => {
    const navActions: PaletteAction[] = navigation.map((item) => ({
      id: `nav-${item.href}`,
      group: "Navigate",
      label: `Go to ${item.label}`,
      hint: item.href,
      icon: "arrow-right",
      keywords: `navigate section jump ${item.label} ${item.href}`,
      run: () => {
        closePalette();
        router.push(item.href);
      },
    }));

    const projectActions: PaletteAction[] = projects.map((project) => ({
      id: `proj-${project.slug}`,
      group: "Projects",
      label: project.title,
      hint: project.category ?? "Case Study",
      icon: "terminal",
      keywords: `project case study ${project.title} ${project.slug} ${project.category ?? ""}`,
      run: () => {
        closePalette();
        router.push(`/projects/${project.slug}`);
      },
    }));

    const quickActions: PaletteAction[] = [
      {
        id: "action-terminal",
        group: "Actions",
        label: "Open Interactive Terminal",
        hint: "whoami · ls · cat",
        icon: "terminal",
        keywords: "terminal shell bash linux cli whoami ls cat",
        run: () => {
          setMode("terminal");
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: copiedNotice ? "Email Copied!" : `Copy Email (${profile.email})`,
        hint: "Clipboard",
        icon: copiedNotice ? "check" : "copy",
        keywords: `copy email mail contact ${profile.email}`,
        run: () => {
          void copyEmail();
        },
      },
      {
        id: "action-resume",
        group: "Actions",
        label: "Download Resume (PDF)",
        hint: profile.resumeUrl,
        icon: "download",
        keywords: "download resume cv pdf",
        run: () => {
          const anchor = document.createElement("a");
          anchor.href = profile.resumeUrl;
          anchor.download = "";
          anchor.click();
          closePalette();
        },
      },
      ...profile.socials
        .filter((social) => social.href.startsWith("http"))
        .map<PaletteAction>((social) => ({
          id: `social-${social.label}`,
          group: "Actions",
          label: `Open ${social.label}`,
          hint: "External",
          icon: social.icon,
          keywords: `social link ${social.label} ${social.href}`,
          run: () => {
            window.open(social.href, "_blank", "noopener,noreferrer");
            closePalette();
          },
        })),
    ];

    return [...quickActions, ...projectActions, ...navActions];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copiedNotice, navigation, profile, projects, router]);

  const filteredActions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return actions;
    return actions.filter(
      (action) =>
        action.label.toLowerCase().includes(trimmed) ||
        action.keywords.toLowerCase().includes(trimmed),
    );
  }, [actions, query]);

  const clampedIndex = Math.min(
    selectedIndex,
    Math.max(0, filteredActions.length - 1),
  );

  function handleSearchKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filteredActions.length === 0 ? 0 : (prev + 1) % filteredActions.length,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filteredActions.length === 0
          ? 0
          : (prev - 1 + filteredActions.length) % filteredActions.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filteredActions[clampedIndex];
      target?.run();
    }
  }

  function pushTerminalOutput(
    command: string,
    output: string[],
    tone: TerminalLine["tone"] = "default",
  ) {
    const id = lineIdRef.current++;
    setTerminalLines((prev) => [...prev, { id, command, output, tone }]);
  }

  function handleTerminalSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = terminalInput.trim();
    if (!raw) return;
    setTerminalInput("");

    const normalized = raw.toLowerCase();

    if (normalized === "clear") {
      setTerminalLines(INITIAL_TERMINAL_LINES);
      return;
    }

    if (normalized === "help") {
      pushTerminalOutput(raw, [
        "Available commands:",
        "  whoami             Display profile overview",
        "  ls                 List files and directories",
        "  ls projects        List project case studies",
        "  open <slug>        Open a project case study",
        "  cat skills.txt     Print skills and technologies",
        "  cat education.txt  Print education history",
        "  cat contact.txt    Print email and social links",
        "  copy email         Copy email address to clipboard",
        "  clear              Clear terminal output",
      ]);
      return;
    }

    if (normalized === "whoami") {
      pushTerminalOutput(raw, [
        `${profile.name} — ${profile.location}`,
        profile.tagline,
      ]);
      return;
    }

    if (normalized === "ls") {
      pushTerminalOutput(raw, [
        "projects/   skills.txt   education.txt   contact.txt   resume.pdf",
      ]);
      return;
    }

    if (normalized === "ls projects" || normalized === "ls projects/") {
      pushTerminalOutput(
        raw,
        projects.map(
          (project) =>
            `${project.slug.padEnd(14)} ${project.title}${project.repo ? "  [github]" : ""}`,
        ),
      );
      return;
    }

    if (normalized.startsWith("open ")) {
      const slug = normalized.slice(5).trim();
      const match = projects.find((project) => project.slug === slug);
      if (!match) {
        pushTerminalOutput(
          raw,
          [
            `open: project '${slug}' not found. Try: ${projects.map((p) => p.slug).join(", ")}`,
          ],
          "danger",
        );
        return;
      }
      pushTerminalOutput(
        raw,
        [`Opening /projects/${match.slug}…`],
        "success",
      );
      closePalette();
      router.push(`/projects/${match.slug}`);
      return;
    }

    if (normalized === "cat skills.txt") {
      pushTerminalOutput(
        raw,
        skills.map((group) => `${group.category}: ${group.skills.join(", ")}`),
      );
      return;
    }

    if (normalized === "cat education.txt") {
      pushTerminalOutput(
        raw,
        education.map(
          (entry) =>
            `${entry.institution} — ${entry.degree}${entry.field ? ` (${entry.field})` : ""} [${entry.start}–${entry.end}]`,
        ),
      );
      return;
    }

    if (normalized === "cat contact.txt") {
      pushTerminalOutput(raw, [
        `Email: ${profile.email}`,
        ...profile.socials
          .filter((social) => social.href.startsWith("http"))
          .map((social) => `${social.label}: ${social.href}`),
      ]);
      return;
    }

    if (normalized === "copy email") {
      void copyEmail();
      pushTerminalOutput(
        raw,
        [`Copied ${profile.email} to clipboard.`],
        "success",
      );
      return;
    }

    pushTerminalOutput(
      raw,
      [`command not found: ${raw}. Type 'help' to see available commands.`],
      "danger",
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => openPalette("commands")}
        aria-label="Open command palette or terminal (Ctrl+K)"
        className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-surface px-2.5 font-mono text-xs text-secondary transition-colors duration-150 hover:border-border-strong hover:bg-elevated hover:text-primary"
      >
        <Icon name="terminal" className="size-3.5 text-accent" />
        <span className="hidden sm:inline">⌘K</span>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette and interactive terminal"
          onClick={closePalette}
          className="fixed inset-0 z-60 flex items-start justify-center bg-canvas/80 px-4 pt-20 backdrop-blur-sm sm:pt-28"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-lg border border-border-strong bg-surface shadow-glow"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <div className="flex items-center gap-1" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "commands"}
                  onClick={() => setMode("commands")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-mono text-xs transition-colors duration-150",
                    mode === "commands"
                      ? "bg-elevated text-primary"
                      : "text-muted hover:text-secondary",
                  )}
                >
                  <Icon name="command" className="size-3.5" />
                  Commands
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "terminal"}
                  onClick={() => setMode("terminal")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-mono text-xs transition-colors duration-150",
                    mode === "terminal"
                      ? "bg-elevated text-accent"
                      : "text-muted hover:text-secondary",
                  )}
                >
                  <Icon name="terminal" className="size-3.5" />
                  Terminal
                </button>
              </div>

              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="inline-flex size-8 items-center justify-center rounded-sm text-muted transition-colors duration-150 hover:bg-elevated hover:text-primary"
              >
                <Icon name="close" className="size-4" />
              </button>
            </div>

            {mode === "commands" ? (
              <div>
                <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                  <Icon name="search" className="size-4 shrink-0 text-muted" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setSelectedIndex(0);
                    }}
                    onKeyDown={handleSearchKeyDown}
                    placeholder="Jump to a section, open a project, or run a command…"
                    className="w-full bg-transparent text-sm text-primary placeholder:text-muted focus:outline-none"
                  />
                </div>

                <ul
                  role="listbox"
                  className="max-h-80 overflow-y-auto p-2"
                >
                  {filteredActions.length === 0 ? (
                    <li className="px-3 py-6 text-center text-sm text-muted">
                      No matching commands. Switch to Terminal to run shell
                      commands.
                    </li>
                  ) : (
                    filteredActions.map((action, index) => {
                      const active = index === clampedIndex;
                      return (
                        <li key={action.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setSelectedIndex(index)}
                            onClick={action.run}
                            className={cn(
                              "flex w-full items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors duration-150",
                              active
                                ? "bg-elevated text-primary"
                                : "text-secondary hover:bg-elevated hover:text-primary",
                            )}
                          >
                            <span className="flex items-center gap-3">
                              <Icon
                                name={action.icon}
                                className={cn(
                                  "size-4 shrink-0",
                                  active ? "text-accent" : "text-muted",
                                )}
                              />
                              <span>{action.label}</span>
                            </span>
                            {action.hint ? (
                              <span className="font-mono text-xs text-muted">
                                {action.hint}
                              </span>
                            ) : null}
                          </button>
                        </li>
                      );
                    })
                  )}
                </ul>

                <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-xs text-muted">
                  <span>↑↓ navigate · ↵ select</span>
                  <span>ESC close</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col bg-canvas font-mono text-xs">
                <div className="max-h-80 space-y-3 overflow-y-auto p-4">
                  {terminalLines.map((line) => (
                    <div key={line.id} className="space-y-1">
                      {line.command ? (
                        <div className="flex items-center gap-2">
                          <span className="text-accent">{shellPrompt}</span>
                          <span className="text-primary">{line.command}</span>
                        </div>
                      ) : null}
                      {line.output.map((text, idx) => (
                        <p
                          key={idx}
                          className={cn(
                            "whitespace-pre-wrap leading-relaxed",
                            line.tone === "accent" && "text-accent",
                            line.tone === "success" && "text-success",
                            line.tone === "danger" && "text-danger",
                            (!line.tone || line.tone === "default") &&
                              "text-secondary",
                          )}
                        >
                          {text}
                        </p>
                      ))}
                    </div>
                  ))}
                  <div ref={terminalEndRef} />
                </div>

                <form
                  onSubmit={handleTerminalSubmit}
                  className="flex items-center gap-2 border-t border-border bg-surface px-4 py-3"
                >
                  <span className="shrink-0 text-accent">{shellPrompt}</span>
                  <input
                    ref={terminalInputRef}
                    type="text"
                    value={terminalInput}
                    onChange={(event) => setTerminalInput(event.target.value)}
                    placeholder="whoami | ls projects | cat skills.txt | help"
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full bg-transparent text-xs text-primary placeholder:text-muted focus:outline-none"
                  />
                </form>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
