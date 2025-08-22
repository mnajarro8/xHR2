import Layout from "@/layout/Layout";
import { Head } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function ESS() {
  const [employeeId, setEmployeeId] = useState(1);
  const [profile, setProfile] = useState(null);
  const [competency, setCompetency] = useState(null);
  const [trainings, setTrainings] = useState({ trainings: [], enrollments: [] });
  const [form, setForm] = useState({ email: "", phone: "", address: "", emergency_contact: "", profile_photo_url: "" });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const base = window.location.origin;
  const resolve = (expectedPath, apiPath) => window.location.pathname.replace(new RegExp(`${expectedPath}\\/?$`), apiPath);

  const loadAll = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const q = `?employee_id=${id}`;
      const [p, c, t] = await Promise.all([
        fetch(`${base}${resolve('/ess', '/api/self/profile')}${q}`),
        fetch(`${base}${resolve('/ess', '/api/self/competency')}${q}`),
        fetch(`${base}${resolve('/ess', '/api/self/trainings')}${q}`),
      ]);
      if (!p.ok || !c.ok || !t.ok) throw new Error('Failed to load one of the resources');
      const profileJson = await p.json();
      setProfile(profileJson);
      setForm({
        email: profileJson.email || "",
        phone: profileJson.phone || "",
        address: profileJson.address || "",
        emergency_contact: profileJson.emergency_contact || "",
        profile_photo_url: profileJson.profile_photo_url || "",
      });
      setCompetency(await c.json());
      setTrainings(await t.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll(employeeId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Head title="Employee Self-Service" />
      <header className="mb-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800">Employee Self-Service</h1>
      </header>

      <div className="mb-4 flex items-end gap-3">
        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Employee ID</label>
          <Input type="number" min={1} value={employeeId} onChange={(e) => setEmployeeId(Number(e.target.value))} className="w-32" />
        </div>
        <Button onClick={() => loadAll(employeeId)}>Load</Button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableBody>
                    <TableRow><TableCell className="w-48">Name</TableCell><TableCell>{profile?.employee_name}</TableCell></TableRow>
                    <TableRow><TableCell>Department</TableCell><TableCell>{profile?.department || '-'}</TableCell></TableRow>
                    <TableRow><TableCell>Email</TableCell><TableCell>{profile?.email}</TableCell></TableRow>
                    <TableRow><TableCell>Phone</TableCell><TableCell>{profile?.phone}</TableCell></TableRow>
                    <TableRow><TableCell>Hiring Date</TableCell><TableCell>{profile?.hiring_date || '-'}</TableCell></TableRow>
                    <TableRow><TableCell>Period of Employment</TableCell><TableCell>{profile?.hiring_date ? `${Math.max(0, Math.floor((Date.now()-new Date(profile.hiring_date).getTime())/ (1000*60*60*24*365)))} years` : '-'}</TableCell></TableRow>
                    <TableRow><TableCell>Time-off Balance</TableCell><TableCell>{profile?.timeoff_balance_days ?? '-'} days</TableCell></TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Competency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Technical</TableHead>
                      <TableHead>Safety</TableHead>
                      <TableHead>Leadership</TableHead>
                      <TableHead>Overall</TableHead>
                      <TableHead>AI Insight</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>{competency?.technical_skill}%</TableCell>
                      <TableCell>{competency?.safety_skill}%</TableCell>
                      <TableCell>{competency?.leadership_skill}%</TableCell>
                      <TableCell>{competency?.overall_score}%</TableCell>
                      <TableCell>{competency?.task_ai_insight}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {competency && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Competency Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { name: 'Technical', value: competency.technical_skill },
                    { name: 'Safety', value: competency.safety_skill },
                    { name: 'Leadership', value: competency.leadership_skill },
                    { name: 'Overall', value: competency.overall_score },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Edit Contact Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2">
                <label className="flex flex-col">
                  <span className="text-sm text-gray-600 mb-1">Email</span>
                  <Input value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} />
                </label>
                <label className="flex flex-col">
                  <span className="text-sm text-gray-600 mb-1">Phone</span>
                  <Input value={form.phone} onChange={(e)=>setForm({...form, phone:e.target.value})} />
                </label>
                <label className="flex flex-col md:col-span-2">
                  <span className="text-sm text-gray-600 mb-1">Address</span>
                  <Input value={form.address} onChange={(e)=>setForm({...form, address:e.target.value})} />
                </label>
                <label className="flex flex-col md:col-span-2">
                  <span className="text-sm text-gray-600 mb-1">Emergency Contact</span>
                  <Input value={form.emergency_contact} onChange={(e)=>setForm({...form, emergency_contact:e.target.value})} />
                </label>
                <label className="flex flex-col md:col-span-2">
                  <span className="text-sm text-gray-600 mb-1">Profile Photo URL</span>
                  <Input value={form.profile_photo_url} onChange={(e)=>setForm({...form, profile_photo_url:e.target.value})} />
                </label>
              </div>
              <div className="mt-3">
                <Button
                  disabled={saving}
                  onClick={async ()=>{
                    setSaving(true);
                    try{
                      const res = await fetch(`${base}${resolve('/ess','/api/self/profile')}`, {
                        method:'POST',
                        headers:{'Content-Type':'application/json'},
                        body: JSON.stringify({ employee_id: employeeId, ...form })
                      });
                      if(!res.ok) throw new Error(`HTTP ${res.status}`);
                      await loadAll(employeeId);
                    }catch(e){ setError(e.message); }
                    finally{ setSaving(false);} 
                  }}
                >Save Changes</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Trainings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Training ID</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Due</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(trainings.enrollments || []).map((e, idx) => (
                      <TableRow key={idx}>
                        <TableCell>{e.employee_name}</TableCell>
                        <TableCell>{e.training_id}</TableCell>
                        <TableCell>{e.status}</TableCell>
                        <TableCell>{e.due_at}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}

ESS.layout = (page) => <Layout children={page} />