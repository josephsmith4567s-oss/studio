import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-headline mb-6">Configuración</h1>
      <Tabs defaultValue="profile">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="security">Seguridad</TabsTrigger>
          <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Perfil</CardTitle>
              <CardDescription>
                Administre su información personal.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input id="name" defaultValue="Dr. Roberts" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="doctor@medifire.com" />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Guardar Cambios</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Seguridad</CardTitle>
              <CardDescription>
                Actualice su contraseña y habilite la autenticación de dos factores.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Contraseña Actual</Label>
                <Input id="current-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">Nueva Contraseña</Label>
                <Input id="new-password" type="password" />
              </div>
               <div className="flex items-center space-x-2">
                <Checkbox id="2fa" />
                <label
                  htmlFor="2fa"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Habilitar Autenticación de Dos Factores (2FA)
                </label>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Actualizar Contraseña</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notificaciones</CardTitle>
              <CardDescription>
                Administre cómo recibe las notificaciones.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border p-4">
                 <div>
                    <h3 className="font-medium">Notificaciones por Email</h3>
                    <p className="text-sm text-muted-foreground">Recibir actualizaciones importantes por email.</p>
                 </div>
                 <Checkbox defaultChecked />
              </div>
               <div className="flex items-center justify-between rounded-lg border p-4">
                 <div>
                    <h3 className="font-medium">Notificaciones Push</h3>
                    <p className="text-sm text-muted-foreground">Recibir alertas en tiempo real en sus dispositivos.</p>
                 </div>
                 <Checkbox defaultChecked />
              </div>
               <div className="flex items-center justify-between rounded-lg border p-4">
                 <div>
                    <h3 className="font-medium">Alertas de Nuevo Mensaje</h3>
                    <p className="text-sm text-muted-foreground">Notificarme cuando reciba un nuevo mensaje.</p>
                 </div>
                 <Checkbox defaultChecked />
              </div>
            </CardContent>
             <CardFooter>
              <Button>Guardar Preferencias</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
