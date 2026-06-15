import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Menu, Button } from 'semantic-ui-react';

const headerMenuStyle = {
  backgroundColor: '#5C766D',
  minHeight: 72,
  position: 'relative',
};

const headerTitleStyle = {
  alignItems: 'center',
  borderRight: 0,
  boxShadow: 'none',
  color: '#EDE9E6',
  cursor: 'pointer',
  display: 'flex',
  left: '50%',
  padding: '0.92857143em 1.14285714em',
  position: 'absolute',
  top: 0,
  bottom: 0,
  transform: 'translateX(-50%)',
};

const headerTextStyle = {
  lineHeight: 1.2,
  margin: 0,
};

const Header = ({ goHome }) => {
  const [promptEvent, setPromptEvent] = useState(null);
  const [appAccepted, setAppAccepted] = useState(false);

  let isAppInstalled = false;

  if (window.matchMedia('(display-mode: standalone)').matches || appAccepted) {
    isAppInstalled = true;
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    setPromptEvent(e);
  });

  const installApp = () => {
    promptEvent.prompt();
    promptEvent.userChoice.then(result => {
      if (result.outcome === 'accepted') {
        setAppAccepted(true);
        console.log('User accepted the A2HS prompt');
      } else {
        console.log('User dismissed the A2HS prompt');
      }
    });
  };

  return (
    <Menu stackable inverted style={headerMenuStyle}>
      <div
        role="button"
        tabIndex={0}
        style={headerTitleStyle}
        onClick={goHome}
        onKeyDown={event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            goHome();
          }
        }}
      >
        <h1 style={headerTextStyle}>QuizApp</h1>
      </div>
      {promptEvent && !isAppInstalled && (
        <Menu.Item position="right">
          <Button
            color="teal"
            icon="download"
            labelPosition="left"
            content="Install App"
            onClick={installApp}
          />
        </Menu.Item>
      )}
    </Menu>
  );
};

Header.propTypes = {
  goHome: PropTypes.func.isRequired,
};

export default Header;
