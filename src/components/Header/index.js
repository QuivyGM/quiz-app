import React, { useState } from 'react';
import { Menu, Button } from 'semantic-ui-react';

const headerMenuStyle = {
  backgroundColor: '#2185d0',
  minHeight: 72,
  position: 'relative',
};

const headerTitleStyle = {
  alignItems: 'center',
  borderRight: 0,
  boxShadow: 'none',
  color: '#FFFFFF',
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

const Header = () => {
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
      <div style={headerTitleStyle}>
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

export default Header;
