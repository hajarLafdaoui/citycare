import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, MessageSquare } from 'lucide-react';

const CONTACT_INFO = [
  { Icon:Mail,    label:'Email',  value:'citycare@example.com',         sub:'We reply within 24 hours' },
  { Icon:Phone,   label:'Phone',  value:'+1 (555) 123-4567',            sub:'Mon–Fri, 9am–5pm' },
  { Icon:MapPin,  label:'Office', value:'100 Civic Center Way, Rm 402', sub:'City Hall, open to public' },
  { Icon:Clock,   label:'Hours',  value:'Mon–Fri: 9am – 5pm',           sub:'Closed on public holidays' },
];

const Contact = () => {
  const [form, setForm]         = useState({ name:'', email:'', subject:'', message:'' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending]   = useState(false);

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 1000);
  };

  const reset = () => {
    setSubmitted(false);
    setForm({ name:'', email:'', subject:'', message:'' });
  };

  return (
    <div>
      {/* Hero */}
      <section style={{ background:'linear-gradient(150deg, var(--text-main) 0%, #2a3821 100%)', padding:'4.5rem 0 3.5rem', textAlign:'center' }}>
        <div className="container" style={{ maxWidth:600 }}>
          <MessageSquare size={40} color="#99AD7A" style={{ margin:'0 auto 1rem' }} />
          <h1 style={{ color:'#fff', marginBottom:'0.75rem' }}>Get in Touch</h1>
          <p style={{ color:'rgba(255,248,236,0.78)', fontSize:'1.05rem' }}>
            Questions, partnerships, or feedback — we'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="grid grid-2" style={{ gap:'2.5rem', alignItems:'start' }}>

          {/* Contact info */}
          <div>
            <h2 className="section-title mb-6">Contact Information</h2>
            <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem', marginBottom:'2rem' }}>
              {CONTACT_INFO.map(({ Icon, label, value, sub }) => (
                <div key={label} className="contact-item">
                  <div className="contact-icon">
                    <Icon size={20} color="var(--text-main)" />
                  </div>
                  <div>
                    <p style={{ fontWeight:700, fontSize:'0.9rem', marginBottom:'0.1rem' }}>{label}</p>
                    <p style={{ fontWeight:500, fontSize:'0.95rem', marginBottom:'0.1rem' }}>{value}</p>
                    <p className="text-sm text-muted">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ teaser */}
            <div className="card" style={{ background:'var(--text-main)' }}>
              <h4 style={{ color:'#fff', marginBottom:'0.5rem' }}>Common Questions</h4>
              {[
                'How do I track my submitted report?',
                'Can I report anonymously?',
                'How long does resolution take?',
              ].map(q => (
                <p key={q} style={{ color:'rgba(255,248,236,0.72)', fontSize:'0.88rem', padding:'0.45rem 0', borderBottom:'1px solid rgba(255,255,255,0.08)' }}>
                  → {q}
                </p>
              ))}
              <p style={{ color:'rgba(153,173,122,0.8)', fontSize:'0.82rem', marginTop:'0.75rem' }}>
                Visit our About page for full details.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="card" style={{ background:'var(--bg-primary)', boxShadow:'var(--shadow-md)' }}>
            {submitted ? (
              <div className="text-center animate-slide-up" style={{ padding:'2rem 0' }}>
                <div style={{ width:70, height:70, background:'rgba(34,197,94,0.12)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.25rem' }}>
                  <CheckCircle size={36} color="#22c55e" />
                </div>
                <h2 style={{ marginBottom:'0.5rem' }}>Message Sent!</h2>
                <p className="text-muted mb-6">We'll get back to you within 24 hours.</p>
                <button className="btn" onClick={reset}>Send Another</button>
              </div>
            ) : (
              <>
                <h2 style={{ marginBottom:'0.25rem' }}>Send a Message</h2>
                <p className="text-sm text-muted mb-6">Fill in the form and we'll respond promptly.</p>

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-2" style={{ gap:'1rem' }}>
                    <div className="form-group">
                      <label htmlFor="c-name">Your Name</label>
                      <input id="c-name" type="text" className="form-control" name="name" value={form.name} onChange={change} required placeholder="Jane Smith" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="c-email">Email Address</label>
                      <input id="c-email" type="email" className="form-control" name="email" value={form.email} onChange={change} required placeholder="jane@example.com" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="c-subject">Subject</label>
                    <select id="c-subject" className="form-control" name="subject" value={form.subject} onChange={change} required>
                      <option value="">Select a topic…</option>
                      <option>General Enquiry</option>
                      <option>Partnership / Press</option>
                      <option>Technical Support</option>
                      <option>Report an Issue</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="c-message">Message</label>
                    <textarea id="c-message" className="form-control" name="message" rows={5} value={form.message} onChange={change} required placeholder="Tell us how we can help…" />
                  </div>

                  <button type="submit" className="btn w-full" style={{ padding:'0.85rem' }} disabled={sending}>
                    {sending ? 'Sending…' : <><Send size={16} /> Send Message</>}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
