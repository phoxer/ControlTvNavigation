import React from 'react';
import { FaEnvelope, FaKey } from 'react-icons/fa';
import NavBlock from './Components/NavWrapper/NavBlock';
import NavItem from './Components/NavWrapper/NavItem';

const LoginPage = () => {
  return (
    <NavBlock id="logInPage" parentID='body' style={styles.container} nav={{ col: 0, row: 0 }}>
      <form style={styles.form}>
        <h2 style={styles.title}>Sign In</h2>

        <NavItem id="inputEmail" parentID='logInPage' style={styles.inputGroup} nav={{ col: 0, row: 0 }}>
          <FaEnvelope style={styles.icon} />
          <input
            type="email"
            placeholder="Email"
            style={styles.input}
            required
          />
        </NavItem>

        <NavItem id="inputPassword" parentID='logInPage' style={styles.inputGroup} nav={{ col: 0, row: 1 }}>
          <FaKey style={styles.icon} />
          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            required
          />
        </NavItem>

        <NavBlock id="subOptions" parentID='logInPage' style={styles.forgot} nav={{ col: 0, row: 2 }}>
          <NavItem type='a' id="forgotPassword" parentID="subOptions" href="#" style={styles.forgot} nav={{ col: 0, row: 0 }}>
            Forgot your password?
          </NavItem>
          <NavItem type="button" id="logIn" parentID="subOptions" style={styles.button} nav={{ col: 1, row: 0 }}>
            Log In
          </NavItem>
        </NavBlock>
        <NavItem id="areYouNew" parentID="logInPage" style={styles.registerBanner} nav={{ col: 0, row: 3 }}>
          <span>Are you new here?</span>
          <a href="#" style={styles.registerLink}>
            Register
          </a>
        </NavItem>
      </form>
    </NavBlock>
  );
};

const styles: Record<any, any> = {
  container: {
    backgroundColor: '#121212',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  form: {
    backgroundColor: '#1f1f1f',
    padding: '40px',
    borderRadius: '8px',
    width: '100%',
    maxWidth: '360px',
    boxSizing: 'border-box',
  },
  title: {
    color: '#fff',
    marginBottom: '24px',
    textAlign: 'center',
  },
  inputGroup: {
    position: 'relative',
    marginBottom: '20px',
  },
  icon: {
    position: 'absolute',
    top: '50%',
    left: '12px',
    transform: 'translateY(-50%)',
    color: '#bbb',
  },
  input: {
    width: '100%',
    padding: '12px 12px 12px 40px',
    borderRadius: '4px',
    border: 'none',
    backgroundColor: '#333',
    color: '#fff',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  forgot: {
    display: 'block',
    textAlign: 'right',
    color: '#bbb',
    fontSize: '14px',
    textDecoration: 'none',
    marginBottom: '24px',
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#e50914',
    border: 'none',
    borderRadius: '4px',
    color: '#fff',
    fontSize: '16px',
    cursor: 'pointer',
    marginBottom: '16px',
  },
  registerBanner: {
    backgroundColor: '#e50914',
    padding: '12px',
    borderRadius: '4px',
    textAlign: 'center',
    color: '#fff',
    fontSize: '14px',
  },
  registerLink: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: '4px',
    textDecoration: 'none',
  },
};

export default LoginPage;
