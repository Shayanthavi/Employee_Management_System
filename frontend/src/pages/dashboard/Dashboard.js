import React, { useEffect, useState } from "react";
import { Card, Row, Col, Spinner, Alert, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { useAuth } from "../../contexts/AuthContext";
import "../header/header.css";
import "../employee/Employees.css";

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const [empRes, attRes, leaveRes] = await Promise.all([
          api.get("/employees"),
          api.get("/attendance"),
          api.get("/leave")
        ]);
        setEmployees(empRes.data.data || []);
        setAttendance(attRes.data.data || []);
        setLeaves(leaveRes.data.data || []);
        setError(null);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Failed to load data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const handleDelete = async (employeeId) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      await api.delete(`/employees/${employeeId}`);
      setEmployees(employees.filter(emp => emp.id !== employeeId));
    } catch (error) {
      console.error("Error deleting employee:", error);
      setError("Failed to delete employee. Please try again.");
    }
  }

  const handleUpdate = (employeeId) => {
    navigate(`/employee/${employeeId}`);
  }

  // Recent activity (last 5 attendance and leave records)
  const recentAttendance = attendance.slice(-5).reverse();
  const recentLeaves = leaves.slice(-5).reverse();

  if (loading) {
    return (
      <div className="mt-4 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  return (
    <div className="mt-4 employees-container">
      <h2 className="employees-title">Dashboard</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="mb-4">
        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Total Employees</Card.Title>
              <Card.Text style={{ fontSize: "2rem", color: "#c84662", fontWeight: "bold" }}>{employees.length}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Total Attendance Records</Card.Title>
              <Card.Text style={{ fontSize: "2rem", color: "#c84662", fontWeight: "bold" }}>{attendance.length}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Total Leave Requests</Card.Title>
              <Card.Text style={{ fontSize: "2rem", color: "#c84662", fontWeight: "bold" }}>{leaves.length}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Recent Attendance</Card.Title>
              <Table size="sm" className="employees-table">
                <thead>
                  <tr>
                    <th>Employee Name</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentAttendance.map(a => (
                    <tr key={a.id}>
                      <td>{a.employeeName}</td>
                      <td>{a.date || a.startDate}</td>
                      <td>{a.status}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Recent Leave Requests</Card.Title>
              <Table size="sm" className="employees-table">
                <thead>
                  <tr>
                    <th>Employee Name</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentLeaves.map(l => (
                    <tr key={l.id}>
                      <td>{l.employeeName}</td>
                      <td>{l.startDate}</td>
                      <td>{l.endDate}</td>
                      <td>{l.status}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
