import type { ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import type { Student } from '../types';

type Props = {
  students: Student[];
  onDelete: (id: string) => Promise<void>;
  sortAsc: boolean;
  onToggleSort: () => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
};

function StudentTable({
  students,
  onDelete,
  sortAsc,
  onToggleSort,
  searchTerm,
  onSearchChange
}: Props) {
  const handleDelete = async (id: string) => {
    const ok = window.confirm('Bạn có chắc muốn xóa học sinh này?');
    if (!ok) return;
    await onDelete(id);
  };

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <p className="eyebrow">Danh sách</p>
          <h2>Học sinh</h2>
        </div>
        <div className="controls">
          <input
            type="text"
            placeholder="Tìm kiếm theo tên..."
            value={searchTerm}
            onChange={(e: ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
          />
          <button className="ghost" type="button" onClick={onToggleSort}>
            Sắp xếp: {sortAsc ? 'A → Z' : 'Z → A'}
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Họ tên</th>
              <th>Tuổi</th>
              <th>Lớp</th>
              <th className="actions-col">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={4} className="empty">
                  Chưa có học sinh phù hợp.
                </td>
              </tr>
            ) : (
              students.map((s) => (
                <tr key={s._id}>
                  <td>{s.name}</td>
                  <td>{s.age}</td>
                  <td>{s.class}</td>
                  <td className="actions-col">
                    <div className="action-buttons">
                      <Link className="ghost" to={`/edit/${s._id}`}>
                        Sửa
                      </Link>
                      <button className="danger" type="button" onClick={() => handleDelete(s._id)}>
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;
