"use client";

import { cn } from "cn";
import { useId, useRef } from "react";
import { Label } from "../label/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select/select";
import type { SelectFieldProps } from "./select-field.props";

export function SelectField({
  label, items, name, controlId, triggerClassName, placeholder, required,
  value, defaultValue, onValueChange, className, ...props
}: SelectFieldProps) {
  const generatedId = useId();
  const id = controlId ?? generatedId;
  const input = useRef<HTMLInputElement>(null);

  return (
    <div {...props} className={cn("grid min-w-0 gap-2", className)}>
      <Label id={id + "-label"} htmlFor={id}>{label}</Label>
      <Select<string>
        name={name}
        items={items}
        inputRef={input}
        value={value}
        defaultValue={defaultValue}
        required={required}
        onValueChange={(next) => {
          input.current?.setCustomValidity("");
          if (next !== null) onValueChange?.(next);
        }}
      >
        <SelectTrigger id={id} aria-labelledby={id + "-label"} className={cn("w-full min-w-0", triggerClassName)}>
          <SelectValue placeholder={placeholder}>
            {(selected) => {
              const item = items.find((option) => option.value === selected);
              return <bdi className="truncate" lang={item?.lang}>{item?.label ?? placeholder}</bdi>;
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent align="start" alignItemWithTrigger={false} className="max-h-[min(20rem,var(--available-height))]">
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              <bdi lang={item.lang} className="min-w-0 break-words whitespace-normal">{item.label}</bdi>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
