import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import EventCard from '../components/EventCard';

const HomePage = () => {
  const [events, setEvents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 6, totalPages: 1 });
  const [filters, setFilters] = useState({ category: '', type: '' });

  const fetchEvents = async () => {
    const { data } = await axiosClient.get('/events', { params: { ...filters, page: pagination.page, limit: pagination.limit } });
    setEvents(data.events);
    setPagination((prev) => ({ ...prev, totalPages: data.pagination.totalPages || 1 }));
  };

  useEffect(() => {
    fetchEvents();
  }, [pagination.page, filters.category, filters.type]);

  return (
    <section>
      <h1>Discover Events on Planzee</h1>
      <div className="filters">
        <select onChange={(e) => setFilters((prev) => ({ ...prev, category: e.target.value }))} value={filters.category}>
          <option value="">All Categories</option>
          {['HACKATHON', 'WORKSHOP', 'FEST', 'MEETUP', 'SEMINAR', 'WEBINAR', 'GENERAL'].map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
        <select onChange={(e) => setFilters((prev) => ({ ...prev, type: e.target.value }))} value={filters.type}>
          <option value="">All Types</option>
          {['live', 'upcoming', 'registration', 'past', 'draft'].map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>
      <div className="grid">
        {events.map((event) => <EventCard key={event._id} event={event} />)}
      </div>
      <div className="pagination">
        <button type="button" disabled={pagination.page <= 1} onClick={() => setPagination((p) => ({ ...p, page: p.page - 1 }))}>Prev</button>
        <span>{pagination.page} / {pagination.totalPages}</span>
        <button type="button" disabled={pagination.page >= pagination.totalPages} onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))}>Next</button>
      </div>
    </section>
  );
};

export default HomePage;
