import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

const ReviewPage = () => {
  const { id } = useParams();
  const [pending, setPending] = useState([]);
  const [form, setForm] = useState({ rating: 5, comment: '', isAnonymous: false });

  useEffect(() => {
    axiosClient.get('/reviews/pending').then(({ data }) => setPending(data.pendingReviews));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!id) return;
    await axiosClient.post(`/events/${id}/reviews`, { ...form, rating: Number(form.rating) });
    setForm({ rating: 5, comment: '', isAnonymous: false });
  };

  return (
    <section className="card">
      <h1>Review Event</h1>
      <p>Pending reviews: {pending.length}</p>
      {!id ? (
        <p>Select an event detail page to submit a review.</p>
      ) : (
        <form className="form" onSubmit={submit}>
          <input type="number" min="1" max="5" value={form.rating} onChange={(e) => setForm((p) => ({ ...p, rating: e.target.value }))} />
          <textarea placeholder="comment" value={form.comment} onChange={(e) => setForm((p) => ({ ...p, comment: e.target.value }))} />
          <label>
            <input type="checkbox" checked={form.isAnonymous} onChange={(e) => setForm((p) => ({ ...p, isAnonymous: e.target.checked }))} />
            Anonymous
          </label>
          <button type="submit">Submit Review</button>
        </form>
      )}
    </section>
  );
};

export default ReviewPage;
