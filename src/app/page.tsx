'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Logo } from '@/components/logo';
import { auth } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';


export default function LoginPage() {
  const router = useRouter();
  const loginBackground = PlaceHolderImages.find((img) => img.id === 'login-background');
  const [email, setEmail] = useState('superadmin@integrumpsi.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "Inicio de sesión exitoso",
        description: "Bienvenido de nuevo.",
      });
      router.push('/dashboard');
    } catch (error: any) {
        let errorMessage = "Ocurrió un error inesperado.";
        switch (error.code) {
            case "auth/invalid-email":
                errorMessage = "El formato del correo electrónico no es válido.";
                break;
            case "auth/user-not-found":
            case "auth/wrong-password":
            case "auth/invalid-credential":
                errorMessage = "La contraseña o el correo electrónico no son correctos.";
                break;
            default:
                errorMessage = "No se pudo iniciar sesión. Por favor, inténtelo de nuevo.";
                break;
        }
        setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-12">
      <div className="lg:col-span-5 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-md gap-8">
          <div className="grid gap-4 text-center">
             <div className='flex justify-center'>
              <Logo className="mb-4" />
            </div>
            <h1 className="text-3xl font-bold font-headline">Accede a tu cuenta</h1>
            <p className="text-balance text-muted-foreground">
              Nos alegramos de verte de nuevo por aquí.
            </p>
          </div>
           {error && (
             <Alert variant="destructive">
                <AlertTitle>Error de inicio de sesión</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
             </Alert>
           )}
          <form onSubmit={handleLogin} className="grid gap-6">
            <div className="grid gap-3 text-left">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="h-11 text-base"
              />
            </div>
            <div className="grid gap-3 text-left">
              <div className="flex items-center">
                <Label htmlFor="password">Contraseña</Label>
                <Link
                  href="#"
                  className="ml-auto inline-block text-sm text-primary/80 hover:text-primary hover:underline"
                >
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="h-11 text-base"
              />
            </div>
            <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
              {loading ? 'Iniciando Sesión...' : 'Iniciar Sesión'}
            </Button>
          </form>
        </div>
      </div>
      <div className="hidden bg-muted lg:block lg:col-span-7">
        {loginBackground && (
          <Image
            src={loginBackground.imageUrl}
            alt={loginBackground.description}
            width="1920"
            height="1080"
            className="h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            data-ai-hint={loginBackground.imageHint}
          />
        )}
      </div>
    </div>
  );
}
