<template>
  <div class="profile-block">
    <!-- Profile image card -->
    <div class="profile-card">
      <div class="profile-glow-ring" />
      <img src="/profile.jpg" alt="Profile" class="profile-img" />
      <div class="profile-gradient" />
    </div>
    <!-- Floating accent dot -->
    <div class="accent-dot" />
  </div>
</template>

<style scoped>
.profile-block {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-card {
  position: relative;
  z-index: 2;
  width: 280px;
  border-radius: 20px;
  overflow: hidden;
  animation: card-float 5s ease-in-out infinite;
  border: 1px solid rgba(79, 158, 255, 0.18);
  background: var(--surface);
  box-shadow:
    0 0 40px rgba(79, 158, 255, 0.08),
    0 0 80px rgba(139, 196, 232, 0.04),
    0 4px 40px rgba(0, 0, 0, 0.4),
    0 1px 2px rgba(255, 255, 255, 0.02) inset;
  transition: box-shadow 0.5s ease, border-color 0.5s ease;
}

.profile-card:hover {
  border-color: rgba(79, 158, 255, 0.3);
  box-shadow:
    0 0 60px rgba(79, 158, 255, 0.14),
    0 0 100px rgba(139, 196, 232, 0.07),
    0 4px 40px rgba(0, 0, 0, 0.4),
    0 1px 2px rgba(255, 255, 255, 0.02) inset;
}

@keyframes card-float {
  0%, 100% { transform: translateY(0px); }
  30% { transform: translateY(-16px); }
  60% { transform: translateY(-6px); }
}

/* Subtle glow ring behind the card */
.profile-glow-ring {
  position: absolute;
  inset: -3px;
  border-radius: 22px;
  z-index: -1;
  opacity: 0.4;
  background: linear-gradient(135deg, var(--primary), transparent 50%, var(--accent));
  filter: blur(12px);
  animation: glow-rotate 8s linear infinite;
}

@keyframes glow-rotate {
  0% { opacity: 0.3; }
  50% { opacity: 0.6; }
  100% { opacity: 0.3; }
}

.profile-img {
  width: 100%;
  height: 380px;
  object-fit: cover;
  display: block;
  filter: brightness(0.9) contrast(1.05) saturate(0.95);
  transition: filter 0.5s ease;
}

.profile-card:hover .profile-img {
  filter: brightness(0.95) contrast(1.05) saturate(1);
}

.profile-gradient {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    transparent 60%,
    rgba(0, 0, 0, 0.4) 100%
  );
}

/* Floating accent dot */
.accent-dot {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  top: 8%;
  right: 5%;
  z-index: 3;
  opacity: 0.5;
  animation: dot-float 5s ease-in-out infinite;
}

@keyframes dot-float {
  0%, 100% { transform: translateY(0px) scale(1); opacity: 0.4; }
  50% { transform: translateY(-12px) scale(1.3); opacity: 0.7; }
}

@media (max-width: 1000px) {
  .profile-card {
    width: 230px;
  }
  .profile-img {
    height: 310px;
  }
}

@media (max-width: 500px) {
  .profile-card {
    width: 180px;
  }
  .profile-img {
    height: 260px;
  }
}
</style>
