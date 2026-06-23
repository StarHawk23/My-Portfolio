const { useState, useEffect } = React;

function AppLogicController() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Targets your existing font-awesome icon class
    const menuIcon = document.querySelector('.fa-bars');
    const navLinks = document.querySelector('.nav-links');

    if (menuIcon && navLinks) {
      const handleToggle = () => setIsMenuOpen(prev => !prev);
      menuIcon.addEventListener('click', handleToggle);

      // React updates the classes dynamically based on its state
      if (isMenuOpen) {
        navLinks.classList.add('active');
      } else {
        navLinks.classList.remove('active');
      }

      // Clean up the listener when the app re-renders
      return () => menuIcon.removeEventListener('click', handleToggle);
    }
  }, [isMenuOpen]);

  return null; 
}

// Mount the React engine to your index.html body
const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<AppLogicController />);