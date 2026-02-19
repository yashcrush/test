import { Link } from 'react-router-dom';

const EventCard = ({ event }) => (
  <article className="card">
    <h3>{event.title}</h3>
    <p>{event.description.slice(0, 140)}...</p>
    <div className="meta-grid">
      <span>{event.category}</span>
      <span>{event.locationType}</span>
      <span>{new Date(event.startTime).toLocaleString()}</span>
      <span>{event.state}</span>
    </div>
    <Link to={`/events/${event._id}`} className="btn">View Details</Link>
  </article>
);

export default EventCard;
