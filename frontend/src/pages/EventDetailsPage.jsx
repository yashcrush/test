import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

const EventDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [participants, setParticipants] = useState([]);

  const fetchEvent = async () => {
    const [{ data: eventData }, { data: reviewData }] = await Promise.all([
      axiosClient.get(`/events/${id}`),
      axiosClient.get(`/events/${id}/reviews`),
    ]);
    setEvent({ ...eventData.event, reviewSummary: reviewData.summary });
  };

  const join = async () => {
    await axiosClient.post(`/participations/events/${id}/join`, {});
    fetchEvent();
  };

  const leave = async () => {
    await axiosClient.delete(`/participations/events/${id}/leave`);
  };

  const fetchParticipants = async () => {
    try {
      const { data } = await axiosClient.get(`/events/${id}/participants`);
      setParticipants(data.participants);
    } catch (_error) {
      setParticipants([]);
    }
  };

  useEffect(() => {
    fetchEvent();
    if (user) fetchParticipants();
  }, [id]);

  if (!event) return <p>Loading event...</p>;

  return (
    <section className="card">
      <h1>{event.title}</h1>
      <p>{event.description}</p>
      <p><strong>Category:</strong> {event.category}</p>
      <p><strong>Location:</strong> {event.locationType} — {event.locationDetails}</p>
      {event.joinLink && <p><strong>Join Link:</strong> <a href={event.joinLink} target="_blank" rel="noreferrer">Open</a></p>}
      <p><strong>Time:</strong> {new Date(event.startTime).toLocaleString()} - {new Date(event.endTime).toLocaleString()}</p>
      <p><strong>State:</strong> {event.state}</p>
      <p><strong>Rating:</strong> {Number(event.reviewSummary?.avgRating || 0).toFixed(1)} ({event.reviewSummary?.count || 0})</p>
      {user && (
        <div className="actions">
          <button type="button" onClick={join}>Join Event</button>
          <button type="button" onClick={leave}>Leave Event</button>
          <Link to={`/events/${id}/edit`} className="btn">Edit Event</Link>
          <Link to={`/events/${id}/review`} className="btn">Write Review</Link>
        </div>
      )}
      {participants.length > 0 && (
        <div>
          <h3>Participants</h3>
          <ul>
            {participants.map((item) => <li key={item._id}>{item.userId?.name} ({item.role} - {item.status})</li>)}
          </ul>
        </div>
      )}
    </section>
  );
};

export default EventDetailsPage;
