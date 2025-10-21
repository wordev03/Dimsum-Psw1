"use client";

import { MapPin, Clock, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const LocationSection = () => {
  return (
    <section id="lokasi" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Kunjungi Kami
          </h2>
          <p className="text-xl text-muted-foreground">
            Datang langsung atau pesan via WhatsApp untuk delivery
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6 animate-fade-in">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Alamat</h3>
                    <p className="text-muted-foreground">
                      Jl. KH. Ahmad Dahlan<br />
                      Gg. Rukun, Pringsewu Utara, Kec. Pringsewu, Kabupaten Pringsewu, Lampung 35373<br />
                      Indonesia
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Jam Operasional</h3>
                    <p className="text-muted-foreground">
                      Senin - Jumat: 10.00 - 21.00<br />
                      Sabtu - Minggu: 09.00 - 22.00
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Kontak</h3>
                    <p className="text-muted-foreground">
                      WhatsApp: +62 812-3456-7890<br />
                      Email: info@dimsumlezat.com
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="animate-scale-in h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d199.7834795849261!2d104.97256!3d-5.3489042!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e473384731c21b7%3A0x4b798de893351ab3!2sRumah%20Syaviq%20Liano%20Martin!5e0!3m2!1sen!2sid!4v1697470340000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: 'var(--radius)', minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Dimsum Lezat"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
