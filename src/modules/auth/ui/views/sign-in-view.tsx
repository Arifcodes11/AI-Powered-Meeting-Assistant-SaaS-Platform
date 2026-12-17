"use client";

import { z } from "zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { ArrowRightIcon, OctagonAlertIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertTitle } from "@/components/ui/alert";
import {
  AuthBranding,
  AuthMobileHeader,
} from "@/modules/auth/ui/components/auth-branding";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, { message: "Password is required" }),
});
export const SignInView = () => {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setError(null);
    setPending(true);

    authClient.signIn.email(
      {
        email: data.email,
        password: data.password,
        callbackURL: "/meetings",
      },
      {
        onSuccess: () => {
          setPending(false);
        },
        onError: ({ error }) => {
          setError(error.message);
          setPending(false);
        },
      }
    );
  };
  const onSocial = async (provider: "github" | "google") => {
    setError(null);
    setPending(true);

    authClient.signIn.social(
      {
        provider: provider,
        callbackURL: "/meetings",
      },
      {
        onSuccess: () => {
          setPending(false);
        },
        onError: ({ error }) => {
          setError(error.message);
          setPending(false);
        },
      }
    );
  };
  return (
    <div className="flex flex-col gap-6">
      <Card className="overflow-hidden rounded-3xl border-green-100 bg-white p-0 shadow-2xl shadow-green-900/10">
        <CardContent className="grid p-0 lg:grid-cols-2">
          <AuthBranding
            headline="Welcome back to meetings that remember everything."
            subcopy="Sign in to your agents, transcripts, recordings and AI summaries — all in one green workspace."
          />
          <div className="flex items-center bg-white p-6 sm:p-10">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="mx-auto w-full max-w-sm"
              >
                <div className="flex flex-col gap-6">
                  <AuthMobileHeader />
                  <div className="flex flex-col gap-1.5 text-center lg:text-left">
                    <h1 className="text-3xl font-bold tracking-tight text-green-950">
                      Welcome back
                    </h1>
                    <p className="text-sm text-muted-foreground">
                      Sign in to your Meetzo account to continue.
                    </p>
                  </div>
                  <div className="grid gap-2">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium text-green-950">
                            Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              autoComplete="email"
                              placeholder="you@example.com"
                              className="h-11 rounded-xl border-green-200 bg-white px-3.5 focus-visible:border-green-500 focus-visible:ring-green-500/30"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid gap-2">
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium text-green-950">
                            Password
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="password"
                              autoComplete="current-password"
                              placeholder="********"
                              className="h-11 rounded-xl border-green-200 bg-white px-3.5 focus-visible:border-green-500 focus-visible:ring-green-500/30"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  {!!error && (
                    <Alert className="border-none bg-destructive/10">
                      <OctagonAlertIcon className="h-4 w-4 !text-destructive" />
                      <AlertTitle>{error}</AlertTitle>
                    </Alert>
                  )}
                  <Button
                    disabled={pending}
                    type="submit"
                    className="h-11 w-full rounded-xl bg-green-600 text-base font-semibold text-white shadow-md shadow-green-600/25 hover:bg-green-700"
                  >
                    {pending ? "Signing in…" : "Sign in"}
                    {!pending && <ArrowRightIcon />}
                  </Button>
                  <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                    <span className="relative z-10 bg-white px-2 text-muted-foreground">
                      Or continue with
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      disabled={pending}
                      onClick={() => onSocial("google")}
                      variant="outline"
                      type="button"
                      className="h-11 w-full rounded-xl border-green-200 bg-white text-green-950 hover:bg-green-50 hover:text-green-900"
                    >
                      <FaGoogle /> Google
                    </Button>
                    <Button
                      disabled={pending}
                      onClick={() => onSocial("github")}
                      variant="outline"
                      type="button"
                      className="h-11 w-full rounded-xl border-green-200 bg-white text-green-950 hover:bg-green-50 hover:text-green-900"
                    >
                      <FaGithub /> GitHub
                    </Button>
                  </div>
                  <div className="text-center text-sm text-muted-foreground">
                    Don&apos;t have an account?{" "}
                    <Link
                      href="/sign-up"
                      className="font-semibold text-green-700 underline-offset-4 hover:underline"
                    >
                      Sign up
                    </Link>
                  </div>
                </div>
              </form>
            </Form>
          </div>
        </CardContent>
      </Card>
      <div className="text-center text-xs text-balance text-muted-foreground *:[a]:underline *:[a]:underline-offset-4 *:[a]:hover:text-green-700">
        By clicking continue, you agree to our <a href="#">Terms of service</a>{" "}
        and <a href="#">Privacy Policy</a>
      </div>
      <div className="text-center text-xs text-muted-foreground">
        New here?{" "}
        <Link
          href="/how-to-use"
          className="font-semibold text-green-700 underline-offset-4 hover:underline"
        >
          See how to use Meetzo
        </Link>
      </div>
    </div>
  );
};
