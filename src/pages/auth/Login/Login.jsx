import { FormProvider } from 'react-hook-form';
import { FormInput } from '@/FormComponents/FormInput';
import { Button } from '@/components';
import { cn } from '@/lib/utils';
import { useLogin } from './useLogin';

export const Login = () => {
  const { methods, onSubmit, fillForm, isPending } = useLogin();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6 rounded-lg border border-border bg-card p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-foreground">Login</h1>
        <Button onClick={fillForm}>Fill the Form</Button>
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">
            <FormInput name="email" label="Email" type="email" placeholder="Enter your email" />
            <FormInput name="password" label="Password" type="password" placeholder="Enter your password" />
            {methods.formState.errors.root && (
              <div className="text-sm text-destructive">
                {methods.formState.errors.root.message}
              </div>
            )}
            <Button type="submit" disabled={isPending} className={cn('w-full')}>
              {isPending ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};
