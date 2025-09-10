import React from "react";
import { Container, Card } from "react-bootstrap";
import { useAuth } from "../../contexts/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  return (
    <Container className="mt-4">
      <Card style={{ maxWidth: 400, margin: "0 auto" }}>
        <Card.Body>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 16 }}>
            <span className="user-avatar" style={{ width: 48, height: 48, fontSize: "1.5rem" }}>
              {user?.username ? user.username.charAt(0).toUpperCase() : "U"}
            </span>
            <div style={{ marginLeft: 16 }}>
              <Card.Title>{user?.username || "User"}</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">Profile</Card.Subtitle>
            </div>
          </div>
          <Card.Text>
            <strong>Username:</strong> {user?.username}<br />
            {/* Add more user info here if available */}
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Profile;
