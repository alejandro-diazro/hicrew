import React, { useState, useEffect } from 'react';
import api from '../../api/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTrophy,
  faMedal,
  faAward,
  faCrown,
  faPlane,
  faClock,
  faStar,
  faFire,
  faChartLine,
  faSpinner,
  faUser
} from '@fortawesome/free-solid-svg-icons';
import './Leaderboard.css';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('monthly');
  const [currentPilotId, setCurrentPilotId] = useState(null);

  useEffect(() => {
    // Get current pilot ID from localStorage or auth context
    const pilot = JSON.parse(localStorage.getItem('pilot') || '{}');
    setCurrentPilotId(pilot.id);
    fetchLeaderboard();
  }, [selectedType]);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const response = await api.get('/career/leaderboard', {
        params: {
          type: selectedType,
          limit: 20
        }
      });
      setLeaderboard(response.data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (position) => {
    switch (position) {
      case 1:
        return { icon: faCrown, class: 'gold' };
      case 2:
        return { icon: faMedal, class: 'silver' };
      case 3:
        return { icon: faAward, class: 'bronze' };
      default:
        return { icon: null, class: '' };
    }
  };

  const formatHours = (hours) => {
    return Math.floor(hours);
  };

  if (loading) {
    return (
      <div className="leaderboard-loading">
        <FontAwesomeIcon icon={faSpinner} spin size="3x" />
        <p>Cargando ranking...</p>
      </div>
    );
  }

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-header">
        <div className="header-title">
          <FontAwesomeIcon icon={faTrophy} className="trophy-icon" />
          <h1>Ranking de Pilotos</h1>
        </div>
        
        <div className="type-selector">
          <button
            className={`type-btn ${selectedType === 'monthly' ? 'active' : ''}`}
            onClick={() => setSelectedType('monthly')}
          >
            <FontAwesomeIcon icon={faFire} />
            <span>Mensual</span>
          </button>
          <button
            className={`type-btn ${selectedType === 'alltime' ? 'active' : ''}`}
            onClick={() => setSelectedType('alltime')}
          >
            <FontAwesomeIcon icon={faChartLine} />
            <span>Histórico</span>
          </button>
        </div>
      </div>

      {leaderboard.length > 0 && (
        <div className="top-three">
          {leaderboard.slice(0, 3).map((pilot, index) => {
            const rankInfo = getRankIcon(index + 1);
            const isCurrentPilot = pilot.id === currentPilotId;
            
            return (
              <div
                key={pilot.id}
                className={`top-pilot-card position-${index + 1} ${isCurrentPilot ? 'current-pilot' : ''}`}
                style={{ '--animation-delay': `${index * 0.1}s` }}
              >
                <div className={`rank-badge ${rankInfo.class}`}>
                  <FontAwesomeIcon icon={rankInfo.icon} />
                  <span className="position-number">{index + 1}</span>
                </div>
                
                <div className="pilot-avatar">
                  {pilot.rank?.img ? (
                    <img src={pilot.rank.img} alt={pilot.rank.name} />
                  ) : (
                    <FontAwesomeIcon icon={faUser} />
                  )}
                </div>
                
                <h3 className="pilot-name">
                  {pilot.callsign}
                  {isCurrentPilot && <span className="you-badge">TÚ</span>}
                </h3>
                <p className="pilot-fullname">
                  {pilot.firstName} {pilot.lastName}
                </p>
                
                <div className="pilot-stats">
                  <div className="stat">
                    <FontAwesomeIcon icon={faPlane} />
                    <span>
                      {selectedType === 'monthly' ? pilot.monthlyFlights : pilot.totalFlights} vuelos
                    </span>
                  </div>
                  <div className="stat">
                    <FontAwesomeIcon icon={faClock} />
                    <span>
                      {formatHours(
                        selectedType === 'monthly' ? pilot.monthlyHours : pilot.totalHours
                      )}h
                    </span>
                  </div>
                  <div className="stat points">
                    <FontAwesomeIcon icon={faStar} />
                    <span>{pilot.points} pts</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="leaderboard-table">
        <div className="table-header">
          <div className="header-position">Pos.</div>
          <div className="header-pilot">Piloto</div>
          <div className="header-rank">Rango</div>
          <div className="header-flights">Vuelos</div>
          <div className="header-hours">Horas</div>
          <div className="header-points">Puntos</div>
        </div>

        <div className="table-body">
          {leaderboard.map((pilot, index) => {
            const isCurrentPilot = pilot.id === currentPilotId;
            const isTopThree = index < 3;
            
            return (
              <div
                key={pilot.id}
                className={`table-row ${isCurrentPilot ? 'current-pilot' : ''} ${
                  isTopThree ? 'top-three' : ''
                }`}
                style={{ '--animation-delay': `${index * 0.05}s` }}
              >
                <div className="cell-position">
                  {index < 3 ? (
                    <FontAwesomeIcon
                      icon={getRankIcon(index + 1).icon}
                      className={getRankIcon(index + 1).class}
                    />
                  ) : (
                    <span className="position-text">{index + 1}</span>
                  )}
                </div>
                
                <div className="cell-pilot">
                  <div className="pilot-info">
                    <div className="pilot-avatar-small">
                      {pilot.rank?.img ? (
                        <img src={pilot.rank.img} alt={pilot.rank.name} />
                      ) : (
                        <FontAwesomeIcon icon={faUser} />
                      )}
                    </div>
                    <div className="pilot-details">
                      <span className="pilot-callsign">
                        {pilot.callsign}
                        {isCurrentPilot && <span className="you-badge">TÚ</span>}
                      </span>
                      <span className="pilot-name-small">
                        {pilot.firstName} {pilot.lastName}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="cell-rank">
                  {pilot.rank ? (
                    <span className="rank-name">{pilot.rank.name}</span>
                  ) : (
                    <span className="no-rank">-</span>
                  )}
                </div>
                
                <div className="cell-flights">
                  <FontAwesomeIcon icon={faPlane} />
                  <span>
                    {selectedType === 'monthly' ? pilot.monthlyFlights : pilot.totalFlights}
                  </span>
                </div>
                
                <div className="cell-hours">
                  <FontAwesomeIcon icon={faClock} />
                  <span>
                    {formatHours(
                      selectedType === 'monthly' ? pilot.monthlyHours : pilot.totalHours
                    )}
                  </span>
                </div>
                
                <div className="cell-points">
                  <FontAwesomeIcon icon={faStar} />
                  <span>{pilot.points}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {leaderboard.length === 0 && (
        <div className="no-data">
          <p>No hay datos disponibles para mostrar</p>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;