"use client";

import {
  KeyboardEvent,
  ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";

export interface CustomSelectOption {
  value: string;
  label: string;
  sublabel?: string;
}

interface CustomSelectProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: CustomSelectOption[];
  placeholder?: string;
  leadingIcon?: ReactNode;
  error?: boolean;
  disabled?: boolean;
  className?: string;
  size?: "sm" | "md";
}

export function CustomSelect({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  leadingIcon,
  error = false,
  disabled = false,
  className = "",
  size = "md",
}: CustomSelectProps) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const listboxId = `${triggerId}-listbox`;

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [isOpen, setIsOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  );

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const idx = options.findIndex((o) => o.value === value);
    if (idx >= 0) setHighlightedIndex(idx);
  }, [value, options]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, {
      passive: true,
    });
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && optionRefs.current[highlightedIndex]) {
      optionRefs.current[highlightedIndex]?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [isOpen, highlightedIndex]);

  const toggleOpen = () => {
    if (disabled) return;
    if (!isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      setOpenUpward(spaceBelow < 240 && spaceAbove > spaceBelow);
    }
    setIsOpen((prev) => !prev);
  };

  const selectOption = (optValue: string) => {
    onChange(optValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement | HTMLDivElement>) => {
    if (disabled || options.length === 0) return;

    switch (e.key) {
      case "Enter":
      case " ": {
        e.preventDefault();
        if (!isOpen) {
          toggleOpen();
        } else {
          const opt = options[highlightedIndex];
          if (opt) selectOption(opt.value);
        }
        break;
      }
      case "ArrowDown": {
        e.preventDefault();
        if (!isOpen) {
          toggleOpen();
        } else {
          setHighlightedIndex((prev) => (prev + 1) % options.length);
        }
        break;
      }
      case "ArrowUp": {
        e.preventDefault();
        if (!isOpen) {
          toggleOpen();
        } else {
          setHighlightedIndex(
            (prev) => (prev - 1 + options.length) % options.length
          );
        }
        break;
      }
      case "Escape": {
        if (isOpen) {
          e.preventDefault();
          e.stopPropagation();
          setIsOpen(false);
          triggerRef.current?.focus();
        }
        break;
      }
      case "Tab": {
        setIsOpen(false);
        break;
      }
      default:
        break;
    }
  };

  const triggerPadding =
    size === "sm" ? "px-3 py-2 text-xs" : "px-4 py-3 text-sm";

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {label && (
        <label
          htmlFor={triggerId}
          className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A162E]"
        >
          {label}
        </label>
      )}

      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={toggleOpen}
        onKeyDown={handleKeyDown}
        className={`flex w-full items-center justify-between gap-2.5 rounded-xl border bg-white text-left font-medium transition-all duration-200 focus:outline-none ${triggerPadding} ${
          error
            ? "border-red-500 ring-4 ring-red-500/10"
            : isOpen
              ? "border-[#0C1B3A] ring-4 ring-[#C89B3C]/15"
              : "border-[#E3E0D8] hover:border-[#C89B3C]"
        } ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {leadingIcon && (
            <span className="shrink-0 text-[#C89B3C]">{leadingIcon}</span>
          )}
          <span
            className={`truncate ${
              selectedOption ? "text-[#0A162E]" : "text-[#64748B]"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>

        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#0C1B3A] transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#C89B3C]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={listboxId}
            role="listbox"
            aria-labelledby={triggerId}
            tabIndex={-1}
            onKeyDown={handleKeyDown}
            initial={{ opacity: 0, y: openUpward ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: openUpward ? 6 : -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: LUXURY_EASE }}
            className={`absolute left-0 right-0 z-50 overflow-hidden rounded-xl border border-[#E3E0D8] bg-white shadow-[0_18px_38px_-10px_rgba(6,14,31,0.18)] ${
              openUpward ? "bottom-full mb-1.5" : "top-full mt-1.5"
            }`}
          >
            {/* 2px Burnished Gold top accent bar */}
            <div
              className="h-[2px] w-full bg-gradient-to-r from-[#DFB85C] via-[#C89B3C] to-[#A67B22]"
              aria-hidden="true"
            />

            <div className="custom-select-scroll max-h-60 overflow-y-auto p-1.5">
              {options.map((option, idx) => {
                const isSelected = option.value === value;
                const isHighlighted = idx === highlightedIndex;

                return (
                  <button
                    key={option.value}
                    ref={(el) => {
                      optionRefs.current[idx] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    onClick={() => selectOption(option.value)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? "bg-[#0C1B3A] text-white"
                        : isHighlighted
                          ? "bg-[#FBF6E9] text-[#0A162E]"
                          : "text-[#0A162E] hover:bg-[#FBF6E9]"
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`truncate text-sm ${
                          isSelected ? "font-semibold" : "font-medium"
                        }`}
                      >
                        {option.label}
                      </p>
                      {option.sublabel && (
                        <p
                          className={`mt-0.5 truncate font-mono text-[11px] ${
                            isSelected ? "text-[#E8C872]" : "text-[#64748B]"
                          }`}
                        >
                          {option.sublabel}
                        </p>
                      )}
                    </div>

                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-[#E8C872]" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
