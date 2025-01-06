import { create } from 'zustand';

export const useDepartmentStore = create((set) => ({
  departments: [
    { id: 1, name: 'Engineering', description: 'Software Development Team' },
    { id: 2, name: 'HR', description: 'Human Resources Department' },
    { id: 3, name: 'Java', description: 'Backend Team' },
    { id: 3, name: 'React JS', description: 'Frontend Team' },
  ],
  addDepartment: (department) =>
    set((state) => ({
      departments: [
        ...state.departments,
        { ...department, id: state.departments.length + 1 },
      ],
    })),
  deleteDepartment: (id) =>
    set((state) => ({
      departments: state.departments.filter((dept) => dept.id !== id),
    })),
  updateDepartment: (id, updatedDepartment) =>
    set((state) => ({
      departments: state.departments.map((dept) =>
        dept.id === id ? { ...dept, ...updatedDepartment } : dept
      ),
    })),
}));
