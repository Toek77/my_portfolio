<template>
  <div class="profile-block">
    <!-- Profile image card -->
    <div class="profile-card">
      <img src="/profile.jpg" alt="Profile" class="profile-img" />
      <div class="profile-gradient" />
    </div>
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
  border: 1px solid rgba(79, 158, 255, 0.15);
  background: var(--surface);
  box-shadow:
    0 0 0 1px rgba(79, 158, 255, 0.06),
    0 4px 40px rgba(0, 0, 0, 0.4),
    0 1px 2px rgba(255, 255, 255, 0.02) inset;
}

@keyframes card-float {
  0%, 100% { transform: translateY(0px); }
  30% { transform: translateY(-16px); }
  60% { transform: translateY(-6px); }
}

.profile-img {
  width: 100%;
  height: 380px;
  object-fit: cover;
  display: block;
  filter: brightness(0.9) contrast(1.05) saturate(0.95);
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
