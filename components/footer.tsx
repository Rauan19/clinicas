import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Heart } from 'lucide-react';
import { clinicInfo } from '@/lib/data/mock-data';

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-md">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <span className="font-bold text-xl">Clínica Vida+</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {clinicInfo.tagline}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contato</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <Phone className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <span>{clinicInfo.phone}</span>
              </div>
              <div className="flex items-start space-x-2">
                <Mail className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <span>{clinicInfo.email}</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <span>{clinicInfo.address}</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold mb-4">Horário de Funcionamento</h3>
            <div className="flex items-start space-x-2 text-sm">
              <Clock className="h-4 w-4 mt-0.5 text-muted-foreground" />
              <span>{clinicInfo.hours}</span>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Clínica Vida+. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
