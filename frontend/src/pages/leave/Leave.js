import React, { useEffect, useState } from "react";
import { Table, Container, Spinner, Alert, Button, Modal, Row, Col, Form as RBForm } from "react-bootstrap";
import { BsPencilSquare, BsTrash, BsEye } from 'react-icons/bs';
import api from "../../services/api";
import "../header/header.css";
import "../employee/Employees.css";

const Leave = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [formData, setFormData] = useState({ employeeName: "", startDate: "", endDate: "", reason: "", status: "Pending" });
  const [editId, setEditId] = useState(null);
  const [viewRecord, setViewRecord] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const fetchLeaves = async () => {
    try {
      const response = await api.get("/leave");
      setLeaves(response.data.data || []);
    } catch (err) {
      setError("Failed to fetch leave records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await api.delete(`/leave/${id}`);
      setLeaves(leaves.filter(l => l.id !== id));
    } catch (err) {
      setError("Failed to delete record.");
    }
  };

  const handleEdit = (record) => {
    setModalType("edit");
    setEditId(record.id);
    setFormData({ employeeName: record.employeeName, startDate: record.startDate, endDate: record.endDate, reason: record.reason, status: record.status });
    setShowModal(true);
  };

  const handleAdd = () => {
    setModalType("add");
    setEditId(null);
    setFormData({ employeeName: "", startDate: "", endDate: "", reason: "", status: "Pending" });
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setFormData({ employeeName: "", startDate: "", endDate: "", reason: "", status: "Pending" });
    setEditId(null);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalType === "add") {
        const response = await api.post("/leave", formData);
        setLeaves([...leaves, response.data.data]);
      } else {
        const response = await api.patch(`/leave/${editId}`, formData);
        setLeaves(leaves.map(l => l.id === editId ? response.data.data : l));
      }
      handleModalClose();
    } catch (err) {
      setError("Failed to save record.");
    }
  };

  // Filtered leaves
  const filteredLeaves = leaves.filter(l => {
    const matchesSearch = (l.employeeName && l.employeeName.toLowerCase().includes(search.toLowerCase())) || (l.reason && l.reason.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = filterStatus ? l.status === filterStatus : true;
    return matchesSearch && matchesStatus;
  });

  return (
    <Container className="mt-4 employees-container">
      <Row className="align-items-center mb-3 employees-controls">
        <Col xs={12} md={8} className="d-flex gap-2">
          <RBForm.Control
            type="text"
            placeholder="Search by Employee Name or Reason"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-bar"
          />
          <RBForm.Select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="filter-dropdown"
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </RBForm.Select>
        </Col>
        <Col xs={12} md={4} className="d-flex justify-content-md-end justify-content-start mt-2 mt-md-0">
          <Button 
            variant="primary" 
            className="add-employee-btn" 
            onClick={handleAdd}
            size="md"
          >
            Add Leave
          </Button>
        </Col>
      </Row>
      <h2 className="employees-title">Leave Records</h2>
      {loading ? (
        <Spinner animation="border" />
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : (
        <Table striped bordered hover className="employees-table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeaves.map(record => (
              <tr key={record.id}>
                <td>{record.employeeName}</td>
                <td>{record.startDate}</td>
                <td>{record.endDate}</td>
                <td>{record.reason}</td>
                <td>{record.status}</td>
                <td>
                  <button className="action-icon-btn me-2" onClick={() => handleEdit(record)} title="Edit">
                    <span><BsPencilSquare /></span>
                  </button>
                  <button className="action-icon-btn me-2" onClick={() => handleDelete(record.id)} title="Delete">
                    <span><BsTrash /></span>
                  </button>
                  <button className="action-icon-btn" onClick={() => setViewRecord(record)} title="View">
                    <span><BsEye /></span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      {/* Add/Edit Leave Modal */}
      <Modal show={showModal} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>{modalType === "add" ? "Add Leave" : "Edit Leave"}</Modal.Title>
        </Modal.Header>
        <RBForm onSubmit={handleModalSubmit}>
          <Modal.Body>
            <RBForm.Group className="mb-3">
              <RBForm.Label>Employee Name</RBForm.Label>
              <RBForm.Control type="text" name="employeeName" value={formData.employeeName} onChange={handleInputChange} required />
            </RBForm.Group>
            <RBForm.Group className="mb-3">
              <RBForm.Label>Start Date</RBForm.Label>
              <RBForm.Control type="date" name="startDate" value={formData.startDate} onChange={handleInputChange} required />
            </RBForm.Group>
            <RBForm.Group className="mb-3">
              <RBForm.Label>End Date</RBForm.Label>
              <RBForm.Control type="date" name="endDate" value={formData.endDate} onChange={handleInputChange} required />
            </RBForm.Group>
            <RBForm.Group className="mb-3">
              <RBForm.Label>Reason</RBForm.Label>
              <RBForm.Control type="text" name="reason" value={formData.reason} onChange={handleInputChange} required />
            </RBForm.Group>
            <RBForm.Group className="mb-3">
              <RBForm.Label>Status</RBForm.Label>
              <RBForm.Select name="status" value={formData.status} onChange={handleInputChange} required>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </RBForm.Select>
            </RBForm.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleModalClose}>Cancel</Button>
            <Button variant="primary" type="submit">{modalType === "add" ? "Add" : "Save"}</Button>
          </Modal.Footer>
        </RBForm>
      </Modal>
      {/* View Leave Modal */}
      <Modal show={!!viewRecord} onHide={() => setViewRecord(null)}>
        <Modal.Header closeButton>
          <Modal.Title>Leave Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewRecord && (
            <div className="p-2">
              <h5 className="mb-3">Employee Name: <span style={{color:'#c84662'}}>{viewRecord.employeeName}</span></h5>
              <p><strong>Start Date:</strong> {viewRecord.startDate}</p>
              <p><strong>End Date:</strong> {viewRecord.endDate}</p>
              <p><strong>Reason:</strong> {viewRecord.reason}</p>
              <p><strong>Status:</strong> {viewRecord.status}</p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setViewRecord(null)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Leave;
