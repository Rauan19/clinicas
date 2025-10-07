// Mock data for the clinic system

export const specialties = [
  { id: 1, name: 'Cardiologia', icon: '❤️', description: 'Cuidados com o coração' },
  { id: 2, name: 'Ortopedia', icon: '🦴', description: 'Tratamento de ossos e articulações' },
  { id: 3, name: 'Dermatologia', icon: '✨', description: 'Saúde da pele' },
  { id: 4, name: 'Odontologia', icon: '🦷', description: 'Saúde bucal' },
  { id: 5, name: 'Nutrição', icon: '🥗', description: 'Alimentação saudável' },
  { id: 6, name: 'Psicologia', icon: '🧠', description: 'Saúde mental' },
];

export const doctors = [
  {
    id: 1,
    name: 'Dr. Carlos Silva',
    specialty: 'Cardiologia',
    specialtyId: 1,
    crm: 'CRM 12345-SP',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop',
    bio: 'Especialista em cardiologia com 15 anos de experiência',
  },
  {
    id: 2,
    name: 'Dra. Ana Paula Costa',
    specialty: 'Ortopedia',
    specialtyId: 2,
    crm: 'CRM 23456-SP',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop',
    bio: 'Especialista em cirurgia ortopédica e traumatologia',
  },
  {
    id: 3,
    name: 'Dr. Roberto Mendes',
    specialty: 'Dermatologia',
    specialtyId: 3,
    crm: 'CRM 34567-SP',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop',
    bio: 'Dermatologista com foco em tratamentos estéticos',
  },
  {
    id: 4,
    name: 'Dra. Juliana Oliveira',
    specialty: 'Odontologia',
    specialtyId: 4,
    crm: 'CRO 45678-SP',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop',
    bio: 'Odontologista especializada em implantes',
  },
  {
    id: 5,
    name: 'Dra. Mariana Santos',
    specialty: 'Nutrição',
    specialtyId: 5,
    crm: 'CRN 56789-SP',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    bio: 'Nutricionista especializada em emagrecimento saudável',
  },
  {
    id: 6,
    name: 'Dr. Fernando Lima',
    specialty: 'Psicologia',
    specialtyId: 6,
    crm: 'CRP 67890-SP',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop',
    bio: 'Psicólogo clínico com abordagem cognitivo-comportamental',
  },
];

export const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00'
];

export interface Appointment {
  id: string;
  patientName: string;
  patientCPF: string;
  patientPhone: string;
  patientEmail: string;
  doctorId: number;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: 'Confirmada' | 'Em andamento' | 'Finalizada' | 'Cancelada';
  observations?: string;
  createdAt: string;
}

// Mock appointments storage
export let mockAppointments: Appointment[] = [
  {
    id: '1',
    patientName: 'João Silva',
    patientCPF: '123.456.789-00',
    patientPhone: '(11) 98765-4321',
    patientEmail: 'joao@email.com',
    doctorId: 1,
    doctorName: 'Dr. Carlos Silva',
    specialty: 'Cardiologia',
    date: '2025-10-08',
    time: '09:00',
    status: 'Confirmada',
    observations: 'Primeira consulta',
    createdAt: '2025-10-05T10:00:00',
  },
  {
    id: '2',
    patientName: 'Maria Santos',
    patientCPF: '987.654.321-00',
    patientPhone: '(11) 91234-5678',
    patientEmail: 'maria@email.com',
    doctorId: 3,
    doctorName: 'Dr. Roberto Mendes',
    specialty: 'Dermatologia',
    date: '2025-10-08',
    time: '14:00',
    status: 'Confirmada',
    createdAt: '2025-10-06T14:30:00',
  },
  {
    id: '3',
    patientName: 'Pedro Oliveira',
    patientCPF: '456.789.123-00',
    patientPhone: '(11) 99876-5432',
    patientEmail: 'pedro@email.com',
    doctorId: 2,
    doctorName: 'Dra. Ana Paula Costa',
    specialty: 'Ortopedia',
    date: '2025-10-07',
    time: '10:00',
    status: 'Finalizada',
    createdAt: '2025-10-04T16:00:00',
  },
];

export const clinicInfo = {
  name: 'Clínica Vida+',
  tagline: 'Cuide da sua saúde com quem entende de você',
  address: 'Av. Paulista, 1000 - Bela Vista, São Paulo - SP, 01310-100',
  phone: '(11) 3000-0000',
  whatsapp: '5511999999999',
  email: 'contato@clinicavidamais.com.br',
  hours: 'Segunda a Sexta: 8h às 18h | Sábado: 8h às 12h',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975359085253!2d-46.65644492377134!3d-23.561414278787!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1696000000000!5m2!1spt-BR!2sbr',
  about: {
    title: 'Sobre a Clínica Vida+',
    description: 'Há mais de 20 anos cuidando da saúde de milhares de famílias em São Paulo. Nossa clínica conta com equipamentos de última geração e uma equipe multidisciplinar altamente qualificada.',
    features: [
      'Equipamentos de última geração',
      'Equipe multidisciplinar',
      'Atendimento humanizado',
      'Localização privilegiada',
      'Estacionamento próprio',
      'Convênios com principais planos de saúde',
    ],
  },
};

// Admin credentials (mock)
export const adminCredentials = {
  email: 'admin@clinicavidamais.com.br',
  password: 'admin123',
};

// Doctor credentials (mock)
export const doctorCredentials = doctors.map(doc => ({
  email: doc.name.toLowerCase().replace(/\s+/g, '.').replace('dr.', '').replace('dra.', '') + '@clinicavidamais.com.br',
  password: 'doctor123',
  doctorId: doc.id,
}));
