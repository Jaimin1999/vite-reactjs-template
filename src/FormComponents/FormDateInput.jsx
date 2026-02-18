import { useFormContext } from "react-hook-form";
import { Label, Input } from "@/components";
import { cn } from "@/lib/utils";

export default function FormDateInput({
    name,
    label,
    placeholder,
    className,
    labelClassName,
    inputClassName,
    min,
    max,
    ...rest
}) {
    const formContext = useFormContext();

    if (!formContext) {
        throw new Error(
            "FormDateInput must be used inside a FormProvider from react-hook-form. " +
            "Please wrap your form with <FormProvider> component."
        );
    }

    const {
        register,
        formState: { errors },
    } = formContext;

    const error = errors[name];

    return (
        <div className={cn("space-y-2", className)}>
            <Label
                htmlFor={name}
                className={cn("text-sm font-medium text-foreground", labelClassName)}
            >
                {label}
            </Label>
            <Input
                id={name}
                type="date"
                placeholder={placeholder}
                {...register(name)}
                className={inputClassName}
                min={min}
                max={max}
                {...rest}
            />
            {error && (
                <p className="mt-1 text-sm text-destructive">
                    {error.message}
                </p>
            )}
        </div>
    );
}