<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ProSkin Experience</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
<main class="page">

  <section class="hero">
    <img class="hero-img" src="assets/hero.jpg" alt="ProSkin Experience">
    <div class="hero-overlay">
      <div class="brand">STRILETS<br>PROSKIN</div>
      <div class="subtitle">PERSONALIZED SKINCARE EXPERIENCE</div>
      <h1>Your personalized visit starts here</h1>
    </div>
  </section>

  <section class="experience">

    <details class="card">
      <summary>
        <span>Atmosphere of your visit</span>
        <small>Choose whether you prefer a quiet relaxing session or light conversation.</small>
      </summary>
      <div class="panel">
        <img src="assets/atmosphere.jpg" alt="Atmosphere">
        <div class="options">
          <label><input type="radio" name="atmosphere" value="Quiet relaxing"> Quiet relaxing</label>
          <label><input type="radio" name="atmosphere" value="Light conversation"> Light conversation</label>
        </div>
      </div>
    </details>

    <details class="card">
      <summary>
        <span>Your drink</span>
        <small>Choose what we can prepare for you. The drink is complimentary.</small>
      </summary>
      <div class="panel">
        <img src="assets/drink.jpg" alt="Drink">
        <div class="options">
          <label><input type="radio" name="drink" value="Glow fav coffee"> Glow fav coffee ✨</label>
          <label><input type="radio" name="drink" value="Tea"> Tea 🍵</label>
          <label><input type="radio" name="drink" value="Water with lemon"> Water with lemon 🍋</label>
          <label><input type="radio" name="drink" value="Other"> Other</label>
        </div>
      </div>
    </details>

    <details class="card">
      <summary>
        <span>Enhance your result today</span>
        <small>Add an extra treatment to make your visit even more effective.</small>
      </summary>
      <div class="panel">
        <img src="assets/enhance.jpg" alt="Enhance your result">
        <div class="options two">
          <label><input type="checkbox" name="enhance" value="Facial massage 30 min + $60"><span>Facial massage 30 min</span><b>+ $60</b></label>
          <label><input type="checkbox" name="enhance" value="Body Wrap + $89"><span>Body Wrap</span><b>+ $89</b></label>
          <label><input type="checkbox" name="enhance" value="Led therapy Lightstim + $35"><span>Led therapy Lightstim</span><b>+ $35</b></label>
          <label><input type="checkbox" name="enhance" value="Carboxy therapy + $100"><span>Carboxy therapy</span><b>+ $100</b></label>
          <label><input type="checkbox" name="enhance" value="Scalp peel + $100"><span>Scalp peel</span><b>+ $100</b></label>
          <label><input type="checkbox" name="enhance" value="Microcurrent massage 30 min + $60"><span>Microcurrent massage 30 min</span><b>+ $60</b></label>
          <label><input type="checkbox" name="enhance" value="Anti-aging CO2 hand treatment + $100"><span>Anti-aging CO2 hand treatment</span><b>+ $100</b></label>
          <label><input type="checkbox" name="enhance" value="Hydrafacial hand treatment + $70"><span>Hydrafacial hand treatment</span><b>+ $70</b></label>
          <label><input type="checkbox" name="enhance" value="Paraffin hand treatment + $80"><span>Paraffin hand treatment</span><b>+ $80</b></label>
        </div>
      </div>
    </details>

    <details class="card">
      <summary>
        <span>Share your experience</span>
        <small>Send your feedback to our studio team.</small>
      </summary>
      <div class="panel simple">
        <a class="outline-btn" href="https://maps.app.goo.gl/2dqK7uSvYZBxT8xd7?g_st=ic" target="_blank" rel="noopener">Leave a Google review</a>
      </div>
    </details>

    <details class="card">
      <summary>
        <span>Contact the owner</span>
        <small>For personal questions, wishes, or anything you would like to discuss directly.</small>
      </summary>
      <div class="panel simple">
        <a class="outline-btn" href="https://t.me/elizabeth_s03" target="_blank" rel="noopener">Message on Telegram</a>
      </div>
    </details>

  </section>

  <section class="form-section">
    <form name="proskin-experience" method="POST" data-netlify="true" netlify-honeypot="bot-field" id="proskinForm">
      <input type="hidden" name="form-name" value="proskin-experience" />
      <p class="hidden"><label>Don’t fill this out: <input name="bot-field"></label></p>
      <input type="text" name="first-name" placeholder="First name" required />
      <input type="text" name="last-name" placeholder="Last name" required />
      <input type="hidden" name="atmosphere" id="atmosphereField" />
      <input type="hidden" name="drink" id="drinkField" />
      <input type="hidden" name="enhance" id="enhanceField" />
      <button type="submit">Submit</button>
    </form>

    <div class="success" id="successMessage">
      <h2>Thank you!</h2>
      <p>Your request has been sent successfully.</p>
      <p>We will contact you shortly to confirm your visit.</p>
    </div>
  </section>

</main>

<!-- Netlify static form detector: do not remove. It makes Netlify recognize the form at deploy time. -->
<form name="proskin-experience" method="POST" data-netlify="true" netlify-honeypot="bot-field" hidden>
  <input type="hidden" name="form-name" value="proskin-experience" />
  <input name="bot-field" />
  <input type="text" name="first-name" />
  <input type="text" name="last-name" />
  <input type="text" name="atmosphere" />
  <input type="text" name="drink" />
  <input type="text" name="enhance" />
</form>

<script src="script.js"></script>
</body>
</html>
