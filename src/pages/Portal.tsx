import { useEffect, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { addItem, readList, removeItem, uid, type Client, type Employee, type Award } from '@/lib/storage'
import { toast } from 'sonner'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export default function Portal() {
  const [clients, setClients] = useState<Client[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [awards, setAwards] = useState<Award[]>([])

  useEffect(() => {
    setClients(readList<Client>('clients'))
    setEmployees(readList<Employee>('employees'))
    setAwards(readList<Award>('awards'))
  }, [])

  function handleAddClient(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const item: Client = {
      id: uid(),
      name: String(form.get('name') || ''),
      city: String(form.get('city') || ''),
      info: String(form.get('info') || ''),
      contact: String(form.get('contact') || ''),
    }
    addItem<Client>('clients', item)
    setClients(readList<Client>('clients'))
    e.currentTarget.reset()
    toast.success('ग्राहक जतन झाले')
  }

  function handleAddEmployee(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const item: Employee = {
      id: uid(),
      name: String(form.get('name') || ''),
      city: String(form.get('city') || ''),
      info: String(form.get('info') || ''),
      contact: String(form.get('contact') || ''),
    }
    addItem<Employee>('employees', item)
    setEmployees(readList<Employee>('employees'))
    e.currentTarget.reset()
    toast.success('कर्मचारी जतन झाले')
  }

  function handleAddAward(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const item: Award = {
      id: uid(),
      title: String(form.get('title') || ''),
      year: String(form.get('year') || ''),
      description: String(form.get('description') || ''),
      photoUrl: String(form.get('photoUrl') || ''),
      videoUrl: String(form.get('videoUrl') || ''),
      products: String(form.get('products') || ''),
      prizes: String(form.get('prizes') || ''),
    }
    addItem<Award>('awards', item)
    setAwards(readList<Award>('awards'))
    e.currentTarget.reset()
    toast.success('पुरस्कार जतन झाला')
  }

  return (
    <div className="grid">
      <Card className="section">
        <CardHeader>
          <CardTitle>एकमेव मालक पोर्टल</CardTitle>
        </CardHeader>
        <CardContent>
          <p>येथे ग्राहक, कर्मचारी व पुरस्कार माहिती जोडा. सर्व माहिती फक्त या पोर्टलमधूनच व्यवस्थापित करा.</p>
        </CardContent>
      </Card>

      <Tabs defaultValue="clients" className="section">
        <TabsList>
          <TabsTrigger value="clients">ग्राहक</TabsTrigger>
          <TabsTrigger value="employees">कर्मचारी</TabsTrigger>
          <TabsTrigger value="awards">पुरस्कार</TabsTrigger>
        </TabsList>

        <TabsContent value="clients">
          <FormClient onSubmit={handleAddClient} />
          <List items={clients} onRemove={(id) => { removeItem('clients', id); setClients(readList<Client>('clients')) }} />
        </TabsContent>

        <TabsContent value="employees">
          <FormEmployee onSubmit={handleAddEmployee} />
          <List items={employees} onRemove={(id) => { removeItem('employees', id); setEmployees(readList<Employee>('employees')) }} />
        </TabsContent>

        <TabsContent value="awards">
          <FormAward onSubmit={handleAddAward} />
          <List items={awards} onRemove={(id) => { removeItem('awards', id); setAwards(readList<Award>('awards')) }} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="form-row" style={{ marginTop: 8 }}>{children}</div>
}

function FormClient({ onSubmit }: { onSubmit: (e: React.FormEvent<HTMLFormElement>) => void }) {
  return (
    <Card className="section">
      <CardHeader><CardTitle>ग्राहक जोडा</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={onSubmit}>
          <Row>
            <div>
              <Label htmlFor="name">नाव</Label>
              <Input id="name" name="name" required />
            </div>
            <div>
              <Label htmlFor="city">शहर</Label>
              <Input id="city" name="city" />
            </div>
          </Row>
          <Row>
            <div>
              <Label htmlFor="contact">संपर्क</Label>
              <Input id="contact" name="contact" />
            </div>
            <div>
              <Label htmlFor="info">माहिती</Label>
              <Textarea id="info" name="info" rows={3} />
            </div>
          </Row>
          <div style={{ marginTop: 12 }}>
            <Button type="submit">जतन करा</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

function FormEmployee({ onSubmit }: { onSubmit: (e: React.FormEvent<HTMLFormElement>) => void }) {
  return (
    <Card className="section">
      <CardHeader><CardTitle>कर्मचारी जोडा</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={onSubmit}>
          <Row>
            <div>
              <Label htmlFor="name">नाव</Label>
              <Input id="name" name="name" required />
            </div>
            <div>
              <Label htmlFor="city">शहर</Label>
              <Input id="city" name="city" />
            </div>
          </Row>
          <Row>
            <div>
              <Label htmlFor="contact">संपर्क</Label>
              <Input id="contact" name="contact" />
            </div>
            <div>
              <Label htmlFor="info">माहिती</Label>
              <Textarea id="info" name="info" rows={3} />
            </div>
          </Row>
          <div style={{ marginTop: 12 }}>
            <Button type="submit">जतन करा</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

function FormAward({ onSubmit }: { onSubmit: (e: React.FormEvent<HTMLFormElement>) => void }) {
  return (
    <Card className="section">
      <CardHeader><CardTitle>पुरस्कार जोडा</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={onSubmit}>
          <Row>
            <div>
              <Label htmlFor="title">शीर्षक</Label>
              <Input id="title" name="title" required />
            </div>
            <div>
              <Label htmlFor="year">वर्ष</Label>
              <Input id="year" name="year" />
            </div>
          </Row>
          <Row>
            <div>
              <Label htmlFor="description">वर्णन</Label>
              <Textarea id="description" name="description" rows={3} />
            </div>
            <div>
              <Label htmlFor="photoUrl">छायाचित्र URL</Label>
              <Input id="photoUrl" name="photoUrl" />
            </div>
          </Row>
          <Row>
            <div>
              <Label htmlFor="videoUrl">व्हिडिओ URL</Label>
              <Input id="videoUrl" name="videoUrl" />
            </div>
            <div>
              <Label htmlFor="products">उत्पादने</Label>
              <Input id="products" name="products" />
            </div>
          </Row>
          <Row>
            <div>
              <Label htmlFor="prizes">प्राईझेस</Label>
              <Input id="prizes" name="prizes" />
            </div>
          </Row>
          <div style={{ marginTop: 12 }}>
            <Button type="submit">जतन करा</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

function List<T extends { id: string }>(props: { items: T[]; onRemove: (id: string) => void }) {
  return (
    <Card className="section">
      <CardHeader><CardTitle>नोंदी</CardTitle></CardHeader>
      <CardContent>
        {props.items.length === 0 ? (
          <p>अद्याप नोंदी उपलब्ध नाहीत.</p>
        ) : (
          <ul className="list">
            {props.items.map((it) => (
              <li key={it.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{JSON.stringify(it)}</span>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="secondary">काढा</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>हटवायचे आहे?</DialogTitle>
                      <DialogDescription>ही नोंद कायमची काढली जाईल.</DialogDescription>
                    </DialogHeader>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                      <Button onClick={() => { props.onRemove(it.id); toast.success('नोंद काढली'); }}>हो</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}


