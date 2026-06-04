// global.js - shared header and footer for all pages

function loadHeader() {
  return `
    <div class="nav">
      <a href="index.html" class="logo mono">⟡ GRAILS INC.</a>
      <div class="nav-links">
        <a href="index.html">HOME</a>
        <a href="catalog.html" class="buy-link">🛒 BUY</a>
        <a href="index.html#sell-trade">SELL/TRADE</a>
        <a href="login.html" id="authLink">LOGIN</a>
      </div>
    </div>
  `;
}

function loadFooter() {
  return `
    <div class="footer">
      <span class="mono">GRAILS INC. — CASTLETON SQUARE MALL</span><br>
      <span style="font-size: 0.7rem;">no hype, just grails. buy · sell · trade · consignment</span><br>
      <span style="font-size: 0.7rem;">✧ in-person authentication ✧ real sneakers only ✧</span>
    </div>
  `;
}

// This runs when the page loads
document.addEventListener('DOMContentLoaded', function() {
  // Inject header at the top of container
  const container = document.querySelector('.container');
  if (container) {
    const headerDiv = document.createElement('div');
    headerDiv.innerHTML = loadHeader();
    container.insertBefore(headerDiv, container.firstChild);
    
    // Inject footer at the bottom
    const footerDiv = document.createElement('div');
    footerDiv.innerHTML = loadFooter();
    container.appendChild(footerDiv);
  }

  // Update auth link after header is injected
  if (typeof updateAuthLink === 'function') {
    updateAuthLink();
  }
});