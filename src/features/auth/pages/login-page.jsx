import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "@/features/auth/hooks/use-login";
import { loginSchema } from "@/features/auth/schemas/login-schema";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const adminAccessRequired = location.state?.reason === "admin-access-required";
  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values) => {
    try {
      await loginMutation.mutateAsync(values);

      const destination = location.state?.from?.pathname ?? "/";

      navigate(destination, { replace: true });
    } catch {
      toast.error("Unable to sign in. Check your credentials and try again.");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5 py-12 text-foreground">
      <section className="w-full max-w-md rounded-lg border bg-card p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-foreground">
          VOQYRA Admin
        </p>

        <h1 className="mt-3 font-heading text-4xl">Welcome back.</h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Sign in to manage commerce operations.
        </p>

        {adminAccessRequired && (
          <div
            role="alert"
            className="mt-6 rounded-md border border-danger/20 bg-danger/5 px-4 py-3 text-sm leading-6 text-danger"
          >
            This workspace is available only to administrator accounts.
          </div>
        )}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>

            <Input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />

            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>

            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              aria-invalid={Boolean(errors.password)}
              {...register("password")}
            />

            {errors.password && (
              <p className="text-sm text-destructive">{errors.password.message}</p>
            )}
          </div>

          <Button className="w-full" type="submit" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </section>
    </main>
  );
}

export { LoginPage };
