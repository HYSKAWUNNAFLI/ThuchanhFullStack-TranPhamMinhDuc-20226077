import { FormEvent, useEffect, useState, type ChangeEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import type { Student } from '../types';

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', age: '', class: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) return;
      try {
        const res = await api.get<Student>(`/api/students/${id}`);
        setForm({
          name: res.data.name,
          age: String(res.data.age),
          class: res.data.class
        });
      } catch (err) {
        setError('Không tìm thấy học sinh.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!id) return;
    const numericAge = Number(form.age);
    if (!form.name.trim() || !form.class.trim() || Number.isNaN(numericAge)) {
      setError('Vui lòng nhập đủ thông tin hợp lệ.');
      return;
    }
    try {
      setSaving(true);
      await api.put(`/api/students/${id}`, {
        name: form.name.trim(),
        age: numericAge,
        class: form.class.trim()
      });
      navigate('/');
    } catch (err) {
      setError('Lỗi khi cập nhật học sinh.');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="card loading">Đang tải thông tin học sinh...</div>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="hero small">
        <div>
          <p className="eyebrow">Chỉnh sửa</p>
          <h1>Cập nhật học sinh</h1>
          <p className="muted">Cập nhật thông tin rồi lưu để trở lại danh sách.</p>
        </div>
        <Link className="ghost" to="/">
          ← Quay lại danh sách
        </Link>
      </header>

      <form className="card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            <span>Họ tên</span>
            <input
              type="text"
              value={form.name}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              required
            />
          </label>
          <label>
            <span>Tuổi</span>
            <input
              type="number"
              min={0}
              value={form.age}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setForm((prev) => ({ ...prev, age: e.target.value }))
              }
              required
            />
          </label>
          <label>
            <span>Lớp</span>
            <input
              type="text"
              value={form.class}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setForm((prev) => ({ ...prev, class: e.target.value }))
              }
              required
            />
          </label>
        </div>

        {error && <p className="error">{error}</p>}

        <div className="actions">
          <Link className="ghost" to="/">
            Hủy
          </Link>
          <button className="primary" type="submit" disabled={saving}>
            {saving ? 'Đang lưu...' : 'Cập nhật'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditStudent;
