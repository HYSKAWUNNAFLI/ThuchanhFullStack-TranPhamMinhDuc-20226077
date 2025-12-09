import { useEffect, useMemo, useState } from 'react';
import StudentForm from '../components/StudentForm';
import StudentTable from '../components/StudentTable';
import { api } from '../api';
import type { Student, StudentPayload } from '../types';

function Home() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get<Student[]>('/api/students');
        setStudents(res.data);
      } catch (err) {
        setError('Không thể tải danh sách học sinh. Kiểm tra server backend.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const handleAdd = async (payload: StudentPayload) => {
    setSaving(true);
    try {
      const res = await api.post<Student>('/api/students', payload);
      setStudents((prev: Student[]) => [...prev, res.data]);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/api/students/${id}`);
    setStudents((prev: Student[]) => prev.filter((s) => s._id !== id));
  };

  const filteredAndSorted = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();
    const filtered = keyword
      ? students.filter((s: Student) => s.name.toLowerCase().includes(keyword))
      : students;
    return [...filtered].sort((a: Student, b: Student) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
      if (nameA < nameB) return sortAsc ? -1 : 1;
      if (nameA > nameB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [students, searchTerm, sortAsc]);

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Bài thực hành MERN</p>
          <h1>Quản lý học sinh</h1>
          
        </div>
        <div className="badge">
          {students.length}
          <span>Học sinh</span>
        </div>
      </header>

      {error && <p className="error">{error}</p>}

      <div className="grid">
        <StudentForm onAdd={handleAdd} submitting={saving} />
        <div className="card stats">
          <p className="eyebrow">Kiểm thử</p>
          <ul>
            <li>Nhập vài học sinh, thử tìm kiếm với từ khóa khác nhau.</li>
            <li>Bấm sắp xếp để kiểm tra A→Z và Z→A.</li>
            <li>Sửa hoặc xóa một học sinh rồi kiểm tra dữ liệu thay đổi.</li>
          </ul>
        </div>
      </div>

      {loading ? (
        <div className="card loading">Đang tải danh sách...</div>
      ) : (
        <StudentTable
          students={filteredAndSorted}
          onDelete={handleDelete}
          sortAsc={sortAsc}
          onToggleSort={() => setSortAsc((prev) => !prev)}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
      )}
    </div>
  );
}

export default Home;
