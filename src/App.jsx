import React from "react";
import { Navbar, Container, Card, Row, Col } from "react-bootstrap";
import "./App.css";

function App() {
  // List of champions
  const champions = [
    {
      name: "Morgana",
      text: "The Fallen — bound by shadow and justice.",
      img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Morgana_0.jpg"
    },
    {
      name: "Sylas",
      text: "The Unshackled — master of stolen magic.",
      img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Sylas_0.jpg"
    },
    {
      name: "Darius",
      text: "The Hand of Noxus — ruthless power.",
      img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Darius_0.jpg"
    },
    {
      name: "Katarina",
      text: "The Sinister Blade — deadly assassin.",
      img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Katarina_0.jpg"
    },
    {
      name: "Viego",
      text: "The Ruined King — corrupted by love and loss.",
      img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Viego_0.jpg"
    },
    {
      name: "Fiora",
      text: "The Grand Duelist — unmatched in combat.",
      img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Fiora_0.jpg"
    },
    {
      name: "Jinx",
      text: "The Loose Cannon — chaotic and explosive.",
      img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jinx_0.jpg"
    },
    {
      name: "Yasuo",
      text: "The Unforgiven — a master swordsman.",
      img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yasuo_0.jpg"
    },
    {
      name: "Ahri",
      text: "The Nine-Tailed Fox — charming magic wielder.",
      img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_0.jpg"
    }
  ];

  return (
    <>
      <div className="App">

        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">League of Legends Champions</Navbar.Brand>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="mt-4">
          <h1 className="main-heading">Featured Champions</h1>

          {/* Auto-generated cards */}
          <Row className="mt-4" xs={1} md={2} lg={3}>
            {champions.map((champion, index) => (
              <Col key={index}>
                <Card className="custom-card">
                  <Card.Img src={champion.img} />
                  <Card.Body>
                    <Card.Title>{champion.name}</Card.Title>
                    <Card.Text>{champion.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

        </Container>

      </div>
    </>
  );
}

export default App;
