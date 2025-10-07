'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { mockAppointments, clinicInfo } from '@/lib/data/mock-data';
import { Calendar, MapPin, Phone, Mail, LogOut, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Link from 'next/link';

export default function PacientePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cpfOrEmail, setCpfOrEmail] = useState('');
  const [patientAppointments, setPatientAppointments] = useState<typeof mockAppointments>([]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const appointments = mockAppointments.filter(
      apt => apt.patientCPF === cpfOrEmail || apt.patientEmail === cpfOrEmail
    );
    
    if (appointments.length > 0) {
      setIsLoggedIn(true);
      setPatientAppointments(appointments);
    } else {
      alert('Nenhuma consulta encontrada com este CPF ou e-mail');
    }
  };

  const cancelAppointment = (id: string) => {
    if (confirm('Deseja realmente cancelar esta consulta?')) {
      const apt = mockAppointments.find(a => a.id === id);
      if (apt) {
        apt.status = 'Cancelada';
        setPatientAppointments([...patientAppointments]);
      }
    }
  };

  const upcomingAppointments = patientAppointments.filter(
    apt => new Date(apt.date) >= new Date() && apt.status !== 'Cancelada'
  );

  const pastAppointments = patientAppointments.filter(
    apt => new Date(apt.date) < new Date() || apt.status === 'Cancelada'
  );

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Área do Paciente</CardTitle>
              <CardDescription>Acesse suas consultas agendadas</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cpfOrEmail">CPF ou E-mail</Label>
                  <Input
                    id="cpfOrEmail"
                    placeholder="000.000.000-00 ou seu@email.com"
                    value={cpfOrEmail}
                    onChange={(e) => setCpfOrEmail(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Acessar Minhas Consultas
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Demo: 123.456.789-00 ou joao@email.com
                </p>
              </form>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  const patientName = patientAppointments[0]?.patientName || '';

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Olá, {patientName}</h1>
              <p className="text-muted-foreground">Gerencie suas consultas</p>
            </div>
            <Button variant="outline" onClick={() => setIsLoggedIn(false)}>
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </Button>
          </div>

          {/* Upcoming Appointments */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">Próximas Consultas</h2>
              {upcomingAppointments.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">
                      Você não tem consultas agendadas
                    </p>
                    <Button asChild>
                      <Link href="/agendar">Agendar Nova Consulta</Link>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {upcomingAppointments.map((apt) => (
                    <Card key={apt.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle>{apt.doctorName}</CardTitle>
                            <CardDescription>{apt.specialty}</CardDescription>
                          </div>
                          <Badge variant="default">{apt.status}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">
                              {format(new Date(apt.date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{apt.time}</span>
                          </div>
                        </div>
                        
                        {apt.observations && (
                          <div className="bg-muted p-3 rounded-md">
                            <p className="text-sm">
                              <strong>Observações:</strong> {apt.observations}
                            </p>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => cancelAppointment(apt.id)}
                          >
                            Cancelar Consulta
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Past Appointments */}
            {pastAppointments.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Histórico</h2>
                <div className="space-y-4">
                  {pastAppointments.map((apt) => (
                    <Card key={apt.id} className="opacity-75">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{apt.doctorName}</CardTitle>
                            <CardDescription>{apt.specialty}</CardDescription>
                          </div>
                          <Badge
                            variant={
                              apt.status === 'Finalizada' ? 'secondary' :
                              apt.status === 'Cancelada' ? 'destructive' :
                              'outline'
                            }
                          >
                            {apt.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>
                            {format(new Date(apt.date), "dd/MM/yyyy", { locale: ptBR })}
                          </span>
                          <span>{apt.time}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Clinic Info */}
            <Card>
              <CardHeader>
                <CardTitle>Informações da Clínica</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <span className="text-sm">{clinicInfo.address}</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Phone className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <span className="text-sm">{clinicInfo.phone}</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Mail className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <span className="text-sm">{clinicInfo.email}</span>
                </div>
                <Button variant="outline" className="w-full mt-4" asChild>
                  <a href={`https://wa.me/${clinicInfo.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    <Phone className="mr-2 h-4 w-4" />
                    Entrar em Contato via WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
