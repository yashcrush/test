import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

const OrganizerDashboardPage = () => {
  const [data, setData] = useState({ events: [], stats: [] });

  useEffect(() => {
    axiosClient.get('/participations/organizer/dashboard').then(({ data: response }) => setData(response));
  }, []);

  return (
    <section>
      <h1>Organizer Dashboard</h1>
      {data.events.map((event) => (
        <article className="card" key={event._id}>
          <h3>{event.title}</h3>
          <p>{event.state}</p>
          <p>{new Date(event.startTime).toLocaleString()}</p>
          <ul>
            {data.stats.filter((s) => String(s._id.eventId) === String(event._id)).map((stat) => (
              <li key={`${stat._id.eventId}-${stat._id.status}`}>{stat._id.status}: {stat.count}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
};

export default OrganizerDashboardPage;
