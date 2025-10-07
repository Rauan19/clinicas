'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockAppointments, doctors, doctorCredentials } from '@/lib/data/mock-data';
import { Calendar, Clock, LogOut, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function MedicoPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currentDoctorId, setCurrentDoctorId] = useState<number | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const doctor = doctorCredentials.find(
      d => d.email === email && d.password === password
    );
    if (doctor) {
      setIsLoggedIn(true);
      setCurrentDoctorId(doctor.doctorId);
    } else {
      alert('Credenciais inválidas');
    }
  };

  const currentDoctor = doctors.find(d => d.id === currentDoctorId);
  const doctorAppointments = mockAppointments.filter(
    apt => apt.doctorId === currentDoctorId
  );

  const todayAppointments = doctorAppointments.filter(
    apt => apt.date === format(new Date(), 'yyyy-MM-dd')
  );

  const upcomingAppointments = doctorAppointments.filter(
    apt => new Date(apt.date) > new Date() && apt.status !== 'Cancelada'
  );

  const markPresence = (id: string) => {
    const apt = mockAppointments.find(a => a.id === id);
    if (apt) {
      apt.status = 'Em andamento';
      window.location.reload();
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Painel do Médico</CardTitle>
              <CardDescription>Faça login para acessar sua agenda</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu.email@clinicavidamais.com.br"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Senha</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Entrar
                </Button>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p className="font-semibold">Credenciais de demonstração:</p>
                  <p>carlos.silva@clinicavidamais.com.br / doctor123</p>
                  <p>ana.paula.costa@clinicavidamais.com.br / doctor123</p>
                </div>
              </form>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Olá, {currentDoctor?.name}</h1>
              <p className="text-muted-foreground">{currentDoctor?.specialty} - {currentDoctor?.crm}</p>
            </div>
            <Button variant="outline" onClick={() => setIsLoggedIn(false)}>
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Consultas Hoje</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{todayAppointments.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Próximas Consultas</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{upcomingAppointments.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total de Consultas</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{doctorAppointments.length}</div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="today" className="space-y-4">
            <TabsList>
              <TabsTrigger value="today">Agenda de Hoje</TabsTrigger>
              <TabsTrigger value="upcoming">Próximas Consultas</TabsTrigger>
              <TabsTrigger value="history">Histórico</TabsTrigger>
            </TabsList>

            <TabsContent value="today" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Consultas de Hoje</CardTitle>
                  <CardDescription>
                    {format(new Date(), "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {todayAppointments.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Nenhuma consulta agendada para hoje
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {todayAppointments.map((apt) => (
                        <Card key={apt.id}>
                          <CardHeader>
                            <div className="flex items-start justify-between">
                              <div>
                                <CardTitle className="text-lg">{apt.patientName}</CardTitle>
                                <CardDescription>
                                  {apt.time} - {apt.patientPhone}
                                </CardDescription>
                              </div>
                              <Badge
                                variant={
                                  apt.status === 'Confirmada' ? 'default' :
                                  apt.status === 'Em andamento' ? 'secondary' :
                                  'outline'
                                }
                              >
                                {apt.status}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            {apt.observations && (
                              <p className="text-sm text-muted-foreground mb-3">
                                <strong>Observações:</strong> {apt.observations}
                              </p>
                            )}
                            {apt.status === 'Confirmada' && (
                              <Button onClick={() => markPresence(apt.id)} size="sm">
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Confirmar Presença
                              </Button>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="upcoming" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Próximas Consultas</CardTitle>
                  <CardDescription>Consultas agendadas para os próximos dias</CardDescription>
                </CardHeader>
                <CardContent>
                  {upcomingAppointments.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Nenhuma consulta futura agendada
                    </p>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Paciente</TableHead>
                            <TableHead>Data</TableHead>
                            <TableHead>Horário</TableHead>
                            <TableHead>Telefone</TableHead>
                            <TableHead>Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {upcomingAppointments.map((apt) => (
                            <TableRow key={apt.id}>
                              <TableCell className="font-medium">{apt.patientName}</TableCell>
                              <TableCell>
                                {format(new Date(apt.date), "dd/MM/yyyy", { locale: ptBR })}
                              </TableCell>
                              <TableCell>{apt.time}</TableCell>
                              <TableCell>{apt.patientPhone}</TableCell>
                              <TableCell>
                                <Badge variant="default">{apt.status}</Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Histórico de Atendimentos</CardTitle>
                  <CardDescription>Todas as suas consultas realizadas</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Paciente</TableHead>
                          <TableHead>Data</TableHead>
                          <TableHead>Horário</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {doctorAppointments.map((apt) => (
                          <TableRow key={apt.id}>
                            <TableCell className="font-medium">{apt.patientName}</TableCell>
                            <TableCell>
                              {format(new Date(apt.date), "dd/MM/yyyy", { locale: ptBR })}
                            </TableCell>
                            <TableCell>{apt.time}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  apt.status === 'Confirmada' ? 'default' :
                                  apt.status === 'Finalizada' ? 'secondary' :
                                  apt.status === 'Cancelada' ? 'destructive' :
                                  'outline'
                                }
                              >
                                {apt.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
