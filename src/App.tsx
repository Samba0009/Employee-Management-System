import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { EmployeeList } from './components/EmployeeList';
import { EmployeeForm } from './components/EmployeeForm';
import { EmployeeDetails } from './components/EmployeeDetails';
import { Layout } from './components/Layout';

export function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/employees/new" element={<EmployeeForm />} />
          <Route path="/employees/:id" element={<EmployeeDetails />} />
          <Route path="/employees/:id/edit" element={<EmployeeForm />} />
        </Routes>
      </Layout>
    </Router>
  );
}
