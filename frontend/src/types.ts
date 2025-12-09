export type Student = {
  _id: string;
  name: string;
  age: number;
  class: string;
};

export type StudentPayload = Omit<Student, '_id'>;
