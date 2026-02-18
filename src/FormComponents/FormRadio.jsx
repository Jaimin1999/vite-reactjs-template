import {
    useFormContext,
    Controller,
} from "react-hook-form";
import { Label, RadioGroup, RadioGroupItem } from "@/components";
import { cn } from "@/lib/utils";

export default function FormRadio({
    name,
    label,
    options,
    className,
    labelClassName,
    radioGroupClassName,
    orientation = "vertical",
}) {
    const formContext = useFormContext();

    if (!formContext) {
        throw new Error(
            "FormRadio must be used inside a FormProvider from react-hook-form. " +
            "Please wrap your form with <FormProvider> component."
        );
    }

    const {
        control,
        formState: { errors },
    } = formContext;

    const error = errors[name];

    return (
        <div className={cn("space-y-3", className)}>
            <Label className={cn("text-sm font-medium", labelClassName)}>
                {label}
            </Label>

            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        className={cn(
                            orientation === "horizontal" && "flex flex-row gap-4",
                            radioGroupClassName
                        )}
                    >
                        {options.map((option) => (
                            <div key={option.value} className="flex items-center space-x-2">
                                <RadioGroupItem
                                    value={option.value}
                                    id={`${name}-${option.value}`}
                                    disabled={option.disabled}
                                />
                                <Label
                                    htmlFor={`${name}-${option.value}`}
                                    className={cn(
                                        "font-normal cursor-pointer",
                                        option.disabled && "opacity-50 cursor-not-allowed"
                                    )}
                                >
                                    {option.label}
                                </Label>
                            </div>
                        ))}
                    </RadioGroup>
                )}
            />

            {error && (
                <p className="text-sm text-red-500">
                    {error.message}
                </p>
            )}
        </div>
    );
}