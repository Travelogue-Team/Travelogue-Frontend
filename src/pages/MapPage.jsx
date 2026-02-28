import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const initialLocations = [
  {
    id: 1,
    lat: 51.505,
    lng: -0.09,
    title: 'London Eye',
    description: 'A famous observation wheel on the South Bank of the River Thames.',
    type: 'museum',
  },
  {
    id: 2,
    lat: 51.51,
    lng: -0.1,
    title: 'Big Ben',
    description: 'The nickname for the Great Bell of the clock at the north end of the Palace of Westminster.',
    type: 'museum',
  },
  {
    id: 3,
    lat: 51.508,
    lng: -0.076,
    title: 'Tower of London',
    description: 'A historic castle on the north bank of the River Thames.',
    type: 'museum',
  },
];

const typeColors = {
  restaurant: 'danger',
  park: 'success',
  museum: 'primary',
  shop: 'warning',
};

// Component to handle map clicks
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (e) => {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function MapPage() {
  const [locations, setLocations] = useState(initialLocations);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [mapCenter] = useState([51.505, -0.09]);

  const handleMapClick = (lat, lng) => {
    const newLocation = {
      id: Date.now(),
      lat,
      lng,
      title: `New Location ${locations.length + 1}`,
      description: 'Click to edit this location',
      type: 'park',
    };
    setLocations([...locations, newLocation]);
    setSelectedLocation(newLocation);
  };

  const handleDeleteLocation = (id) => {
    setLocations(locations.filter((loc) => loc.id !== id));
    if (selectedLocation?.id === id) {
      setSelectedLocation(null);
    }
  };

  return (
    <Container fluid className="py-4">
      <Row className="g-4">
        <Col lg={8}>
          <Card className="shadow-sm border-0">
            <Card.Header className="bg-white border-bottom">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h4 className="mb-0 fw-bold">
                    <i className="bi bi-map me-2 text-success"></i>
                    Interactive Map
                  </h4>
                  <small className="text-muted">Click anywhere on the map to add markers</small>
                </div>
                <Badge bg="secondary">{locations.length} markers</Badge>
              </div>
            </Card.Header>
            <Card.Body className="p-0">
              <div style={{ height: '600px', width: '100%' }}>
                <MapContainer
                  center={mapCenter}
                  zoom={13}
                  scrollWheelZoom={true}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <MapClickHandler onMapClick={handleMapClick} />
                  {locations.map((location) => (
                    <Marker
                      key={location.id}
                      position={[location.lat, location.lng]}
                      eventHandlers={{
                        click: () => setSelectedLocation(location),
                      }}
                    >
                      <Popup>
                        <div className="text-center">
                          <h6 className="fw-bold mb-1">{location.title}</h6>
                          <Badge bg={typeColors[location.type]} className="mb-2">
                            {location.type}
                          </Badge>
                          <p className="small mb-2">{location.description}</p>
                          <small className="text-muted d-block">
                            {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                          </small>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0 fw-bold">
                <i className="bi bi-geo-alt me-2"></i>
                Locations
              </h5>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="list-group list-group-flush" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {locations.length === 0 ? (
                  <div className="text-center p-4 text-muted">
                    <i className="bi bi-inbox display-4"></i>
                    <p className="mt-2">No locations added yet</p>
                  </div>
                ) : (
                  locations.map((location) => (
                    <div
                      key={location.id}
                      className={`list-group-item list-group-item-action ${
                        selectedLocation?.id === location.id ? 'active' : ''
                      }`}
                      onClick={() => setSelectedLocation(location)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="d-flex w-100 justify-content-between align-items-start">
                        <div className="flex-grow-1">
                          <div className="d-flex align-items-center gap-2 mb-1">
                            <h6 className="mb-0 fw-semibold">{location.title}</h6>
                            <Badge
                              bg={selectedLocation?.id === location.id ? 'light' : typeColors[location.type]}
                              text={selectedLocation?.id === location.id ? 'dark' : undefined}
                              className="smaller"
                            >
                              {location.type}
                            </Badge>
                          </div>
                          <p className={`mb-1 small ${selectedLocation?.id === location.id ? '' : 'text-muted'}`}>
                            {location.description}
                          </p>
                          <small className={selectedLocation?.id === location.id ? 'text-white-50' : 'text-muted'}>
                            Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
                          </small>
                        </div>
                        <Button
                          variant={selectedLocation?.id === location.id ? 'light' : 'outline-danger'}
                          size="sm"
                          className="ms-2"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteLocation(location.id);
                          }}
                        >
                          <i className="bi bi-trash"></i>
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default MapPage;
