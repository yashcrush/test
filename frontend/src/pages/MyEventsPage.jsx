import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

const MyEventsPage = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axiosClient.get('/events/my/list').then(({ data }) => setEvents(data.events));
  }, []);

  return (
    <section>
      <h1>My Events</h1>
      <div className="grid">
        {events.map((item) => (
          <article className="card" key={item._id}>
            <h3>{item.event.title}</h3>
            <p>Role: {item.role}</p>
            <p>Status: {item.status}</p>
            <p>{new Date(item.event.startTime).toLocaleString()}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default MyEventsPage;
