import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

const initialForm = {
  title: '', description: '', category: 'GENERAL', locationType: 'ONLINE', locationDetails: '', joinLink: '',
  startTime: '', endTime: '', capacity: 10, state: 'DRAFT',
};

const EventFormPage = ({ mode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (mode === 'edit' && id) {
      axiosClient.get(`/events/${id}`).then(({ data }) => {
        const evt = data.event;
        setForm({
          ...evt,
          startTime: evt.startTime.slice(0, 16),
          endTime: evt.endTime.slice(0, 16),
        });
      });
    }
  }, [mode, id]);

  const submit = async (e) => {
    e.preventDefault();
    const payload = { ...form, capacity: Number(form.capacity) };
    if (mode === 'create') await axiosClient.post('/events', payload);
    else await axiosClient.patch(`/events/${id}`, payload);
    navigate('/');
  };

  return (
    <section className="card">
      <h1>{mode === 'create' ? 'Create Event' : 'Edit Event'}</h1>
      <form className="form" onSubmit={submit}>
        {Object.entries(form).map(([key, value]) => {
          if (key === '_id' || key === 'createdBy') return null;
          if (['category', 'locationType', 'state'].includes(key)) {
            const options = {
              category: ['HACKATHON', 'WORKSHOP', 'FEST', 'MEETUP', 'SEMINAR', 'WEBINAR', 'GENERAL'],
              locationType: ['ONLINE', 'OFFLINE', 'HYBRID'],
              state: ['DRAFT', 'REG_OPEN', 'LIVE', 'COMPLETED'],
            };
            return (
              <select key={key} value={value} onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}>
                {options[key].map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            );
          }
          const type = key.includes('Time') ? 'datetime-local' : key === 'capacity' ? 'number' : 'text';
          return <input key={key} type={type} value={value} placeholder={key} onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))} required={key !== 'joinLink'} />;
        })}
        <button type="submit">Save Event</button>
      </form>
    </section>
  );
};

export default EventFormPage;
