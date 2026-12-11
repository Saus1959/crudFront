import {
  forwardRef,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

const cx = (...classes: Array<string | false | undefined>) =>
  classes.filter(Boolean).join(" ");

const control =
  "block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 " +
  "placeholder:text-slate-400 transition-colors duration-200 hover:border-slate-400 " +
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-blue-700 " +
  "disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 " +
  "dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 " +
  "dark:hover:border-slate-600 dark:focus-visible:outline-blue-500 dark:disabled:bg-slate-800 dark:disabled:text-slate-500 " +
  "aria-[invalid=true]:border-red-600 dark:aria-[invalid=true]:border-red-500";

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input ref={ref} className={cx(control, className)} {...props} />
));
Input.displayName = "Input";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cx(control, "resize-y", className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select ref={ref} className={cx(control, "pr-9", className)} {...props}>
    {children}
  </select>
));
Select.displayName = "Select";

export const FileInput = forwardRef<
  HTMLInputElement,
  Omit<InputHTMLAttributes<HTMLInputElement>, "type">
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    type="file"
    className={cx(
      control,
      "cursor-pointer p-2 text-sm text-slate-600 dark:text-slate-300",
      "file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-slate-900 file:px-3 file:py-1.5 " +
        "file:text-sm file:font-semibold file:text-white file:transition-colors hover:file:bg-slate-700 " +
        "dark:file:bg-blue-600 dark:hover:file:bg-blue-500",
      className,
    )}
    {...props}
  />
));
FileInput.displayName = "FileInput";

export const Checkbox = forwardRef<
  HTMLInputElement,
  Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { label: string }
>(({ className, label, id, ...props }, ref) => (
  <label
    htmlFor={id}
    className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-900 dark:text-slate-100"
  >
    <input
      ref={ref}
      id={id}
      type="checkbox"
      className={cx(
        "size-5 cursor-pointer rounded border-slate-300 accent-slate-900 dark:border-slate-700 dark:accent-blue-500",
        "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:focus-visible:outline-blue-500",
        className,
      )}
      {...props}
    />
    {label}
  </label>
));
Checkbox.displayName = "Checkbox";
