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
          className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D172A]"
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
        className={`flex w-full items-center justify-between gap-2.5 rounded-md border bg-white text-left font-medium transition-colors duration-150 focus:outline-none ${triggerPadding} ${
          error
            ? "border-red-600 ring-2 ring-red-600/15"
            : isOpen
              ? "border-[#0F2040] ring-2 ring-[#B88928]/25"
              : "border-[#DDDAD2] hover:border-[#B88928]"
        } ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {leadingIcon && (
            <span className="shrink-0 text-[#B88928]">{leadingIcon}</span>
          )}
          <span
            className={`truncate ${
              selectedOption ? "text-[#0D172A]" : "text-[#64748B]"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>

        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#0F2040] transition-transform duration-150 ${
            isOpen ? "rotate-180 text-[#B88928]" : ""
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
            initial={{ opacity: 0, y: openUpward ? 4 : -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: openUpward ? 4 : -4 }}
            transition={{ duration: 0.15, ease: LUXURY_EASE }}
            className={`absolute left-0 right-0 z-50 overflow-hidden rounded-md border border-[#DDDAD2] border-t-2 border-t-[#B88928] bg-white shadow-[0_12px_28px_-6px_rgba(10,22,40,0.16)] ${
              openUpward ? "bottom-full mb-1.5" : "top-full mt-1.5"
            }`}
          >
            <div className="custom-select-scroll max-h-60 overflow-y-auto p-1">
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
                    className={`flex w-full items-center justify-between gap-3 rounded px-3 py-2.5 text-left transition-colors duration-150 ${
                      isSelected
                        ? "bg-[#0F2040] text-white"
                        : isHighlighted
                          ? "bg-[#F1EFEA] text-[#0D172A]"
                          : "text-[#0D172A] hover:bg-[#F1EFEA]"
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
                            isSelected ? "text-[#E5C36E]" : "text-[#64748B]"
                          }`}
                        >
                          {option.sublabel}
                        </p>
                      )}
                    </div>

                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-[#E5C36E]" />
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
