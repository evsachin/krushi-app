import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

type Product = {
  name: string
  image: string
  highlights: string[]
  tag?: string
}

const products: Product[] = [
  {
    name: 'सेंद्रिय भात',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop',
    tag: 'सेंद्रिय',
    highlights: [
      'प्रमाणित सेंद्रिय शेतीतून मिळवलेले धान्य',
      'उत्तम सुगंध व नैसर्गिक चव',
      'पचनास हलका आणि पोषणमूल्यांनी समृद्ध',
      'शुध्द धुणे व स्वच्छ पॅकिंग',
      'लांब धान्य, मऊ पोत',
      'कमी पाण्यात शिजणारा',
      'घरगुती व समारंभासाठी योग्य',
      'स्थानिक शेतकऱ्यांकडून थेट खरेदी',
    ],
  },
  {
    name: 'कोल्ड-प्रेस्ड तिळतेल',
    image: 'https://images.unsplash.com/photo-1581481604151-c72a50a59f85?q=80&w=1200&auto=format&fit=crop',
    tag: 'शुद्ध',
    highlights: [
      'थंड दाब तंत्रज्ञानामुळे पोषक घटक टिकतात',
      'विटामिन ई आणि अँटीऑक्सिडंट्सने समृद्ध',
      'तळण, फोडणी व मसाजसाठी योग्य',
      'रासायनिक मिश्रणाशिवाय शुद्ध',
      'कमी आम्लता, उंच स्मोक पॉइंट',
      'खमंग सुगंध आणि नैसर्गिक रंग',
      'लहान बॅचमध्ये प्रक्रिया',
      'उत्तम स्वच्छता मानकांचे पालन',
    ],
  },
  {
    name: 'हलदी पावडर (सेंद्रिय)',
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=1200&auto=format&fit=crop',
    tag: 'नैसर्गिक',
    highlights: [
      'विरघळणारा तेजस्वी रंग',
      'कृत्रिम रंग/प्रिझर्वेटिव्ह नसलेले',
      'खाद्य व औषधी उपयोगांसाठी उत्तम',
      'सुक्ष्मजंतुमुक्त प्रक्रिया',
      'शक्तिशाली कुरकुमिन घटक',
      'शीत व कोरड्या ठिकाणी साठवणीयोग्य',
      'एअरटाइट पॅकिंग',
      'स्वाद टिकवणारी गिरणी दळण',
    ],
  },
  {
    name: 'चिंच (प्रिमियम)',
    image: 'https://images.unsplash.com/photo-1625291767426-0345a1967c86?q=80&w=1200&auto=format&fit=crop',
    highlights: [
      'निवडक फळांपासून तयार',
      'कमी बिया व जास्त गर',
      'स्वच्छ व स्वच्छतायुक्त प्रक्रिया',
      'प्रेसर्वेटिव्ह विरहित',
      'घरील चटणी/आंबट-गोड पदार्थांसाठी योग्य',
      'जास्त काळ टिकणारा स्वाद',
      'आकर्षक पॅकिंग',
      'थेट शेतातून ग्राहकापर्यंत',
    ],
  },
  {
    name: 'गुळ (काकवी गुणवत्तेचा)',
    image: 'https://images.unsplash.com/photo-1615486363876-4e1d8c27297b?q=80&w=1200&auto=format&fit=crop',
    highlights: [
      'कसलाही रासायनिक प्रक्रिया नसलेला',
      'खनिजांनी समृद्ध',
      'नैसर्गिक गोडवा व सुगंध',
      'गरम पेय, मिठाई व फोडणीसाठी योग्य',
      'गुठळीरहित व स्वच्छ',
      'हंगामी ताजेपणा',
      'एअरटाइट व ओलावारोधक पॅक',
      'थेट शेतकरी उत्पादित',
    ],
  },
  {
    name: 'हरभरा डाळ (दळणवळण)',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop',
    highlights: [
      'स्वच्छ धुणे व सुकवणे',
      'स्थिर दर्जा व आकार',
      'उच्च प्रथिने व फायबर',
      'लवकर शिजणारी',
      'दैनिक वापरासाठी किफायतशीर',
      'अन्न सुरक्षा मानकांचे पालन',
      'कमी तुटाफूट',
      'स्वादिष्ट चव व पोत',
    ],
  },
]

export default function Products() {
  const [active, setActive] = useState<Product | null>(null)

  return (
    <div className="grid" style={{ gap: 16 }}>
      {products.map((p) => (
        <Card key={p.name} className="section" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 0 }}>
            <img src={p.image} alt={p.name} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
            <div style={{ padding: 16 }}>
              <CardHeader style={{ padding: 0, marginBottom: 8 }}>
                <CardTitle style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span>{p.name}</span>
                  {p.tag ? <Badge className="bg-primary text-primary-foreground">{p.tag}</Badge> : null}
                </CardTitle>
              </CardHeader>
              <CardContent style={{ padding: 0 }}>
                <ul className="list">
                  {p.highlights.slice(0, 4).map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
                <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button onClick={() => setActive(p)}>अधिक माहिती</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{active?.name ?? p.name}</DialogTitle>
                      </DialogHeader>
                      <ul className="list">
                        {(active?.highlights ?? p.highlights).map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}


