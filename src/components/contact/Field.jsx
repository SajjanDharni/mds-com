import * as Label from '@radix-ui/react-label'

export default function Field({ id, label, required, children }) {
  return (
    <div>
      <Label.Root htmlFor={id} className="text-heading text-sm font-medium">
        {label}
        {required && <span aria-hidden="true" className="text-red-700 dark:text-red-400"> *</span>}
      </Label.Root>
      {children}
    </div>
  )
}
