'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { specialties, doctors, timeSlots, mockAppointments } from '@/lib/data/mock-data';
import { CheckCircle2, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function AgendarPage() {
  const [step, setStep] = useState(1);
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState('');
  const [patientData, setPatientData] = useState({
    name: '',
    cpf: '',
    phone: '',
    email: '',
    observations: '',
  });
  const [appointmentConfirmed, setAppointmentConfirmed] = useState(false);

  const filteredDoctors = selectedSpecialty
    ? doctors.filter(doc => doc.specialtyId === parseInt(selectedSpecialty))
    : [];

  const selectedDoctorData = doctors.find(doc => doc.id === parseInt(selectedDoctor));

  const isTimeSlotAvailable = (time: string) => {
    if (!selectedDate || !selectedDoctor) return true;
    
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    return !mockAppointments.some(
      apt => apt.doctorId === parseInt(selectedDoctor) && 
             apt.date === dateStr && 
             apt.time === time &&
             apt.status !== 'Cancelada'
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime || !selectedDoctor) return;

    // Simulate appointment creation
    const newAppointment = {
      id: String(mockAppointments.length + 1),
      patientName: patientData.name,
      patientCPF: patientData.cpf,
      patientPhone: patientData.phone,
      patientEmail: patientData.email,
      doctorId: parseInt(selectedDoctor),
      doctorName: selectedDoctorData?.name || '',
      specialty: selectedDoctorData?.specialty || '',
      date: format(selectedDate, 'yyyy-MM-dd'),
      time: selectedTime,
      status: 'Confirmada' as const,
      observations: patientData.observations,
      createdAt: new Date().toISOString(),
    };

    mockAppointments.push(newAppointment);
    setAppointmentConfirmed(true);
  };

  if (appointmentConfirmed) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-20">
          <div className="container mx-auto px-4 max-w-2xl">
            <Card className="text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-green-100 dark:bg-green-900 p-3">
                    <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-400" />
                  </div>
                </div>
                <CardTitle className="text-2xl">Consulta Agendada com Sucesso!</CardTitle>
                <CardDescription>Sua consulta foi confirmada</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-6 rounded-lg space-y-3 text-left">
                  <div>
                    <p className="text-sm text-muted-foreground">Médico</p>
                    <p className="font-semibold">{selectedDoctorData?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Especialidade</p>
                    <p className="font-semibold">{selectedDoctorData?.specialty}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Data e Horário</p>
                    <p className="font-semibold">
                      {selectedDate && format(selectedDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })} às {selectedTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Paciente</p>
                    <p className="font-semibold">{patientData.name}</p>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground">
                  Um e-mail de confirmação foi enviado para {patientData.email}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button className="flex-1" onClick={() => window.location.href = '/'}>
                    Voltar ao Início
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => window.location.reload()}>
                    Agendar Outra Consulta
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Agendar Consulta</h1>
            <p className="text-muted-foreground">Preencha os dados abaixo para agendar sua consulta</p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8 space-x-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {s}
                </div>
                {s < 3 && <div className={`w-12 h-1 ${step > s ? 'bg-primary' : 'bg-muted'}`} />}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <Card>
              <CardHeader>
                <CardTitle>
                  {step === 1 && 'Escolha a Especialidade e Médico'}
                  {step === 2 && 'Selecione Data e Horário'}
                  {step === 3 && 'Seus Dados'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Step 1: Specialty and Doctor */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="specialty">Especialidade</Label>
                      <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                        <SelectTrigger id="specialty">
                          <SelectValue placeholder="Selecione a especialidade" />
                        </SelectTrigger>
                        <SelectContent>
                          {specialties.map((spec) => (
                            <SelectItem key={spec.id} value={String(spec.id)}>
                              {spec.icon} {spec.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedSpecialty && (
                      <div className="space-y-2">
                        <Label htmlFor="doctor">Médico</Label>
                        <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                          <SelectTrigger id="doctor">
                            <SelectValue placeholder="Selecione o médico" />
                          </SelectTrigger>
                          <SelectContent>
                            {filteredDoctors.map((doc) => (
                              <SelectItem key={doc.id} value={String(doc.id)}>
                                {doc.name} - {doc.crm}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    <Button
                      type="button"
                      className="w-full"
                      disabled={!selectedDoctor}
                      onClick={() => setStep(2)}
                    >
                      Continuar
                    </Button>
                  </div>
                )}

                {/* Step 2: Date and Time */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Data da Consulta</Label>
                      <div className="flex justify-center">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => date < new Date() || date.getDay() === 0}
                          locale={ptBR}
                          className="rounded-md border"
                        />
                      </div>
                    </div>

                    {selectedDate && (
                      <div className="space-y-2">
                        <Label>Horário</Label>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {timeSlots.map((time) => {
                            const available = isTimeSlotAvailable(time);
                            return (
                              <Button
                                key={time}
                                type="button"
                                variant={selectedTime === time ? 'default' : 'outline'}
                                disabled={!available}
                                onClick={() => setSelectedTime(time)}
                                className="w-full"
                              >
                                {time}
                              </Button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                        Voltar
                      </Button>
                      <Button
                        type="button"
                        disabled={!selectedDate || !selectedTime}
                        onClick={() => setStep(3)}
                        className="flex-1"
                      >
                        Continuar
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Patient Data */}
                {step === 3 && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome Completo *</Label>
                      <Input
                        id="name"
                        required
                        value={patientData.name}
                        onChange={(e) => setPatientData({ ...patientData, name: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cpf">CPF *</Label>
                      <Input
                        id="cpf"
                        required
                        placeholder="000.000.000-00"
                        value={patientData.cpf}
                        onChange={(e) => setPatientData({ ...patientData, cpf: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone *</Label>
                      <Input
                        id="phone"
                        required
                        placeholder="(11) 99999-9999"
                        value={patientData.phone}
                        onChange={(e) => setPatientData({ ...patientData, phone: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={patientData.email}
                        onChange={(e) => setPatientData({ ...patientData, email: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="observations">Observações (opcional)</Label>
                      <Textarea
                        id="observations"
                        placeholder="Ex: consulta de retorno, primeira vez, etc."
                        value={patientData.observations}
                        onChange={(e) => setPatientData({ ...patientData, observations: e.target.value })}
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1">
                        Voltar
                      </Button>
                      <Button type="submit" className="flex-1">
                        Confirmar Agendamento
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
