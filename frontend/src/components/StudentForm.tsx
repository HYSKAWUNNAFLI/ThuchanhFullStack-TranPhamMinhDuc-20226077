import { FormEvent, useState, type ChangeEvent } from 'react';
import type { StudentPayload } from '../types';

type Props = {
  onAdd: (payload: StudentPayload) => Promise<void>;
  submitting: boolean;
};

function StudentForm({ onAdd, submitting }: Props) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [stuClass, setStuClass] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedClass = stuClass.trim();
    const numericAge = Number(age);

    if (!trimmedName || !trimmedClass || Number.isNaN(numericAge)) {
      setError('Vui lòng nhập đủ Họ tên, Tuổi và Lớp.');
      return;
    }

    try {
      setError('');
      await onAdd({ name: trimmedName, age: numericAge, class: trimmedClass });
      setName('');
      setAge('');
      setStuClass('');
    } catch (err) {
      setError('Không thể thêm học sinh. Vui lòng thử lại.');
      console.error(err);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="card-header">
        <div>
          <p className="eyebrow">Bài thực hành MERN</p>
          <h2>Thêm học sinh mới</h2>
        </div>
        <button className="primary" type="submit" disabled={submitting}>
          {submitting ? 'Đang lưu...' : 'Thêm học sinh'}
        </button>
      </div>

      <div className="form-grid">
        <label>
          <span>Họ tên</span>
          <input
            type="text"
            placeholder="Nguyễn Văn A"
            value={name}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
            required
          />
        </label>
        <label>
          <span>Tuổi</span>
          <input
            type="number"
            min={0}
            placeholder="18"
            value={age}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setAge(e.target.value)}
            required
          />
        </label>
        <label>
          <span>Lớp</span>
          <input
            type="text"
            placeholder="12A1"
            value={stuClass}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setStuClass(e.target.value)}
            required
          />
        </label>
      </div>

      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default StudentForm;
